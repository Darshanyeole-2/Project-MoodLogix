// // components/Navbar/Navbar.js
// import React from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { signOut } from 'firebase/auth';
// import { auth } from '../../firebase/config';
// import './Navbar.css';

// const Navbar = () => {
//   const location = useLocation();

//   const handleLogout = () => {
//     signOut(auth);
//   };

//   return (
//     <nav className="navbar">
//       <div className="navbar-brand">
//         <i className="fas fa-brain"></i>
//         <span>MoodLogix</span>
//       </div>
//       <div className="navbar-links">
//         <Link 
//           to="/" 
//           className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
//         >
//           <i className="fas fa-home"></i>
//           Dashboard
//         </Link>
//         <Link 
//           to="/log-mood" 
//           className={location.pathname === '/log-mood' ? 'nav-link active' : 'nav-link'}
//         >
//           <i className="fas fa-pencil-alt"></i>
//           Log Mood
//         </Link>
//         <Link 
//           to="/analytics" 
//           className={location.pathname === '/analytics' ? 'nav-link active' : 'nav-link'}
//         >
//           <i className="fas fa-chart-line"></i>
//           Analytics
//         </Link>
//         <Link 
//           to="/chatbot" 
//           className={location.pathname === '/chatbot' ? 'nav-link active' : 'nav-link'}
//         >
//           <i className="fas fa-robot"></i>
//           AI Chat
//         </Link>
//         <button className="logout-btn" onClick={handleLogout}>
//           <i className="fas fa-sign-out-alt"></i>
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


//alternate

// src/components/Navbar/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    // Try Firebase logout first, then fallback to demo logout
    signOut(auth).catch(() => {
      // If Firebase fails (demo mode), use context logout
      logout();
    });
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <i className="fas fa-brain"></i>
        <span>MoodLogix</span>
      </div>
      <div className="navbar-links">
        <Link 
          to="/" 
          className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
        >
          <i className="fas fa-home"></i>
          <span>Dashboard</span>
        </Link>
        <Link 
          to="/log-mood" 
          className={location.pathname === '/log-mood' ? 'nav-link active' : 'nav-link'}
        >
          <i className="fas fa-pencil-alt"></i>
          <span>Log Mood</span>
        </Link>
        <Link 
          to="/analytics" 
          className={location.pathname === '/analytics' ? 'nav-link active' : 'nav-link'}
        >
          <i className="fas fa-chart-line"></i>
          <span>Analytics</span>
        </Link>
        <Link 
          to="/chatbot" 
          className={location.pathname === '/chatbot' ? 'nav-link active' : 'nav-link'}
        >
          <i className="fas fa-robot"></i>
          <span>AI Chat</span>
        </Link>
        <button className="logout-btn" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt"></i>
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;