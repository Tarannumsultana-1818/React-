import React from "react";
import Carts from "./Components/Carts";

function App() {
  return (
    <div
      style={{
        minHeight: "70vh",
        backgroundColor: "#f2f2f2",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <Carts />
    </div>
  );
}

export default App;
