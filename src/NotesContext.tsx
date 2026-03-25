import React, { createContext, useReducer, ReactNode, Dispatch } from "react";

type Note = {
  id: number;
  text: string;
};

type State = {
  notes: Note[];
  activeNoteId: number | null;
};

type Action =
  | { type: "ADD_NOTE"; payload: string }
  | { type: "DELETE_NOTE"; payload: number }
  | { type: "SET_ACTIVE_NOTE"; payload: number }
  | { type: "EDIT_NOTE"; payload: { id: number; text: string } };

const initialState: State = {
  notes: [],
  activeNoteId: null,
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_NOTE":
      const newNote = {
        id: Date.now(),
        text: action.payload,
      };
      return {
        ...state,
        notes: [...state.notes, newNote],
      };

    case "DELETE_NOTE":
      return {
        ...state,
        notes: state.notes.filter((note) => note.id !== action.payload),
        activeNoteId:
          state.activeNoteId === action.payload ? null : state.activeNoteId,
      };

    case "SET_ACTIVE_NOTE":
      return {
        ...state,
        activeNoteId: action.payload,
      };

    case "EDIT_NOTE":
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === action.payload.id
            ? { ...note, text: action.payload.text }
            : note
        ),
      };

    default:
      return state;
  }
};

type NotesContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const NotesContext = createContext<NotesContextType | undefined>(undefined);

export const NotesProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <NotesContext.Provider value={{ state, dispatch }}>
      {children}
    </NotesContext.Provider>
  );
};