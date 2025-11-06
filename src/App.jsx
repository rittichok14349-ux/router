import React from "react";
import Home from "./Home";
import About from "./About";
import Card from "./Card";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
const App = () => {
  return (
    <>
      
        <Router>
          
          <nav className="bg-white shadow-md rounded-b-2xl w-full flex justify-center gap-6 py-4 mb-8">
            <Link
              to="/"
              className="text-blue-600 font-semibold hover:underline"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-blue-600 font-semibold hover:underline"
            >
              About
            </Link>
           
          </nav>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/card" element={<Card />} />
          </Routes>
          
        </Router>
      
    </> 
  );
};

export default App;
