// // import React, { createContext, useContext, useState, useEffect } from 'react';
// // import { auth } from '../firebase/config';
// // import { onAuthStateChanged } from 'firebase/auth';

// // const AuthContext = createContext();

// // export const useAuth = () => {
// //   return useContext(AuthContext);
// // };

// // export const AuthProvider = ({ children }) => {
// //   const [currentUser, setCurrentUser] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const unsubscribe = onAuthStateChanged(auth, (user) => {
// //       setCurrentUser(user);
// //       setLoading(false);
// //     });

// //     return unsubscribe;
// //   }, []);

// //   const value = {
// //     currentUser
// //   };

// //   return (
// //     <AuthContext.Provider value={value}>
// //       {!loading && children}
// //     </AuthContext.Provider>
// //   );
// // };




// //Alternate

// // src/context/AuthContext.js
// import React, { createContext, useContext, useState, useEffect } from 'react';
// import { auth } from '../firebase/config';
// import { onAuthStateChanged } from 'firebase/auth';

// const AuthContext = createContext();

// export const useAuth = () => {
//   return useContext(AuthContext);
// };

// export const AuthProvider = ({ children }) => {
//   const [currentUser, setCurrentUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       setCurrentUser(user);
//       setLoading(false);
//     });

//     return unsubscribe;
//   }, []);

//   // Function to set demo user
//   const setDemoUser = () => {
//     const demoUser = {
//       uid: 'demo-user-id',
//       email: 'demo@moodlogix.com',
//       displayName: 'Demo User',
//       emailVerified: true
//     };
//     setCurrentUser(demoUser);
//   };

//   // Function to logout
//   const logout = () => {
//     setCurrentUser(null);
//   };

//   const value = {
//     currentUser,
//     setDemoUser,
//     logout
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {!loading && children}
//     </AuthContext.Provider>
//   );
// };


//alternate

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user data exists in localStorage on initial load
  useEffect(() => {
    const savedUser = localStorage.getItem('demoUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Function to set demo user
  const setDemoUser = (email) => {
    const demoUser = {
      uid: 'demo-user-id',
      email: email || 'demo@moodlogix.com',
      displayName: 'Demo User',
      emailVerified: true
    };
    setCurrentUser(demoUser);
    localStorage.setItem('demoUser', JSON.stringify(demoUser));
  };

  // Function to logout
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('demoUser');
  };

  const value = {
    currentUser,
    setDemoUser,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};