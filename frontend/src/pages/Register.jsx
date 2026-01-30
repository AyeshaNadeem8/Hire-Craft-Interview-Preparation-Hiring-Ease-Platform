// import React, { useState } from 'react';
// import { useAuth } from '../context/AuthContext';
// import { Link } from 'react-router-dom';

// const styles = {
//   container: {
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     minHeight: '100vh',
//     background: '#f5f1ed',
//     padding: '20px',
//     fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
//   },
//   form: {
//     backgroundColor: 'white',
//     borderRadius: '20px',
//     padding: '40px',
//     boxShadow: '0 15px 50px rgba(0, 0, 0, 0.1)',
//     maxWidth: '500px',
//     width: '100%',
//     maxHeight: '90vh',
//     overflowY: 'auto',
//   },
//   title: {
//     fontSize: '32px',
//     fontWeight: 'bold',
//     background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//     backgroundClip: 'text',
//     marginBottom: '25px',
//     textAlign: 'center',
//   },
//   inputGroup: {
//     marginBottom: '18px',
//   },
//   label: {
//     display: 'block',
//     fontSize: '14px',
//     fontWeight: '600',
//     color: '#000',
//     marginBottom: '8px',
//   },
//   input: {
//     width: '100%',
//     padding: '14px',
//     fontSize: '14px',
//     border: '2px solid #ddd',
//     borderRadius: '12px',
//     boxSizing: 'border-box',
//     transition: 'all 0.3s ease',
//     color: '#000',
//     backgroundColor: '#fafaf8',
//   },
//   inputFocus: {
//     borderColor: '#FFA500',
//     boxShadow: '0 0 8px rgba(255, 165, 0, 0.3)',
//     backgroundColor: '#fff',
//   },
//   button: {
//     width: '100%',
//     padding: '14px',
//     fontSize: '16px',
//     fontWeight: 'bold',
//     background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '12px',
//     cursor: 'pointer',
//     marginTop: '12px',
//     transition: 'all 0.3s ease',
//     textShadow: '0 2px 4px rgba(0,0,0,0.2)',
//     boxShadow: '0 8px 20px rgba(255, 165, 0, 0.3)',
//   },
//   buttonHover: {
//     transform: 'scale(1.05)',
//     boxShadow: '0 12px 28px rgba(255, 165, 0, 0.4)',
//   },
//   buttonDisabled: {
//     backgroundColor: '#ccc',
//     cursor: 'not-allowed',
//     transform: 'scale(1)',
//   },
//   successMsg: {
//     color: '#27ae60',
//     fontSize: '14px',
//     marginBottom: '16px',
//     padding: '12px',
//     backgroundColor: '#d5f4e6',
//     borderRadius: '10px',
//     textAlign: 'center',
//     border: '2px solid #27ae60',
//   },
//   errorMsg: {
//     color: '#c0392b',
//     fontSize: '14px',
//     marginBottom: '16px',
//     padding: '12px',
//     backgroundColor: '#fadbd8',
//     borderRadius: '10px',
//     textAlign: 'center',
//     border: '2px solid #e74c3c',
//   },
//   linksContainer: {
//     marginTop: '20px',
//     display: 'flex',
//     gap: '12px',
//     flexWrap: 'wrap',
//     justifyContent: 'center',
//   },
//   link: {
//     background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//     backgroundClip: 'text',
//     textDecoration: 'none',
//     fontSize: '14px',
//     fontWeight: '600',
//     cursor: 'pointer',
//     transition: 'all 0.3s ease',
//   },
//   linkHover: {
//     transform: 'scale(1.05)',
//     textDecoration: 'underline',
//   },
//   loginLink: {
//     textAlign: 'center',
//     marginTop: '20px',
//     fontSize: '14px',
//     color: '#000',
//   },
// };

// export default function Register() {
// 	const { register } = useAuth();
// 	const [fullName, setName] = useState('');
// 	const [age, setAge] = useState('');
// 	const [gender, setGender] = useState('');
// 	const [email, setEmail] = useState('');
// 	const [password, setPassword] = useState('');
// 	const [loading, setLoading] = useState(false);
// 	const [message, setMessage] = useState(null);
// 	const [error, setError] = useState(null);
// 	const [hoveredLink, setHoveredLink] = useState(null);
// 	const [hoveredBtn, setHoveredBtn] = useState(false);

// 	const handleSubmit = async (e) => {
// 		e.preventDefault();
// 		setLoading(true);
// 		setError(null);
// 		setMessage(null);
// 		try {
// 			const res = await register(fullName, email, password, age, gender);
// 			setMessage(res.message || 'Registration successful. Check email for activation.');
// 			// Clear form
// 			setName('');
// 			setAge('');
// 			setGender('');
// 			setEmail('');
// 			setPassword('');
// 		} catch (err) {
// 			setError(err.response?.data?.message || err.message || 'Registration failed');
// 		} finally {
// 			setLoading(false);
// 		}
// 	};

// 	return (
// 		<div style={styles.container}>
// 			<div style={styles.form}>
// 				<h2 style={styles.title}>Register</h2>
// 				{message && <div style={styles.successMsg}>{message}</div>}
// 				{error && <div style={styles.errorMsg}>{error}</div>}
// 				<form onSubmit={handleSubmit}>
// 					<div style={styles.inputGroup}>
// 						<label style={styles.label}>Full Name</label>
// 						<input 
// 							style={styles.input} 
// 							value={fullName} 
// 							onChange={(e) => setName(e.target.value)} 
// 							placeholder="Enter your full name"
// 							required 
// 						/>
// 					</div>
// 					<div style={styles.inputGroup}>
// 						<label style={styles.label}>Age</label>
// 						<input 
// 							style={styles.input} 
// 							value={age} 
// 							onChange={(e) => setAge(e.target.value)} 
// 							type="number"
// 							min="13"
// 							max="120"
// 							placeholder="Enter your age"
// 							required 
// 						/>
// 					</div>
// 					<div style={styles.inputGroup}>
// 						<label style={styles.label}>Gender</label>
// 						<select 
// 							style={styles.input} 
// 							value={gender} 
// 							onChange={(e) => setGender(e.target.value)}
// 							required 
// 						>
// 							<option value="">-- Select Gender --</option>
// 							<option value="Male">Male</option>
// 							<option value="Female">Female</option>
// 							<option value="Other">Other</option>
// 							<option value="Prefer not to say">Prefer not to say</option>
// 						</select>
// 					</div>
// 					<div style={styles.inputGroup}>
// 						<label style={styles.label}>Email</label>
// 						<input 
// 							style={styles.input} 
// 							value={email} 
// 							onChange={(e) => setEmail(e.target.value)} 
// 							type="email"
// 							placeholder="Enter your email"
// 							required 
// 						/>
// 					</div>
// 					<div style={styles.inputGroup}>
// 						<label style={styles.label}>Password</label>
// 						<input 
// 							style={styles.input} 
// 							value={password} 
// 							onChange={(e) => setPassword(e.target.value)} 
// 							type="password"
// 							placeholder="Enter a strong password"
// 							required 
// 						/>
// 					</div>
// 					<button 
// 						style={{ 
// 							...styles.button, 
// 							...(loading ? styles.buttonDisabled : {}),
// 							...(hoveredBtn && !loading ? styles.buttonHover : {})
// 						}} 
// 						type="submit" 
// 						disabled={loading}
// 						onMouseEnter={() => setHoveredBtn(true)}
// 						onMouseLeave={() => setHoveredBtn(false)}
// 					>
// 						{loading ? 'Registering...' : 'Register'}
// 					</button>
// 				</form>

// 				<div style={styles.linksContainer}>
// 					<Link 
// 						to="/activate"
// 						style={{
// 							...styles.link,
// 							...(hoveredLink === 'activate' ? styles.linkHover : {})
// 						}}
// 						onMouseEnter={() => setHoveredLink('activate')}
// 						onMouseLeave={() => setHoveredLink(null)}
// 					>
// 						✅ Activate Account
// 					</Link>
// 				</div>

// 				<div style={styles.loginLink}>
// 					Already have an account? 
// 					<Link 
// 						to="/login"
// 						style={{
// 							...styles.link,
// 							marginLeft: '6px'
// 						}}
// 						onMouseEnter={() => setHoveredLink('login')}
// 						onMouseLeave={() => setHoveredLink(null)}
// 					>
// 						Login here
// 					</Link>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f5f1ed', padding: '20px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' },
  form: { backgroundColor: 'white', borderRadius: '20px', padding: '40px', boxShadow: '0 15px 50px rgba(0,0,0,0.1)', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto' },
  title: { fontSize: '32px', fontWeight: 'bold', background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '25px', textAlign: 'center' },
  inputGroup: { marginBottom: '18px' },
  label: { display: 'block', fontSize: '14px', fontWeight: '600', color: '#000', marginBottom: '8px' },
  input: { width: '100%', padding: '14px', fontSize: '14px', border: '2px solid #ddd', borderRadius: '12px', boxSizing: 'border-box', transition: 'all 0.3s ease', color: '#000', backgroundColor: '#fafaf8' },
  button: { width: '100%', padding: '14px', fontSize: '16px', fontWeight: 'bold', background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', marginTop: '12px' },
  buttonDisabled: { backgroundColor: '#ccc', cursor: 'not-allowed' },
  successMsg: { color: '#27ae60', fontSize: '14px', marginBottom: '16px', padding: '12px', backgroundColor: '#d5f4e6', borderRadius: '10px', textAlign: 'center', border: '2px solid #27ae60' },
  errorMsg: { color: '#c0392b', fontSize: '14px', marginBottom: '16px', padding: '12px', backgroundColor: '#fadbd8', borderRadius: '10px', textAlign: 'center', border: '2px solid #e74c3c' },
  linksContainer: { marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' },
  link: { background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', textDecoration: 'none', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
  loginLink: { textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#000' },
};

export default function Register() {
  const { register } = useAuth();
  const [fullName, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [gender, setGender] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const res = await register({ fullName, email, password, phoneNumber, gender });
      setMessage(res.message || 'Registration successful. Check email for activation.');
      setName(''); setPhoneNumber(''); setGender(''); setEmail(''); setPassword('');
    } catch (err) {
      const errorMsg = err.message || err?.data?.message || 'Registration failed';
      setError(errorMsg);
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.form}>
        <h2 style={styles.title}>Register</h2>
        {message && <div style={styles.successMsg}>{message}</div>}
        {error && <div style={styles.errorMsg}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input style={styles.input} value={fullName} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" required />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Phone Number</label>
            <input style={styles.input} value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} type="tel" placeholder="Enter your phone number" required />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Gender</label>
            <select style={styles.input} value={gender} onChange={(e) => setGender(e.target.value)} required>
              <option value="">-- Select Gender --</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input style={styles.input} value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" required />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input style={styles.input} value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Enter a strong password" required />
          </div>
          <button style={{ ...styles.button, ...(loading ? styles.buttonDisabled : {}) }} type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <div style={styles.linksContainer}>
          <Link to="/activate" style={styles.link}>✅ Activate Account</Link>
        </div>
        <div style={styles.loginLink}>
          Already have an account? <Link to="/login" style={styles.link}>Login here</Link>
        </div>
      </div>
    </div>
  );
}
