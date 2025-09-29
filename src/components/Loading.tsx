import React from "react";

const Loading: React.FC = () => {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <div className="spinner" />
      <p>Loading...</p>
      <style>{`
        .spinner {
          margin: 0 auto 10px;
          width: 40px;
          height: 40px;
          border: 4px solid #ccc;
          border-top: 4px solid #007bff;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Loading;
