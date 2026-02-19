import React from "react";
import logo from "./assets/logo.jpg";
import logo2 from "./assets/logo2.jpg";
import logo3 from "./assets/logo3.jpg";


function CarouselComponent(){
    return (
        <>
      <div
        id="carouselExampleIndicators"
        className="carousel slide"
        data-bs-ride="carousel"
       
      >
        
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"></button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={logo} className="d-block w-100" style={{ height: "700px", objectFit: "cover" }} alt="" />
          </div>

          <div className="carousel-item">
            <img src={logo2} className="d-block w-100" style={{ height: "700px", objectFit: "cover" }} alt="" />
          </div>

          <div className="carousel-item">
            <img src={logo3} className="d-block w-100" style={{ height: "700px", objectFit: "cover" }} alt="" />
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
  
  






        </>
    )
}
export default CarouselComponent;





