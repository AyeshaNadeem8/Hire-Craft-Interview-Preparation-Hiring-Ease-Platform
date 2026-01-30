import React from 'react';
import { useNavigate } from 'react-router-dom';

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: '#f5f1ed',
    padding: '20px',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
  },
  content: {
    textAlign: 'center',
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '60px 40px',
    boxShadow: '0 15px 50px rgba(0, 0, 0, 0.1)',
    maxWidth: '600px',
    width: '100%',
  },
  iconContainer: {
    fontSize: '80px',
    marginBottom: '20px',
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '15px',
  },
  subtitle: {
    fontSize: '18px',
    color: '#000',
    marginBottom: '10px',
    lineHeight: '1.6',
  },
  features: {
    display: 'flex',
    justifyContent: 'space-around',
    margin: '40px 0',
    flexWrap: 'wrap',
    gap: '20px',
  },
  feature: {
    flex: '1',
    minWidth: '150px',
  },
  featureIcon: {
    fontSize: '40px',
    marginBottom: '8px',
  },
  featureText: {
    fontSize: '14px',
    color: '#000',
    fontWeight: '500',
  },
  buttonContainer: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: '40px',
  },
  button: {
    padding: '16px 40px',
    fontSize: '18px',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    flex: '1',
    minWidth: '160px',
    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    color: '#fff',
    textShadow: '0 2px 4px rgba(0,0,0,0.2)',
    boxShadow: '0 8px 20px rgba(255, 165, 0, 0.3)',
  },
};

export default function Welcome() {
  const navigate = useNavigate();
  const [hoveredBtn, setHoveredBtn] = React.useState(null);

  const handleButtonHover = (btn) => {
    setHoveredBtn(btn);
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.iconContainer}>🎯</div>
        <h1 style={styles.title}>AI-Powered Interview Preparation App</h1>
        <p style={styles.subtitle}>
          Master your interview skills with our intelligent platform
        </p>
        <p style={{ fontSize: '16px', color: '#666', marginBottom: '30px' }}>
          Practice, learn, and succeed in your next interview
        </p>

        <div style={styles.features}>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>🚀</div>
            <div style={styles.featureText}>Fast & Easy</div>
          </div>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>🤖</div>
            <div style={styles.featureText}>AI Powered</div>
          </div>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>📈</div>
            <div style={styles.featureText}>Track Progress</div>
          </div>
        </div>

        <div style={styles.buttonContainer}>
          <button
            style={{
              ...styles.button,
              transform: hoveredBtn === 'login' ? 'scale(1.08)' : 'scale(1)',
            }}
            onMouseEnter={() => handleButtonHover('login')}
            onMouseLeave={() => handleButtonHover(null)}
            onClick={() => navigate('/login')}
          >
            🔐 Login
          </button>
          <button
            style={{
              ...styles.button,
              transform: hoveredBtn === 'register' ? 'scale(1.08)' : 'scale(1)',
            }}
            onMouseEnter={() => handleButtonHover('register')}
            onMouseLeave={() => handleButtonHover(null)}
            onClick={() => navigate('/register')}
          >
            ✍️ Register
          </button>
        </div>
      </div>
    </div>
  );
}
