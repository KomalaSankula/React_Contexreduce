import React, { useContext } from "react";
import { StepperContext } from "./StepperContext";
import "./assets/Style.css";

const StepperUI = () => {
  const context = useContext(StepperContext);
  if (!context) return null;

  const { state, dispatch } = context;

  const renderStep = () => {
    switch (state.step) {
      case 1:
        return <p>Step 1: Enter Name</p>;
      case 2:
        return <p>Step 2: Enter Email</p>;
      case 3:
        return <p>Step 3: Confirm Details</p>;
      default:
        return null;
    }
  };

  return (
    <div className="container">
      <h1>Stepper</h1>

      <div className="steps">
        <span className={state.step === 1 ? "active" : ""}>1</span>
        <span className={state.step === 2 ? "active" : ""}>2</span>
        <span className={state.step === 3 ? "active" : ""}>3</span>
      </div>

      <div className="content">{renderStep()}</div>

      <div className="buttons">
        <button onClick={() => dispatch({ type: "PREV" })}>
          Prev
        </button>

        <button onClick={() => dispatch({ type: "NEXT" })}>
          Next
        </button>

        <button onClick={() => dispatch({ type: "RESET" })}>
          Reset
        </button>
      </div>

      <div className="goto">
        <button onClick={() => dispatch({ type: "GO_TO", payload: 1 })}>
          Go 1
        </button>
        <button onClick={() => dispatch({ type: "GO_TO", payload: 2 })}>
          Go 2
        </button>
        <button onClick={() => dispatch({ type: "GO_TO", payload: 3 })}>
          Go 3
        </button>
      </div>
    </div>
  );
};

export default StepperUI;