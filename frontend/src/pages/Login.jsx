// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../context/AuthContext';
// import { useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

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
    marginBottom: '25px',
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
  linksContainer: {
    marginTop: '20px',
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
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
  },
  linkHover: {
    transform: 'scale(1.05)',
    textDecoration: 'underline',
  },
  divider: {
    color: '#ddd',
    fontWeight: '300',
  },
  registerLink: {
    textAlign: 'center',
    marginTop: '20px',
    fontSize: '14px',
    color: '#000',
  },
};

export default function Login() {
  const { login, isAuthenticated } = useAuth();
	const navigate = useNavigate();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [hoveredLink, setHoveredLink] = useState(null);
	const [hoveredBtn, setHoveredBtn] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);


  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError(null);
  try {
    await login(email, password);
    navigate('/dashboard');   // ✅ redirect
  } catch (err) {
    setError(err.response?.data?.message || err.message || 'Login failed');
  } finally {
    setLoading(false);
  }
};


	return (
		<div style={styles.container}>
			<div style={styles.form}>
				<h2 style={styles.title}>Login</h2>
				{error && <div style={styles.errorMsg}>{error}</div>}
				<form onSubmit={handleSubmit}>
					<div style={styles.inputGroup}>
						<label style={styles.label}>Email</label>
						<input 
							style={styles.input} 
							value={email} 
							onChange={(e) => setEmail(e.target.value)} 
							type="email" 
							required 
						/>
					</div>
					<div style={styles.inputGroup}>
						<label style={styles.label}>Password</label>
						<input 
							style={styles.input} 
							value={password} 
							onChange={(e) => setPassword(e.target.value)} 
							type="password" 
							required 
						/>
					</div>
					<button 
						style={{ 
							...styles.button, 
							...(loading ? styles.buttonDisabled : {}),
							...(hoveredBtn && !loading ? styles.buttonHover : {})
						}} 
						type="submit" 
						disabled={loading}
						onMouseEnter={() => setHoveredBtn(true)}
						onMouseLeave={() => setHoveredBtn(false)}
					>
						{loading ? 'Logging in...' : 'Login'}
					</button>
				</form>

				<div style={styles.linksContainer}>
					<Link 
						to="/forgot-password"
						style={{
							...styles.link,
							...(hoveredLink === 'forgot' ? styles.linkHover : {})
						}}
						onMouseEnter={() => setHoveredLink('forgot')}
						onMouseLeave={() => setHoveredLink(null)}
					>
						🔐 Forgot Password?
					</Link>
					<span style={{ color: '#ddd' }}>|</span>
					<Link 
						to="/reset-password"
						style={{
							...styles.link,
							...(hoveredLink === 'reset' ? styles.linkHover : {})
						}}
						onMouseEnter={() => setHoveredLink('reset')}
						onMouseLeave={() => setHoveredLink(null)}
					>
						🔄 Reset Password
					</Link>
				</div>

				<div style={styles.registerLink}>
					Don't have an account? 
					<Link 
						to="/register"
						style={{
							...styles.link,
							marginLeft: '6px'
						}}
						onMouseEnter={() => setHoveredLink('register')}
						onMouseLeave={() => setHoveredLink(null)}
					>
						Register here
					</Link>
				</div>
			</div>
		</div>
	);
}
