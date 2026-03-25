import React, { useContext } from "react";
import { FilterContext } from "./FliterContext";
import "./assets/Style.css";

const FilterUI = () => {
  const context = useContext(FilterContext);
  if (!context) return null;

  const { state, dispatch } = context;

  return (
    <div className="container">
      <h1>Filter Toggle</h1>

      <button onClick={() => dispatch({ type: "TOGGLE_FILTERS" })}>
        {state.showFilters ? "Hide Filters" : "Show Filters"}
      </button>

      {state.showFilters && (
        <div className="filters">
          <select
            onChange={(e) =>
              dispatch({
                type: "SET_FILTER",
                payload: { key: "category", value: e.target.value },
              })
            }
          >
            <option value="">Category</option>
            <option value="electronics">Electronics</option>
            <option value="clothes">Clothes</option>
          </select>

          <select
            onChange={(e) =>
              dispatch({
                type: "SET_FILTER",
                payload: { key: "price", value: e.target.value },
              })
            }
          >
            <option value="">Price</option>
            <option value="low">Low</option>
            <option value="high">High</option>
          </select>

          <button onClick={() => dispatch({ type: "RESET_FILTERS" })}>
            Reset
          </button>
        </div>
      )}

      <div className="result">
        <h3>Selected Filters:</h3>
        <p>Category: {state.filters.category || "None"}</p>
        <p>Price: {state.filters.price || "None"}</p>
      </div>
    </div>
  );
};

export default FilterUI;