import React, { useContext } from "react";
import { AlertContext } from "./AlertContext";
import "./assets/Style.css";

const AlertUI = () => {
  const context = useContext(AlertContext);
  if (!context) return null;

  const { state, dispatch } = context;

  return (
    <div className="container">
      <h1>Global Alert System</h1>

      {state.show && (
        <div className={`alert ${state.type}`}>
          {state.message}
          <button onClick={() => dispatch({ type: "HIDE_ALERT" })}>
            X
          </button>
        </div>
      )}

      <div className="buttons">
        <button
          onClick={() =>
            dispatch({
              type: "SHOW_ALERT",
              payload: { message: "Success Message", type: "success" },
            })
          }
        >
          Success
        </button>

        <button
          onClick={() =>
            dispatch({
              type: "SHOW_ALERT",
              payload: { message: "Error Message", type: "error" },
            })
          }
        >
          Error
        </button>

        <button
          onClick={() =>
            dispatch({
              type: "SHOW_ALERT",
              payload: { message: "Warning Message", type: "warning" },
            })
          }
        >
          Warning
        </button>

        <button
          onClick={() =>
            dispatch({
              type: "SHOW_ALERT",
              payload: { message: "Info Message", type: "info" },
            })
          }
        >
          Info
        </button>
      </div>
    </div>
  );
};

export default AlertUI ;