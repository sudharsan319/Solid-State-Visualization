import React from "react";
import './MainPage.css'; // Your styles
import { useNavigate } from "react-router-dom";

const MainPage = () => {
  const navigate = useNavigate(); // Initialize navigate function

  const handleLearnClick = () => {
    navigate('/SS'); // Navigate to the /SS route
  };

  return (
    <div className="content">
      <header className="main-heading">AM 5011 Project</header>
      <section className="middle-section">Visualising Solid State Structures</section>
      <footer className="end-section">
        <button className="action-button" onClick={handleLearnClick}>
          Learn Solid States
        </button>
      </footer>
    </div>
  );
};

export default MainPage;
