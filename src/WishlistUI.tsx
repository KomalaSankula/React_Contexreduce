import React, { useContext } from "react";
import { WishlistContext } from "./WishlistContext";
import "./assets/Style.css"

const UI = () => {
  const context = useContext(WishlistContext);
  if (!context) return null;

  const { state, dispatch } = context;

  return (
    <div className="container">
      <h1 className="title">Wishlist App</h1>

      <div className="navbar">
        Wishlist Count: {state.wishlist.length}
      </div>

      <div className="buttons">
        <button onClick={() => dispatch({ type: "ADD_TO_WISHLIST", payload: "Mobile" })}>
          Add Mobile
        </button>

        <button onClick={() => dispatch({ type: "ADD_TO_WISHLIST", payload: "Laptop" })}>
          Add Laptop
        </button>

        <button className="clear" onClick={() => dispatch({ type: "CLEAR_WISHLIST" })}>
          Clear
        </button>
      </div>

      <ul className="list">
        {state.wishlist.map((item, index) => (
          <li key={index} className="list-item">
            {item}
            <button
              className="remove"
              onClick={() =>
                dispatch({ type: "REMOVE_FROM_WISHLIST", payload: item })
              }
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UI;