import React, { useContext } from "react";
import { datacontext } from "./Component1";

function Component4() {
  const { count, setCount } = useContext(datacontext);

  return (
    <div style={{ background: "orange", padding: "10px" ,textAlign:"center" }}>
      <h1>Component4</h1>
    </div>
    
  );
}

export default Component4;
