import React from "react";
import logo from "./assets/logo.jpg";
function Header(){
    return(
        <>
        <nav style={{display:"flex" , alignItems:'center', gap:'10px', backgroundColor:'lightgray'}}> 
            <img src={logo}  alt="" height='80' width='80' />
            <ul style={{display:'flex',gap:'80px',listStyle:'none'}}>
                <li>Home</li>
                <li>Courses</li>
                <li>About us</li>
                <li>placements</li>
                <li>Internship</li>
                <li>Reviews</li>
            </ul>
        </nav>
        <p></p>
        </>
    )
}
export default Header