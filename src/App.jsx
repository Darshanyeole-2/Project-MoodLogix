// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { auth } from './firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import Navbar from './components/Navbar/Navbar';
import Dashboard from './pages/Dashboard/Dashboard';
import MoodLogger from './pages/MoodLogger/MoodLogger';
import Analytics from './pages/Analytics/Analytics';
import Chatbot from './pages/Chatbot/Chatbot';
import AdminPanel from './pages/AdminPanel/AdminPanel';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import LoadingSpinner from './components/UI/LoadingSpinner';
import { AuthProvider } from './context/AuthContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <LoadingSpinner />;  // This line should be correct
  }

  return (
    <AuthProvider value={{ user }}>
      <Router>
        <div className="App">
          {user && <Navbar />}
          <div className= 'main-content'>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/" element={<Dashboard /> } />
              <Route path="/log-mood" element={ <MoodLogger /> } />
              <Route path="/analytics" element={ <Analytics />  } />
              <Route path="/chatbot" element= {<Chatbot /> }/>
              <Route path="/admin" element= {<AdminPanel />  }/>
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;



// //alternate

// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import Navbar from './components/Navbar/Navbar';
// import Dashboard from './pages/Dashboard/Dashboard';
// import MoodLogger from './pages/MoodLogger/MoodLogger';
// import Analytics from './pages/Analytics/Analytics';
// import Chatbot from './pages/Chatbot/Chatbot';
// import AdminPanel from './pages/AdminPanel/AdminPanel';
// import Login from './pages/Auth/Login';
// import Signup from './pages/Auth/Signup';
// import LoadingSpinner from './components/UI/LoadingSpinner';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import './App.css';

// // Create a component that handles the routing based on auth state
// function AppContent() {
//   const { currentUser, loading } = useAuth();

//   if (loading) {
//     return <LoadingSpinner />;
//   }

//   return (
//     <div className="App">
//       {currentUser && <Navbar />}
//       <div className={currentUser ? 'main-content' : ''}>
//         <Routes>
//           <Route 
//             path="/login" 
//             element={currentUser ? <Navigate to="/" /> : <Login />} 
//           />
//           <Route 
//             path="/signup" 
//             element={currentUser ? <Navigate to="/" /> : <Signup />} 
//           />
//           <Route 
//             path="/" 
//             element={currentUser ? <Dashboard /> : <Navigate to="/login" />} 
//           />
//           <Route 
//             path="/log-mood" 
//             element={currentUser ? <MoodLogger /> : <Navigate to="/login" />} 
//           />
//           <Route 
//             path="/analytics" 
//             element={currentUser ? <Analytics /> : <Navigate to="/login" />} 
//           />
//           <Route 
//             path="/chatbot" 
//             element={currentUser ? <Chatbot /> : <Navigate to="/login" />} 
//           />
//           <Route 
//             path="/admin" 
//             element={currentUser ? <AdminPanel /> : <Navigate to="/login" />} 
//           />
//         </Routes>
//       </div>
//     </div>
//   );
// }

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <AppContent />
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;