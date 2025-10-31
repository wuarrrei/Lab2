import React from "react";
import {Link} from "react-router-dom";
import audi from "../images/audi.png";
function Navigation(){
    return(
        <nav
            style={{
                backgroundColor: "#202020",
                padding: "15px",
                display: "flex",
                justifyContent: "center",
                gap: "20px"
            }}
        >
            
            <img src={audi} alt="Audi" style={{ width: "40px" }} />
            <Link to="/" style={{color:"white", textDecoration:"none"}}>Главная</Link>
            <Link to="/A3" style={{color:"white", textDecoration:"none"}}>Audi A3</Link>
            <Link to="/A4" style={{color:"white", textDecoration:"none"}}>Audi A4</Link>
            <Link to="/A6" style={{color:"white", textDecoration:"none"}}>Audi A6</Link>
            <Link to="/Q5" style={{color:"white", textDecoration:"none"}}>Audi Q5</Link>
            <Link to="/R8" style={{color:"white", textDecoration:"none"}}>Audi R8</Link>
        </nav>
    );
}
export default Navigation;