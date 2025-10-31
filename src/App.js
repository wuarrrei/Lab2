import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Container from "./components/Container";
import Button from "./components/Button";

import A3 from "./pages/A3";
import A4 from "./pages/A4";
import A6 from "./pages/A6";
import Q5 from "./pages/Q5";
import R8 from "./pages/R8";
import audi from "./images/audi.png";
function App(){
  const handleClick = () => alert("Здравствуйте, Константин!");
  return(
    <Router>
      <Navigation />
      <Container>
        <Routes>
        <Route path="/" element={<h1>Добро пожаловать на страницу!</h1>} />
        <Route path="/A3" element={<A3 />} />
        <Route path="/A4" element={<A4 />} />
        <Route path="/A6" element={<A6 />} />
        <Route path="/Q5" element={<Q5 />} />
        <Route path="/R8" element={<R8 />} />
        </Routes>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}
          >
            <img 
              src={audi}
              alt=" " 
              style={{ width: "200px" }} 
            />
           <Button text="Нажми" onClick={handleClick} />
          </div>
      </Container>
    </Router>
  );
}
export default App;