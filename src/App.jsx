import React from "react";
import { Routes, Route } from "react-router-dom";
import MainPage from "./MainPage";
import Page from "./SS/Page"; // Import the Page component from the SS directory
import App1 from './SS/BCC/Page';
 // Import the TargetPage component from the SS/BCC directory
const App = () => {
  return (
    <Routes>
      {/* Route for MainPage */}
      <Route path="/" element={<MainPage />} />

      {/* Route for SS/Page */}
      <Route path="/SS" element={<Page />} />

      {/* Route for Layer/Page */}
      <Route path="/target-page" element={<App1 />} />
    </Routes>
  );
};

export default App;


