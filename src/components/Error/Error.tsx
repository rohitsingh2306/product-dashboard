import React from "react";
import "./Error.css";

interface ErrorProps {
  message: string;
}

const Error: React.FC<ErrorProps> = ({ message }) => {
  return (
    <div className="error-container" data-testid="error">
      <div className="error-icon">⚠️</div>
      <h2>Error</h2>
      <p>{message}</p>
    </div>
  );
};

export default Error;
