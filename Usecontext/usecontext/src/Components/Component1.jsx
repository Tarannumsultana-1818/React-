import React, { createContext, useState } from "react";
import Component2 from "./Component2";
import Component3 from "./Component3";
import Component4 from "./Component4";

export const datacontext = createContext();

function Component1() {
  const [count, setCount] = useState(0);

  return (
    <datacontext.Provider value={{ count, setCount }}>
      <div style={{ background: "blue", color: "white", p:"10px",textAlign:"center" }}>
        <h1>This is Component1</h1>
      </div>

      <Component2 />
      <Component3 />
      <Component4 />

      {/* Counter & Button OUTSIDE Component4 */}
      <h2 style={{textAlign:"center"}}>This is counter Example: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
    </datacontext.Provider>
  );
}

export default Component1;
