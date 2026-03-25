import React, { useContext } from "react";
import { NavbarContext } from "./NavbarContext";
import "./assets/Style.css";

const NavbarUI = () => {
  const context = useContext(NavbarContext);
  if (!context) return null;

  const { state, dispatch } = context;

  return (
    <div>
      <nav className="navbar">
        <h2>My App</h2>

        <button
          className="menu-btn"
          onClick={() => dispatch({ type: "TOGGLE_MENU" })}
        >
          ☰
        </button>
      </nav>

      {state.isMenuOpen && (
        <div className="menu">
          <a
            href="#"
            onClick={() => dispatch({ type: "CLOSE_MENU" })}
          >
            Home
          </a>

          <a
            href="#"
            onClick={() => dispatch({ type: "CLOSE_MENU" })}
          >
            About
          </a>

          <a
            href="#"
            onClick={() => dispatch({ type: "CLOSE_MENU" })}
          >
            Contact
          </a>
        </div>
      )}
    </div>
  );
};

export default NavbarUI;