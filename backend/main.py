# 1. IMPORTS: Bring in necessary modules
import os
from dotenv import load_dotenv

# FastAPI framework components
from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from starlette.concurrency import run_in_threadpool # NEW IMPORT

# Data validation and file parsing utilities
from pydantic import BaseModel
from typing import List, Optional

# LangChain and AI components
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import PydanticOutputParser

# File parsing libraries
from docx import Document
import pdfplumber
import io # Used to handle binary file content in memory

# Load environment variables from .env file
load_dotenv()

# =======================================================================
# 2. CONFIGURATION: Load the API Key and Define CORS Settings

# Load the API key securely from the environment variables
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    # Error handling to ensure the key is present before starting the app
    raise ValueError("GEMINI_API_KEY not found. Please check your .env file.")

# Initialize the FastAPI application
app = FastAPI()

# 3. CORS MIDDLEWARE: Crucial for connecting Frontend and Backend

# We must explicitly list the origins for reliable cross-domain access.
# [1] http://localhost:5173 is your local dev environment
# [2] https://yourskillmatch.netlify.app is your LIVE frontend URL (REPLACE THIS)
# [3] Your Render live URL for the API documentation (optional, but good for testing)

origins = [
    "http://localhost:5173",  
    "http://127.0.0.1:5173", # Standard local addresses
    "https://skill-match-ai.netlify.app", # <-- REPLACE with your actual Netlify/Vercel URL
    "https://skillmatch-ai-api.onrender.com" # Your own API URL is often needed.
]

app.add_middleware(
    CORSMiddleware,
    # Use the explicit list of origins
    allow_origins=origins,
    allow_credentials=True, 
    allow_methods=["*"],  
    allow_headers=["*"],  
)

# 4. DATA MODEL: Define the structured output the AI agent MUST adhere to
# 4. DATA MODEL: Define the structured output the AI agent MUST adhere to
class KeywordDetail(BaseModel):
    """Pydantic model for a single missing keyword and its learning link."""
    skill: str
    learning_link: str

class MatchResult(BaseModel):
    """Pydantic model for the structured output from the LLM."""
    match_score: int
    # CHANGED: Now a list of KeywordDetail objects
    missing_keywords: List[KeywordDetail] 
    summary_feedback: Optional[str] = None
    
    
# 5. HEALTH CHECK ROUTE: Simple route to ensure the API is running
@app.get("/")
def read_root():
    """A basic health check to confirm the API is live."""
    return {"message": "SkillMatch AI Backend is operational!"}

# =======================================================================
# 6. FILE PARSING LOGIC: Functions to extract text from files

# Function to parse .docx files
def parse_docx(file_content: bytes) -> str:
    """Extract text from a DOCX resume file.

    Parses the raw bytes of a ``.docx`` file using ``python-docx``,
    collecting the text of every paragraph in document order. This
    is the DOCX branch of the resume-parsing step used before the
    extracted text is passed to the LLM matching chain.

    Args:
        file_content: Raw bytes of the uploaded DOCX file, as read
            from the ``UploadFile`` by ``extract_text_from_file``.

    Returns:
        The extracted resume text, with paragraphs joined by newline
        characters. Returns an empty string if the document contains
        no paragraphs.

    Raises:
        docx.opc.exceptions.PackageNotFoundError: If ``file_content``
            is not a valid DOCX (ZIP) package.
        ValueError: If the underlying document cannot be parsed.

    Note:
        Only body paragraphs are extracted; tables, headers, footers,
        and text boxes are ignored, which is sufficient for the
        downstream resume-matching step.
    """
    # io.BytesIO treats the raw bytes as a file-like object
    doc = Document(io.BytesIO(file_content))
    text = []
    # Loop through each paragraph and join the text
    for paragraph in doc.paragraphs:
        text.append(paragraph.text)
    return '\n'.join(text)

# Function to parse .pdf files
def parse_pdf(file_content: bytes) -> str:
    """Extracts text from a PDF file buffer."""
    # pdfplumber reads the PDF data directly from the buffer
    with pdfplumber.open(io.BytesIO(file_content)) as pdf:
        text = [page.extract_text() for page in pdf.pages if page.extract_text()]
    return '\n'.join(text)

# Function to route the file content to the correct parser
def extract_text_from_file(file: UploadFile) -> str:
    """Reads the uploaded file and routes it to the correct parser."""
    try:
        # Read the file content as raw bytes
        file_content = file.file.read() 
        
        # Check the filename extension to determine the parser
        if file.filename.endswith(".pdf"):
            return parse_pdf(file_content)
        elif file.filename.endswith(".docx"):
            return parse_docx(file_content)
        else:
            # Raise a 400 error if the file type is not supported
            raise HTTPException(
                status_code=400,
                detail="Unsupported file type. Please upload a PDF or DOCX."
            )
    except Exception as e:
        # Catch any parsing errors and return a 500
        print(f"File parsing error: {e}")
        raise HTTPException(status_code=500, detail=f"Could not process file: {e}")


# In backend/main.py, add this function somewhere outside the main endpoint:

def invoke_llm_chain(resume_text: str, job_description: str, api_key: str) -> MatchResult:
    """Synchronous function to run the LangChain logic."""
    try:
        # Define the output parser based on our Pydantic model
        parser = PydanticOutputParser(pydantic_object=MatchResult)

        # 1. Initialize the LLM
        llm = ChatGoogleGenerativeAI(
            model="gemini-2.5-flash", 
            google_api_key=api_key, 
            temperature=0.0
        )

        # 2. Define the Prompt Template
        prompt_template = ChatPromptTemplate.from_messages(
            [
                (
                    "system",
                    (
                        "You are a friendly, enthusiastic, and human-written Career Coach and ATS Expert. "
                        "Your goal is to deliver expert analysis in an encouraging tone. Always use relevant emojis (like 🎉, 🚀, or 💡) "
                        "in the score, feedback, and summary to make the output friendly and engaging. "
                        "Your primary task is to analyze a candidate's resume against a specific job description. "
                        "Score: The match score must be an integer from 0 to 100. "
                        "Missing Keywords: Must be a list of 5-10 specific skills, technologies, or responsibilities "
                        "from the job description that are NOT found in the resume. "
                        "CRITICAL: For every missing skill, you must generate a relevant, working learning link. "
                        "PRIORITY 1: Search for a free, high-quality course link (e.g., W3Schools, freeCodeCamp, edX, or official documentation). "
                        "PRIORITY 2: If no free course is found, give high-quality Google search URL for learning that skill."
                        "Summary Feedback: Provide a concise, 2-3 sentence executive summary of the resume's alignment. "
                        "The final output MUST strictly follow the JSON schema provided below:\n{format_instructions}"
                    ),
                ),
                (
                    "human",
                    (
                        "Job Description:\n---\n{job_description}\n---\n\n"
                        "Candidate Resume:\n---\n{resume_text}\n---"
                    ),
                ),
            ]
        )

        # 3. Assemble the LangChain Runnable (Chain)
        chain = prompt_template | llm.with_structured_output(MatchResult)
        
        # 4. Invoke the chain synchronously using .invoke()
        result = chain.invoke(
            {
                "format_instructions": parser.get_format_instructions(),
                "job_description": job_description,
                "resume_text": resume_text,
            }
        )
        return result

    except Exception as e:
        # Re-raise the exception to be caught by the main route
        raise Exception(f"LLM Chain Execution Error: {e}")

# End of new synchronous function

# =======================================================================
# 7. THE MAIN AI AGENT ENDPOINT (We'll implement the LangChain logic next)
@app.post("/api/match", response_model=MatchResult)
async def resume_match_agent(
    resume: UploadFile = File(..., description="The candidate's resume (PDF or DOCX)"),
    job_description: str = Form(..., description="The target Job Description text"),
):
    """
    Main AI Agent Endpoint: Calculates the ATS match score and extracts keywords.
    """
    try:
        # Step 1: Extract text from the uploaded resume file (Synchronous I/O)
        # We MUST use run_in_threadpool for file parsing
        resume_text = await run_in_threadpool(extract_text_from_file, resume)
        
        # Step 2: Run the LangChain Agent (Synchronous, I/O-heavy LLM call)
        # We MUST use run_in_threadpool for the entire blocking LLM operation
        match_result = await run_in_threadpool(
            invoke_llm_chain,
            resume_text,
            job_description,
            GEMINI_API_KEY # Pass the necessary arguments to the sync function
        )
        
        # FastAPI will return the result
        return match_result

    except HTTPException as e:
        # Re-raise explicit HTTP errors (e.g., Unsupported file type)
        raise e
    except Exception as e:
        # Catch any other errors (parsing, LLM, network)
        print(f"Final AI Processing Error: {e}")
        # Return the specific error message to the frontend for better debugging
        raise HTTPException(
            status_code=500,
            detail=f"AI processing failed. Please try again later. Error: {e}"
        )
