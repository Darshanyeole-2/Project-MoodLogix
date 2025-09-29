// import React from 'react';
// import './LoadingSpinner.css';

// const LoadingSpinner = () => {
//   return (
//     <div className="spinner-container">
//       <div className="loading-spinner"></div>
//       <p>Loading MoodLogix...</p>
//     </div>
//   );
// };

// export default LoadingSpinner;


import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="spinner-container">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3">Loading MoodLogix...</p>
    </div>
  );
};

export default LoadingSpinner;