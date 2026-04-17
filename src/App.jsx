import {BrowserRouter as Router, Routes, Route}
from "react-router";

import Home from "./pages/Home.jsx";
import Nav from "./components/Nav.jsx";
import DragonBall from "./pages/DragonBall.jsx";
import RickAndMortyPage from "./pages/RickAndMorty.jsx";

// App.jsx
import React from 'react';
import './App.css';

function App() {
  return (
    <>
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dragon" element={<DragonBall />} />
        <Route path="/rickandmorty" element={<RickAndMortyPage />} />
      </Routes>
    </Router>
    </>
  );
}

export default App
