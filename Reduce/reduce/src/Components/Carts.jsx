import React, { useReducer } from "react";

/* Initial State */
const initialState = {
  count: 0
};

/* Reducer Function */
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return { count: state.count + 1 };

    case "REMOVE":
      return { count: state.count > 0 ? state.count - 1 : 0 };

    case "RESET":
      return { count: 0 };

    default:
      return state;
  }
}

function Carts() {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "40px",
        background: "black",
        color: "white",
        padding: "30px",
        borderRadius: "10px",
        width: "400px",
        height:50
       
      }}
    >
      <h2     
          style={{
            background: "black",
            color: "white",
            padding: "8px 16px",
            borderRadius: "6px",
            display: "inline-block",
            marginTop: "10px",
            fontSize: "20px",
            fontWeight: "bold"
          }}
        >
        
       🛒 Shopping Cart</h2>

<div>
    <h3 style={{
            
            color: "black",
            padding: "8px 16px",
            // display: "inline-block",
            marginTop: "10px",
            fontSize: "40px",
            
          }}>
        Items in cart:
        
        {state.count}
    </h3>
</div>


      

      <div style={{ marginTop: "30px" }}>
        <button
          onClick={() => dispatch({ type: "ADD" })}
          style={{
            background: "green",
            color: "white",
            padding: "10px 15px",
            border: "none",
            borderRadius: "5px",
            margin: "8px",
            cursor: "pointer"
          }}
        >
          ➕ Add Item
        </button>

        <button
          onClick={() => dispatch({ type: "REMOVE" })}
          style={{
            background: "red",
            color: "white",
            padding: "10px 15px",
            border: "none",
            borderRadius: "5px",
            margin: "8px",
            cursor: "pointer"
          }}
        >
          ➖ Remove Item
        </button>

        <button
          onClick={() => dispatch({ type: "RESET" })}
          style={{
            background: "orange",
            color: "white",
            padding: "10px 15px",
            border: "none",
            borderRadius: "5px",
            margin: "8px",
            cursor: "pointer"
          }}
        >
          🔁 Reset Cart
        </button> 
      </div>
    </div>
  );
}

export default Carts;
