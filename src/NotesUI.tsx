import React, { useContext, useState } from "react";
import { NotesContext } from "./NotesContext";
import "./assets/Style.css";

const NotesUI = () => {
  const context = useContext(NotesContext);
  if (!context) return null;

  const { state, dispatch } = context;
  const [input, setInput] = useState("");

  const activeNote = state.notes.find(
    (note) => note.id === state.activeNoteId
  );

  return (
    <div className="container">
      <h1>Notes App</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={() => {
            if (input.trim() === "") return;
            dispatch({ type: "ADD_NOTE", payload: input });
            setInput("");
          }}
        >
          Add
        </button>
      </div>

      <ul className="list">
        {state.notes.map((note) => (
          <li
            key={note.id}
            className={
              note.id === state.activeNoteId
                ? "list-item active"
                : "list-item"
            }
            onClick={() =>
              dispatch({ type: "SET_ACTIVE_NOTE", payload: note.id })
            }
          >
            {note.text}

            <div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const newText = prompt("Edit note:", note.text);
                  if (newText)
                    dispatch({
                      type: "EDIT_NOTE",
                      payload: { id: note.id, text: newText },
                    });
                }}
              >
                Edit
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch({ type: "DELETE_NOTE", payload: note.id });
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {activeNote && (
        <div className="active-note">
          <h3>Active Note:</h3>
          <p>{activeNote.text}</p>
        </div>
      )}
    </div>
  );
};

export default NotesUI;