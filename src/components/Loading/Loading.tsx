import React from "react";
import "./Loading.css";

const Loading: React.FC = () => {
  return (
    <div className="loading-container" data-testid="loading">
      <div className="loading-spinner"></div>
      <p>Loading products...</p>
    </div>
  );
};

export default Loading;
