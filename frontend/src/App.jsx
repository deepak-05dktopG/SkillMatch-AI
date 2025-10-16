import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = import.meta.env.VITE_API_URL;

const COMMON_JOB_ROLES = [
  "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Web Developer",
  "Mobile App Developer",
  "React Developer",
  "Node.js Developer",
  "Python Developer",
  "Java Developer",
  "AI Engineer",
  "Machine Learning Engineer",
  "Deep Learning Engineer",
  "Data Scientist",
  "Data Analyst",
  "Data Engineer",
  "MLOps Engineer",
  "DevOps Engineer",
  "Cloud Engineer",
  "Cloud Architect",
  "Cybersecurity Analyst",
  "Information Security Engineer",
  "Product Manager",
  "Project Manager",
  "Business Analyst",
  "Systems Analyst",
  "Database Administrator",
  "UI/UX Designer",
  "Graphic Designer",
  "Game Developer",
  "Embedded Systems Engineer",
  "IoT Developer",
  "Automation Engineer",
  "QA Engineer",
  "Test Automation Engineer",
  "Technical Writer",
  "Blockchain Developer",
  "AR/VR Developer",
  "Research Scientist",
  "Computer Vision Engineer",
  "NLP Engineer",
  "Generative AI Engineer",
  "Prompt Engineer",
  "AI Agent Developer",
  "Solutions Architect",
  "Marketing Strategist",
  "SEO Specialist",
  "Content Strategist",
  "IT Support Specialist",
  "Network Engineer",
  "Site Reliability Engineer",
  "Systems Administrator"
];


function App() {
  const [activeTab, setActiveTab] = useState("jobseeker");
  const [resume, setResume] = useState(null);
  const [role, setRole] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getScoreColor = (score) => {
    if (score <= 40) return "#ef4444";
    if (score <= 70) return "#facc15";
    if (score <= 85) return "#22d3ee";
    return "#22c55e";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent submission for recruiter tab
    if (activeTab === "recruiter") {
      return;
    }

    if (!resume || !role) {
      setError("Please upload a resume and enter a target role.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", resume);
      formData.append("job_description", role);

      const response = await fetch(`${API_URL}/api/match`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) throw new Error('Request failed');

      const data = await response.json();
      setResult({
        ...data,
        match_score: Math.round(data.match_score),
      });
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        style={{
          height: "100vh",
          width: "100vw",
          overflow: "hidden",
          position: "relative",
          background: "radial-gradient(circle at 30% 40%, #0f172a, #020617)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          padding: "20px",
        }}
      >
        {/* Background watermark text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.08 }}
          transition={{ duration: 2 }}
          style={{
            position: "absolute",
            bottom: "40px",
            right: "40px",
            fontSize: "16px",
            fontWeight: 400,
            letterSpacing: "1px",
            color: "rgba(255, 255, 255, 0.92)",
            zIndex: 1,
            pointerEvents: "none",
            userSelect: "none",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Developed by_
          <a
            href="https://deepakdigitalcraft.tech"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "rgba(255, 255, 255, 0.94)",
              textDecoration: "none",
            }}
          >
            deepakdigitalcraft.tech
          </a>
        </motion.div>

        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              opacity: Math.random() * 0.5 + 0.2,
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{
              y: [null, Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000)],
              x: [null, Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000)],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 12 + 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.3)",
              zIndex: 0,
            }}
          />
        ))}

        {/* Gradient motion background */}
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 10% 20%, #3b82f6 0%, transparent 40%)",
              "radial-gradient(circle at 80% 60%, #06b6d4 0%, transparent 40%)",
              "radial-gradient(circle at 40% 80%, #9333ea 0%, transparent 40%)",
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, repeatType: "mirror" }}
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.25,
            zIndex: 0,
          }}
        />

        {/* Main Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{
            zIndex: 2,
            width: "100%",
            maxWidth: "520px",
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255,255,255,0.15)",
            backdropFilter: "blur(15px)",
            borderRadius: "20px",
            padding: "45px",
            textAlign: "center",
            boxShadow: "0 0 25px rgba(0, 245, 212, 0.15)",
          }}
        >
          <motion.div
            animate={{
              boxShadow: loading
                ? [
                  "0 0 20px rgba(34,211,238,0.4)",
                  "0 0 40px rgba(34,211,238,0.6)",
                  "0 0 20px rgba(34,211,238,0.4)",
                ]
                : "0 0 25px rgba(0, 245, 212, 0.4)",
            }}
            transition={{ duration: 2, repeat: loading ? Infinity : 0 }}
            style={{
              width: "80px",
              height: "80px",
              margin: "0 auto 20px",
              borderRadius: "50%",
              background:
                "linear-gradient(135deg, #00f5d4, #06b6d4, #3b82f6, #9333ea)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <motion.div
              animate={loading ? { rotate: 360 } : { rotate: 0 }}
              transition={{
                duration: loading ? 1.2 : 0,
                repeat: loading ? Infinity : 0,
                ease: "linear",
              }}
              style={{
                fontSize: "32px",
                color: "#000",
              }}
            >
              💻
            </motion.div>
          </motion.div>

          <h3 style={{ fontWeight: 700, marginBottom: "8px" }}>SkillMatch AI</h3>
          <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: "30px" }}>
            Let AI evaluate your resume against your dream job
          </p>

          {/* Tabs */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              marginBottom: "30px",
              background: "rgba(255,255,255,0.03)",
              padding: "4px",
              borderRadius: "12px",
            }}
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setActiveTab("jobseeker");
                setError(null);
                setResult(null);
              }}
              style={{
                flex: 1,
                padding: "10px",
                border: "none",
                borderRadius: "10px",
                background:
                  activeTab === "jobseeker"
                    ? "rgba(255,255,255,0.15)"
                    : "transparent",
                color: activeTab === "jobseeker" ? "#fff" : "rgba(255,255,255,0.5)",
                fontWeight: activeTab === "jobseeker" ? 600 : 500,
                cursor: "pointer",
                transition: "all 0.3s",
                fontSize: "14px",
              }}
            >
              👤 Job Seeker
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setActiveTab("recruiter");
                setError(null);
                setResult(null);
              }}
              style={{
                flex: 1,
                padding: "10px",
                border: "none",
                borderRadius: "10px",
                background:
                  activeTab === "recruiter"
                    ? "rgba(255,255,255,0.15)"
                    : "transparent",
                color: activeTab === "recruiter" ? "#fff" : "rgba(255,255,255,0.5)",
                fontWeight: activeTab === "recruiter" ? 600 : 500,
                cursor: "pointer",
                transition: "all 0.3s",
                fontSize: "14px",
              }}
            >
              💼 Recruiter
            </motion.button>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Upload field */}
            {/* <div style={{ marginBottom: "20px", textAlign: "left" }}>
            <label
              style={{
                display: "block",
                fontWeight: 600,
                marginBottom: "8px",
                color: "rgba(255,255,255,0.9)",
              }}
            >
              📄 Upload Resume
            </label>
            <input
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => setResume(e.target.files[0])}
              style={{
                width: "100%",
                padding: "10px 12px",
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "8px",
                color: "white",
                fontSize: "14px",
              }}
            />
          </div> */}

            {/* Job Seeker Section */}
            {activeTab === "jobseeker" && (

              <div style={{ marginBottom: "20px", textAlign: "left" }} ref={dropdownRef}>
                <div style={{ marginBottom: "20px", textAlign: "left" }}>
                  <label
                    style={{
                      display: "block",
                      fontWeight: 600,
                      marginBottom: "8px",
                      color: "rgba(255,255,255,0.9)",
                    }}
                  >
                    📄 Upload Resume
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.docx"
                    onChange={(e) => setResume(e.target.files[0])}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      background: "transparent",
                      border: "1px solid rgba(255,255,255,0.3)",
                      borderRadius: "8px",
                      color: "white",
                      fontSize: "14px",
                    }}
                  />
                </div>
                <label
                  style={{
                    display: "block",
                    fontWeight: 600,
                    marginBottom: "8px",
                    color: "rgba(255,255,255,0.9)",
                  }}
                >
                  🔍 Target Job Role
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type="text"
                    placeholder="Search or enter your custom role"
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value);
                      setShowDropdown(true);
                    }}
                    onFocus={() => setShowDropdown(true)}
                    autoComplete="off"
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      background: "transparent",
                      border: "1px solid rgba(255,255,255,0.3)",
                      borderRadius: "8px",
                      color: "white",
                      fontSize: "14px",
                    }}
                  />

                  <AnimatePresence>
                    {showDropdown && role && (
                      <motion.ul
                        key="dropdown"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        style={{
                          position: "absolute",
                          top: "100%",
                          left: 0,
                          right: 0,
                          background: "rgba(20, 20, 40, 0.95)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: "10px",
                          maxHeight: "180px",
                          overflowY: "auto",
                          marginTop: "5px",
                          listStyle: "none",
                          padding: "0",
                          zIndex: 3,
                        }}
                      >
                        {COMMON_JOB_ROLES.filter((r) =>
                          r.toLowerCase().includes(role.toLowerCase())
                        ).length > 0 ? (
                          COMMON_JOB_ROLES.filter((r) =>
                            r.toLowerCase().includes(role.toLowerCase())
                          ).map((r) => (
                            <li
                              key={r}
                              onClick={() => {
                                setRole(r);
                                setShowDropdown(false);
                              }}
                              style={{
                                padding: "10px 15px",
                                cursor: "pointer",
                                color: "white",
                                transition: "background 0.2s",
                              }}
                              onMouseEnter={(e) =>
                              (e.currentTarget.style.background =
                                "rgba(255,255,255,0.1)")
                              }
                              onMouseLeave={(e) =>
                                (e.currentTarget.style.background = "transparent")
                              }
                            >
                              {r}
                            </li>
                          ))
                        ) : (
                          <li
                            onClick={() => {
                              setRole(role);
                              setShowDropdown(false);
                            }}
                            style={{
                              padding: "10px 15px",
                              cursor: "pointer",
                              color: "#22d3ee",
                              fontStyle: "italic",
                            }}
                          >
                            + Use "{role}"
                          </li>
                        )}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* Recruiter Section */}
            {activeTab === "recruiter" && (
              <div style={{
                marginBottom: "20px",
                textAlign: "center",
                padding: "60px 20px",
                background: "rgba(255,255,255,0.03)",
                borderRadius: "12px",
                border: "1px dashed rgba(255,255,255,0.2)"
              }}>
                <div style={{ fontSize: "48px", marginBottom: "20px" }}>🚀</div>
                <h4 style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  marginBottom: "12px",
                  color: "rgba(255,255,255,0.9)"
                }}>
                  Coming Soon
                </h4>
                <p style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: "14px",
                  lineHeight: "1.6"
                }}>
                  Recruiter resume analysis feature is under development.<br />
                  Stay tuned for updates!
                </p>
              </div>
            )}

            {error && (
              <div
                style={{
                  padding: "10px",
                  marginBottom: "20px",
                  background: "rgba(239, 68, 68, 0.2)",
                  border: "1px solid rgba(239, 68, 68, 0.5)",
                  borderRadius: "8px",
                  color: "#fca5a5",
                  fontSize: "14px",
                  textAlign: "center",
                }}
              >
                {error}
              </div>
            )}

            <motion.div whileHover={{ scale: activeTab === "jobseeker" ? 1.05 : 1 }}>
              <button
                type="submit"
                disabled={loading || activeTab === "recruiter"}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "none",
                  borderRadius: "25px",
                  background:
                    activeTab === "recruiter"
                      ? "rgba(255,255,255,0.1)"
                      : "linear-gradient(90deg, #00f5d4, #06b6d4, #3b82f6, #9333ea)",
                  backgroundSize: "300% 300%",
                  animation: activeTab === "jobseeker" ? "moveGradient 6s infinite alternate" : "none",
                  color: activeTab === "recruiter" ? "rgba(255,255,255,0.4)" : "black",
                  fontWeight: 600,
                  cursor: loading || activeTab === "recruiter" ? "not-allowed" : "pointer",
                  opacity: loading || activeTab === "recruiter" ? 0.5 : 1,
                }}
              >
                {activeTab === "recruiter" ? (
                  <>
                    <span style={{ display: "inline-block", marginRight: "8px" }}>🔒</span>
                    Coming Soon
                  </>
                ) : loading ? (
                  <>
                    <span style={{ display: "inline-block", marginRight: "8px" }}>⏳</span>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <span style={{ display: "inline-block", marginRight: "8px" }}>✨</span>
                    Analyze Resume
                  </>
                )}
              </button>
            </motion.div>
          </form>
        </motion.div>

        {/* Result Popover */}
        <AnimatePresence>
          {result && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.6)",
                backdropFilter: "blur(6px)",
                zIndex: 3,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "10px",
              }}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.4 }}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  padding: "15px 15px 5px",
                  borderRadius: "20px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  maxWidth: "600px",
                  width: "100%",
                  boxShadow: "0 0 25px rgba(0,245,212,0.2)",
                }}
              >
                <h4 style={{ color: "white", marginBottom: "10px", fontSize: "20px", textAlign: "center" }}>
                  ✅ Match Analysis {activeTab === "jobseeker" ? `for ${role}` : ""}
                </h4>
                <motion.h1
                  style={{
                    fontSize: "62px",
                    fontWeight: 700,
                    color: getScoreColor(result.match_score),
                    textShadow: `0 0 30px ${getScoreColor(result.match_score)}50`,
                    margin: "10px 0",
                    textAlign: "center",
                  }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  {result.match_score}%
                </motion.h1>
                <p style={{ color: "rgba(255,255,255,0.9)", textAlign: "justify", margin: "0px 0 10px", fontSize: "17px",letterSpacing:"2", lineHeight: "1.4", }}>
                  {result.summary_feedback}
                </p>
                <h5 className="text-warning">Missing Skills with resources</h5>
                <p style={{ textAlign: "justify" }}>{result.missing_keywords.map((missKey, index) => {
                  return (
                    <a href={missKey.learning_link} target="_blank" key={index} style={{ backgroundColor: "#ef4444", padding: "3px 6px", borderRadius: "10px", margin: "0 6px", fontSize: "13px", display: "inline-block", marginBottom: "6px" }}>{missKey.skill}<i class="fa-solid fa-up-right-from-square"></i></a>
                    
                  )
                })}{console.log(result.missing_keywords)}</p>
                <div className="d-flex justify-content-center alighn-items-center">
                  <button
                    onClick={() => setResult(null)}
                    style={{
                      padding: "4px 10px",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.3s",
                    }}
                    className="btn btn-outline-danger"

                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <style>{`
        @keyframes moveGradient {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }

        ::placeholder {
          color: rgba(255, 255, 255, 0.6) !important;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.2);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.3);
        }

        input[type="file"]::-webkit-file-upload-button {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: white;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          margin-right: 10px;
        }

        input[type="file"]::-webkit-file-upload-button:hover {
          background: rgba(255,255,255,0.2);
        }
      `}</style>

      </div>

    </>
  );
}

export default App;