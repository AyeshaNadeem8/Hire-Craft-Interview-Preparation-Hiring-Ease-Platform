import React, { useRef, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import heroVideo from '../assets/video.mp4';

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f5f1ed',
    color: '#000',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '18px 28px',
    backgroundColor: 'rgba(255,255,255,0.9)',
    backdropFilter: 'saturate(180%) blur(6px)',
    borderBottom: '1px solid rgba(0,0,0,0.06)',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logo: {
    width: '46px',
    height: '46px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontWeight: '700',
    boxShadow: '0 6px 18px rgba(255,165,0,0.18)',
  },
  nav: {
    display: 'flex',
    gap: '18px',
    alignItems: 'center',
  },
  navLink: {
    fontWeight: 600,
    fontSize: '15px',
    textDecoration: 'none',
    cursor: 'pointer',
    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  hero: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px 20px',
    flex: '1 0 auto',
    overflow: 'hidden',
  },
  video: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    minWidth: '100%',
    minHeight: '100%',
    width: 'auto',
    height: 'auto',
    zIndex: 0,
    objectFit: 'cover',
    filter: 'brightness(0.7) saturate(1.05)',
    pointerEvents: 'none',
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '1100px',
    width: '100%',
    textAlign: 'center',
    padding: '40px',
    background: 'rgba(255,255,255,0.85)',
    borderRadius: '16px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
  },
  title: {
    fontSize: '36px',
    margin: '0 0 12px 0',
    fontWeight: 800,
    lineHeight: 1.05,
    background: 'linear-gradient(90deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  desc: {
    fontSize: '16px',
    color: '#222',
    marginBottom: '20px',
  },
  ctas: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    marginTop: '8px',
  },
  primaryBtn: {
    padding: '12px 20px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    color: '#fff',
    fontWeight: 700,
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 10px 28px rgba(255,165,0,0.22)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  secondaryBtn: {
    padding: '12px 20px',
    borderRadius: '12px',
    background: 'transparent',
    color: '#000',
    fontWeight: 700,
    border: '2px solid rgba(0,0,0,0.08)',
    cursor: 'pointer',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  footer: {
    marginTop: 'auto',
    background: 'linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(245,241,237,1) 100%)',
    borderTop: '1px solid rgba(0,0,0,0.06)',
    padding: '28px 24px',
  },
  footerInner: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    gap: '20px',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  footerCol: {
    minWidth: '200px',
  },
  small: {
    fontSize: '13px',
    color: '#444',
  },
  section: {
    maxWidth: '1100px',
    margin: '36px auto',
    padding: '24px',
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.04)',
  },
  sectionTitle: {
    fontSize: '22px',
    fontWeight: 800,
    marginBottom: '12px',
    background: 'linear-gradient(90deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  sectionDesc: {
    color: '#333',
    marginBottom: '16px',
  },
  cardRow: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  card: {
    flex: '1 1 320px',
    padding: '18px',
    borderRadius: '10px',
    background: '#faf6f2',
    border: '1px solid rgba(0,0,0,0.04)',
  },
  uploadInput: {
    display: 'none',
  },
  uploadLabel: {
    display: 'inline-block',
    padding: '10px 14px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg,#FFD700,#FFA500)',
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
  },
  downloadBtn: {
    display: 'inline-block',
    padding: '10px 14px',
    borderRadius: '10px',
    background: '#fff',
    border: '2px solid rgba(255,165,0,0.25)',
    color: '#000',
    fontWeight: 700,
    cursor: 'pointer',
  },
  textarea: {
    width: '100%',
    minHeight: '120px',
    padding: '12px',
    borderRadius: '10px',
    border: '1px solid #e6e2de',
    boxSizing: 'border-box',
    resize: 'vertical',
  },
  subtleMsg: {
    fontSize: '14px',
    color: '#2d2d2d',
    marginTop: '10px',
  },
  socialRow: {
    display: 'flex',
    gap: '10px',
    marginTop: '8px',
  },
  socialBtn: {
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    background: '#fff',
    border: '1px solid rgba(0,0,0,0.06)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
    textAlign: 'center',
    maxWidth: '400px',
    width: '90%',
  },
  modalTitle: {
    fontSize: '20px',
    fontWeight: 700,
    marginBottom: '12px',
    color: '#333',
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    marginTop: '24px',
  },
  cancelBtn: {
    padding: '10px 20px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    background: '#f5f5f5',
    color: '#555',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: '14px',
  },
  confirmBtn: {
    padding: '10px 20px',
    borderRadius: '8px',
    border: 'none',
    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    color: '#fff',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: '14px',
    boxShadow: '0 2px 10px rgba(255, 165, 0, 0.3)',
  }
};

export default function Dashboard() {
  const videoRef = useRef(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    // Ensure autoplay works and video resumes if the browser pauses it
    try {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
    } catch (e) {}
  }, []);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.logo}>AI</div>
          <div>
            <div style={{ fontWeight: 800 }}>AI-Powered Interview Preparation App</div>
            <div style={{ fontSize: 12, color: '#444' }}>Practice. Improve. Succeed.</div>
          </div>
        </div>

        <nav style={styles.nav}>
          <Link to="/resume" style={styles.navLink}>Resume</Link>
          <Link to="/interview" style={styles.navLink}>Interview</Link>
          <span onClick={handleLogout} style={styles.navLink}>Logout</span>
        </nav>
      </header>

      <main style={styles.hero}>
        {/* Background video - place your animated video at public/assets/hero-bg.mp4 */}
        <video
          ref={videoRef}
          style={styles.video}
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onEnded={() => {
            // replay to be extra-safe in browsers that might not honor `loop`
            try {
              videoRef.current && videoRef.current.play();
            } catch (e) {}
          }}
        />

        <div style={styles.heroContent}>
          <h1 style={styles.title}>Ace Your Interviews with AI</h1>
          <p style={styles.desc}>
            Practice real interview questions, get instant feedback, and build a polished resume — all in one place.
            Use adaptive mock interviews powered by AI to level up your skills.
          </p>
        </div>
      </main>

      {/* Interview Preparation Section */}
      <section style={styles.section}>
        <div style={styles.sectionTitle}>Interview Preparation with AI</div>
        <div style={styles.sectionDesc}>Personalized mock interviews, curated question sets, and actionable tips based on your performance.</div>
        <div style={styles.cardRow}>
          <div style={styles.card}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Mock Interviews</div>
            <div style={styles.subtleMsg}>Start adaptive mock interviews tailored to your target role and difficulty level.</div>
          </div>

          <div style={styles.card}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Performance Insights</div>
            <div style={styles.subtleMsg}>Receive AI-driven feedback on answers, pacing, and technical depth.</div>
          </div>
        </div>
      </section>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={styles.modalTitle}>Confirm Logout</div>
            <div style={{ color: '#666', marginBottom: '8px' }}>
              Are you sure you want to log out?
            </div>
            <div style={styles.modalActions}>
              <button style={styles.cancelBtn} onClick={() => setShowLogoutConfirm(false)}>
                Cancel
              </button>
              <button style={styles.confirmBtn} onClick={confirmLogout}>
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Resume Section */}
      <section style={styles.section}>
        <div style={styles.sectionTitle}>Resume</div>
        <div style={styles.sectionDesc}>Upload your resume for an automated analysis. Download a professional resume analysis report after scanning.</div>
        <div style={styles.cardRow}>
          <div style={styles.card}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Upload Resume</div>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf,.doc,.docx"
              style={styles.uploadInput}
              onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
            />
            <label htmlFor="resume-upload" style={styles.uploadLabel}>Choose File</label>
            <div style={styles.subtleMsg}>{resumeFile ? `Selected: ${resumeFile.name}` : 'No file selected'}</div>
          </div>

          <div style={styles.card}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Resume Analysis Report</div>
            <div style={styles.subtleMsg}>Download a generated analysis report after uploading your resume.</div>
            <div style={{ marginTop: 12 }}>
              <button
                style={styles.downloadBtn}
                onClick={() => {
                  // Generate a sample report and trigger download
                  const report = `Resume Analysis Report\n\nFile: ${resumeFile ? resumeFile.name : 'No file uploaded'}\n\nSummary:\n- Overall score: 82/100\n- Suggestions: Improve summary, quantify achievements, format consistency.`;
                  const blob = new Blob([report], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'resume-analysis-report.txt';
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  URL.revokeObjectURL(url);
                }}
              >
                Download Report
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section style={styles.section}>
        <div style={styles.sectionTitle}>User Feedback</div>
        <div style={styles.sectionDesc}>Tell us what you like or what we can improve — your feedback drives product improvements.</div>
        <div>
          <textarea
            style={styles.textarea}
            placeholder="Share your feedback..."
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
          />
          <div style={{ marginTop: 10, display: 'flex', gap: 10, alignItems: 'center' }}>
            <button
              style={styles.uploadLabel}
              onClick={() => {
                // stub submit
                if (!feedbackText.trim()) {
                  setFeedbackMsg({ type: 'error', text: 'Please write some feedback before submitting.' });
                  return;
                }
                // In a real app we'd POST to backend; here show success
                setFeedbackMsg({ type: 'success', text: 'Thank you — your feedback has been received.' });
                setFeedbackText('');
                setTimeout(() => setFeedbackMsg(null), 3500);
              }}
            >
              Submit Feedback
            </button>

            {feedbackMsg && (
              <div style={{ color: feedbackMsg.type === 'success' ? '#218838' : '#c0392b' }}>{feedbackMsg.text}</div>
            )}
          </div>
        </div>
      </section>

      <footer id="footer" style={styles.footer}>
        <div style={styles.footerInner}>
          <div style={styles.footerCol}>
            <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 8 }}>AI-Powered Interview Preparation App</div>
            <div style={styles.small}>Helping candidates prepare with adaptive interviews and personalized feedback.</div>
          </div>

          <div style={styles.footerCol}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Resources</div>
            <div style={styles.small}><Link to="/resume">Resume Builder</Link></div>
            <div style={styles.small}><Link to="/interview">Mock Interviews</Link></div>
            <div style={styles.small}><Link to="/feedback">Feedback Hub</Link></div>
          </div>

          <div style={styles.footerCol}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Contact</div>
            <div style={styles.small}>ai-interviewer02@gmail.com</div>
            <div style={styles.small}>+92 (300) 123-4567</div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 18, color: '#666', fontSize: 13 }}>
          © {new Date().getFullYear()} AI-Powered Interview Preparation App — Built with care.
        </div>
      </footer>
    </div>
  );
}