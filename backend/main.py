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
    '''Extract text from a DOCX file buffer.

    Args:
        file_content: Raw bytes of the DOCX file (or a file-like object / path accepted by python-docx).

    Returns:
        The extracted text, with paragraphs joined by newlines.

    Raises:
        Exception: If the DOCX content cannot be parsed.
    '''
    # io.BytesIO treats the raw bytes as a file-like object
    if isinstance(file_content, (bytes, bytearray)):
        doc = Document(io.BytesIO(bytes(file_content)))
    else:
        doc = Document(file_content)
    text = []
    # Loop through each paragraph and join the text
    for paragraph in doc.paragraphs:
        text.append(paragraph.text)
    return '\n'.join(text)


def parse_pdf(file_content: bytes) -> str:
    '''Extract text from a PDF file buffer.

    Args:
        file_content: Raw bytes of the PDF file (or a file-like object / path accepted by pdfplumber).

    Returns:
        The extracted text, with pages joined by newlines. Pages with no extractable text are skipped.

    Raises:
        Exception: If the PDF content cannot be parsed.
    '''
    import pdfplumber
    if isinstance(file_content, (bytes, bytearray)):
        source = io.BytesIO(bytes(file_content))
    else:
        source = file_content
    text = []
    with pdfplumber.open(source) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text.append(page_text)
    return '\n'.join(text)


def extract_text_from_file(file: UploadFile) -> str:
    '''Extract text from an uploaded resume file (PDF or DOCX).

    This is the main resume parsing entry point: it reads the uploaded file, dispatches to parse_pdf or parse_docx based on the filename extension, and returns the plain text for downstream LLM analysis.

    Args:
        file: The uploaded resume file (FastAPI UploadFile, typically PDF or DOCX).

    Returns:
        The extracted plain text of the resume.

    Raises:
        HTTPException: 400 if the file type is unsupported, or 422 if text extraction fails.
    '''
    filename = getattr(file, 'filename', '') or ''
    content_type = getattr(file, 'content_type', '') or ''
    # Read the raw file content into memory (synchronous I/O; callers should use run_in_threadpool)
    if hasattr(file, 'file') and hasattr(file.file, 'read'):
        file_content = file.file.read()
        try:
            file.file.seek(0)
        except Exception:
            pass
    elif hasattr(file, 'read'):
        file_content = file.read()
    elif isinstance(file, (bytes, bytearray)):
        file_content = bytes(file)
    else:
        raise HTTPException(status_code=400, detail='Unsupported file type. Please upload a PDF or DOCX file.')
    name = filename.lower()
    try:
        if name.endswith('.pdf') or 'pdf' in content_type:
            return parse_pdf(file_content)
        elif name.endswith('.docx') or 'wordprocessingml' in content_type or 'msword' in content_type:
            return parse_docx(file_content)
        else:
            raise HTTPException(status_code=400, detail='Unsupported file type. Please upload a PDF or DOCX file.')
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=422, detail=f'Failed to extract text from file: {e}')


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
