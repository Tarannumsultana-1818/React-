import React from "react";
import Header from "./Header";
import Footer from "./assets/Footer";

function App() {
  return (
    <>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>Welcome to the react-Topic:Components </h1>
      <Header></Header>
      <h2>Today we are learning about components</h2>
      <p>In online mood</p>
      <h2>Teacher Details</h2>
      <p><b>Name:</b> Deepika</p>
      <p><b>Experience:</b> 2 Years</p>
      <p><b>Subject:</b> React, JavaScript</p>



      <Footer></Footer>

    </>
  )
}
export default App