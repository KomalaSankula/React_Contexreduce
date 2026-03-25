import React, { useContext } from "react";
import { FileContext } from "./FileContext";
import "./assets/Style.css";

const FileUI = () => {
  const context = useContext(FileContext);
  if (!context) return null;

  const { state, dispatch } = context;

  const handleUpload = () => {
    let value = 0;

    const interval = setInterval(() => {
      value += 10;
      dispatch({ type: "SET_PROGRESS", payload: value });

      if (value >= 100) clearInterval(interval);
    }, 300);
  };

  return (
    <div className="container">
      <h1>File Upload</h1>

      <input
        type="file"
        multiple
        onChange={(e) => {
          if (e.target.files) {
            dispatch({ type: "ADD_FILES", payload: e.target.files });
          }
        }}
      />

      <ul className="list">
        {state.files.map((file) => (
          <li key={file.id} className="list-item">
            {file.name}
            <button
              onClick={() =>
                dispatch({ type: "REMOVE_FILE", payload: file.id })
              }
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      {state.files.length > 0 && (
        <>
          <button onClick={handleUpload}>Upload</button>

          <button onClick={() => dispatch({ type: "CLEAR_FILES" })}>
            Clear All
          </button>

          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: `${state.progress}%` }}
            ></div>
          </div>

          <p>{state.progress}%</p>
        </>
      )}
    </div>
  );
};

export default FileUI;