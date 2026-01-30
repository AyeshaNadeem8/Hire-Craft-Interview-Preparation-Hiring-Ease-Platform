import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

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
  form: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '40px',
    boxShadow: '0 15px 50px rgba(0, 0, 0, 0.1)',
    maxWidth: '420px',
    width: '100%',
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '30px',
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: '18px',
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#000',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    padding: '14px',
    fontSize: '14px',
    border: '2px solid #ddd',
    borderRadius: '12px',
    boxSizing: 'border-box',
    transition: 'all 0.3s ease',
    color: '#000',
    backgroundColor: '#fafaf8',
  },
  inputFocus: {
    borderColor: '#FFA500',
    boxShadow: '0 0 8px rgba(255, 165, 0, 0.3)',
    backgroundColor: '#fff',
  },
  button: {
    width: '100%',
    padding: '14px',
    fontSize: '16px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    marginTop: '12px',
    transition: 'all 0.3s ease',
    textShadow: '0 2px 4px rgba(0,0,0,0.2)',
    boxShadow: '0 8px 20px rgba(255, 165, 0, 0.3)',
  },
  buttonHover: {
    transform: 'scale(1.05)',
    boxShadow: '0 12px 28px rgba(255, 165, 0, 0.4)',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
    cursor: 'not-allowed',
    transform: 'scale(1)',
  },
  successMsg: {
    color: '#27ae60',
    fontSize: '14px',
    marginBottom: '16px',
    padding: '12px',
    backgroundColor: '#d5f4e6',
    borderRadius: '10px',
    textAlign: 'center',
    border: '2px solid #27ae60',
  },
  errorMsg: {
    color: '#c0392b',
    fontSize: '14px',
    marginBottom: '16px',
    padding: '12px',
    backgroundColor: '#fadbd8',
    borderRadius: '10px',
    textAlign: 'center',
    border: '2px solid #e74c3c',
  },
  warningMsg: {
    color: '#e67e22',
    fontSize: '14px',
    marginBottom: '16px',
    padding: '12px',
    backgroundColor: '#fdebd0',
    borderRadius: '10px',
    textAlign: 'center',
    border: '2px solid #e67e22',
  },
  loginLink: {
    textAlign: 'center',
    marginTop: '20px',
    fontSize: '14px',
    color: '#000',
  },
  link: {
    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginLeft: '6px',
  },
  linkHover: {
    transform: 'scale(1.05)',
    textDecoration: 'underline',
  },
};

export default function ResetPassword() {
  const query = useQuery();
  const token = query.get('token');
console.log('Reset token:', token);
  const { resetPassword } = useAuth();
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [hoveredLink, setHoveredLink] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);
    try {
      await resetPassword(password, token);
      setMessage('Password reset successful. Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.form}>
        <h2 style={styles.title}>🔄 Reset Password</h2>
        {!token && <div style={styles.warningMsg}>⚠️ Missing reset token. Please use the link from your email.</div>}
        {message && <div style={styles.successMsg}>✅ {message}</div>}
        {error && <div style={styles.errorMsg}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>New Password</label>
            <input 
              style={styles.input} 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              type="password" 
              required 
              disabled={!token}
            />
          </div>
          <button 
            style={{ 
              ...styles.button, 
              ...(loading || !token ? styles.buttonDisabled : {}),
              ...(hoveredBtn && !loading && token ? styles.buttonHover : {})
            }} 
            type="submit" 
            disabled={loading || !token}
            onMouseEnter={() => setHoveredBtn(true)}
            onMouseLeave={() => setHoveredBtn(false)}
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>

        <div style={styles.loginLink}>
          Back to login?
          <Link 
            to="/login"
            style={{
              ...styles.link,
              ...(hoveredLink === 'login' ? styles.linkHover : {})
            }}
            onMouseEnter={() => setHoveredLink('login')}
            onMouseLeave={() => setHoveredLink(null)}
          >
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
}
