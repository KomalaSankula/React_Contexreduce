import React, { useContext, useState } from "react";
import { PaginationContext } from "./PaginationContext";
import "./assets/Style.css";

const PaginationUI = () => {
  const context = useContext(PaginationContext);
  if (!context) return null;

  const { state, dispatch } = context;
  const [pageInput, setPageInput] = useState("");

  return (
    <div className="container">
      <h1>Pagination</h1>

      <div className="info">
        Page: {state.page} | Per Page: {state.perPage}
      </div>

      <div className="buttons">
        <button onClick={() => dispatch({ type: "PREV_PAGE" })}>
          Prev
        </button>

        <button onClick={() => dispatch({ type: "NEXT_PAGE" })}>
          Next
        </button>
      </div>

      <div className="goto">
        <input
          type="number"
          placeholder="Go to page"
          value={pageInput}
          onChange={(e) => setPageInput(e.target.value)}
        />

        <button
          onClick={() => {
            const page = Number(pageInput);
            if (page > 0) {
              dispatch({ type: "GO_TO_PAGE", payload: page });
              setPageInput("");
            }
          }}
        >
          Go
        </button>
      </div>

      <div className="perpage">
        <button onClick={() => dispatch({ type: "SET_PER_PAGE", payload: 5 })}>
          5 / page
        </button>

        <button onClick={() => dispatch({ type: "SET_PER_PAGE", payload: 10 })}>
          10 / page
        </button>

        <button onClick={() => dispatch({ type: "SET_PER_PAGE", payload: 20 })}>
          20 / page
        </button>
      </div>
    </div>
  );
};

export default PaginationUI;