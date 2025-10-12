import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Form, Button, Spinner, Alert } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const API_URL = "https://skillmatch-ai-api.onrender.com";

const COMMON_JOB_ROLES = [
  "Software Engineer",
  "Data Scientist",
  "AI Engineer",
  "Product Manager",
  "DevOps Engineer",
  "UI/UX Designer",
  "Cybersecurity Analyst",
  "Marketing Strategist",
  "Technical Writer",
  "Cloud Architect",
  "Machine Learning Engineer",
  "Business Analyst",
  "Database Administrator",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
];

function App() {
  const [resume, setResume] = useState(null);
  const [role, setRole] = useState("");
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
    if (score <= 40) return "#ef4444"; // red
    if (score <= 70) return "#facc15"; // yellow
    if (score <= 85) return "#22d3ee"; // cyan
    return "#22c55e"; // green
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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

      const response = await axios.post(`${API_URL}/api/match`, formData);
      setResult({
        ...response.data,
        match_score: Math.round(response.data.match_score),
      });
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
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
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Floating particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            opacity: Math.random() * 0.5 + 0.2,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            x: [null, Math.random() * window.innerWidth],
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
          width: "480px",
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
          <motion.i
            className="bi bi-cpu fs-3 text-dark"
            animate={loading ? { rotate: 360 } : { rotate: 0 }}
            transition={{
              duration: loading ? 1.2 : 0,
              repeat: loading ? Infinity : 0,
              ease: "linear",
            }}
          />
        </motion.div>

        <h3 className="fw-bold mb-1">SkillMatch AI</h3>
        <p className="text-light opacity-75 mb-4">
          Let AI evaluate your resume against your dream job
        </p>

        <Form onSubmit={handleSubmit}>
          {/* Upload field */}
          <Form.Group className="mb-3 text-start">
            <Form.Label className="fw-semibold text-light">
              Upload Resume
            </Form.Label>
            <Form.Control
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => setResume(e.target.files[0])}
              className="bg-transparent text-light border-light"
            />
          </Form.Group>

          {/* Searchable Dropdown */}
          <Form.Group className="mb-4 text-start" ref={dropdownRef}>
            <Form.Label className="fw-semibold text-light">
              Target Job Role
            </Form.Label>
            <div style={{ position: "relative" }}>
              <Form.Control
                type="text"
                placeholder="Search or enter your custom role"
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  setShowDropdown(true);
                }}
                onFocus={() => setShowDropdown(true)}
                className="bg-transparent text-light border-light"
                autoComplete="off"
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
                        + Use “{role}”
                      </li>
                    )}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </Form.Group>

          {error && (
            <Alert variant="danger" className="py-2 small text-center">
              {error}
            </Alert>
          )}

          <motion.div whileHover={{ scale: 1.05 }}>
            <Button
              type="submit"
              disabled={loading}
              className="fw-bold border-0 w-100 py-2 rounded-pill"
              style={{
                background:
                  "linear-gradient(90deg, #00f5d4, #06b6d4, #3b82f6, #9333ea)",
                backgroundSize: "300% 300%",
                animation: "moveGradient 6s infinite alternate",
                color: "black",
                fontWeight: 600,
              }}
            >
              {loading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Analyzing...
                </>
              ) : (
                "Analyze Resume"
              )}
            </Button>
          </motion.div>
        </Form>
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
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(6px)",
              zIndex: 3,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{
                background: "rgba(255,255,255,0.08)",
                padding: "45px",
                borderRadius: "20px",
                border: "1px solid rgba(255,255,255,0.2)",
                width: "600px",
                textAlign: "center",
                boxShadow: "0 0 25px rgba(0,245,212,0.2)",
              }}
            >
              <h4 className="text-white mb-3">
                ✅ Match Analysis for {role}
              </h4>
              <motion.h1
                className="display-3 fw-bold"
                style={{
                  color: getScoreColor(result.match_score),
                  textShadow: `0 0 30px ${getScoreColor(
                    result.match_score
                  )}50`,
                }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {result.match_score}%
              </motion.h1>
              <p className="text-light mt-3 mb-4">{result.summary_feedback}</p>
              <Button
                variant="outline-light"
                onClick={() => setResult(null)}
                className="px-5 rounded-pill"
              >
                Close
              </Button>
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
      `}</style>
    </div>
  );
}

export default App;
