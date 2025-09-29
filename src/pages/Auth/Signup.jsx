// import React, { useState } from 'react';
// import { createUserWithEmailAndPassword } from 'firebase/auth';
// import { auth } from '../../firebase/config';
// import { Link, useNavigate } from 'react-router-dom';
// import './Auth.css';

// const Signup = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [passwordConfirm, setPasswordConfirm] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (password !== passwordConfirm) {
//       return setError('Passwords do not match');
//     }
    
//     try {
//       setError('');
//       setLoading(true);
//       await createUserWithEmailAndPassword(auth, email, password);
//       navigate('/');
//     } catch (error) {
//       setError('Failed to create account: ' + error.message);
//     }
    
//     setLoading(false);
//   };

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <div className="auth-header">
//           <i className="fas fa-brain"></i>
//           <h2>Create Your Account</h2>
//           <p>Start your emotional wellness journey</p>
//         </div>
        
//         {error && <div className="alert alert-danger">{error}</div>}
        
//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label>Email</label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="form-control"
//             />
//           </div>
          
//           <div className="form-group">
//             <label>Password</label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               className="form-control"
//             />
//           </div>
          
//           <div className="form-group">
//             <label>Password Confirmation</label>
//             <input
//               type="password"
//               value={passwordConfirm}
//               onChange={(e) => setPasswordConfirm(e.target.value)}
//               required
//               className="form-control"
//             />
//           </div>
          
//           <button 
//             disabled={loading} 
//             type="submit" 
//             className="btn btn-primary btn-auth"
//           >
//             {loading ? 'Creating Account...' : 'Sign Up'}
//           </button>
//         </form>
        
//         <div className="auth-footer">
//           <p>Already have an account? <Link to="/login">Sign In</Link></p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;



//alternate

// src/pages/Auth/Signup.jsx
import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase/config';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setDemoUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== passwordConfirm) {
      return setError('Passwords do not match');
    }
    
    // DEMO MODE: Bypass Firebase authentication for demo purposes
    if (email && password) {
      setLoading(true);
      setTimeout(() => {
        setDemoUser(); // Set the demo user in context
        setLoading(false);
        navigate('/'); // Navigate to dashboard
      }, 1000);
      return;
    }
    
    try {
      setError('');
      setLoading(true);
      await createUserWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (error) {
      setError('Failed to create account: ' + error.message);
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <i className="fas fa-brain"></i>
          <h2>Create Your Account</h2>
          <p>Start your emotional wellness journey</p>
          
          <div className="alert alert-info mt-3">
            <small>
              <i className="fas fa-info-circle me-2"></i>
              Demo mode: Registration is simulated for testing
            </small>
          </div>
        </div>
        
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-control"
              placeholder="Enter any email for demo"
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="form-control"
              placeholder="Enter any password for demo"
            />
          </div>
          
          <div className="form-group">
            <label>Password Confirmation</label>
            <input
              type="password"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              required
              className="form-control"
              placeholder="Confirm your password"
            />
          </div>
          
          <button 
            disabled={loading} 
            type="submit" 
            className="btn btn-primary btn-auth"
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Creating Account...
              </>
            ) : (
              'Sign Up'
            )}
          </button>
        </form>
        
        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign In</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Signup;