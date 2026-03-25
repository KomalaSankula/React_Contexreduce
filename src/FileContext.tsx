import React, { createContext, useReducer, ReactNode, Dispatch } from "react";

type FileItem = {
  id: number;
  name: string;
};

type State = {
  files: FileItem[];
  progress: number;
};

type Action =
  | { type: "ADD_FILES"; payload: FileList }
  | { type: "REMOVE_FILE"; payload: number }
  | { type: "CLEAR_FILES" }
  | { type: "SET_PROGRESS"; payload: number };

const initialState: State = {
  files: [],
  progress: 0,
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_FILES":
      const newFiles = Array.from(action.payload).map((file) => ({
        id: Date.now() + Math.random(),
        name: file.name,
      }));
      return {
        ...state,
        files: [...state.files, ...newFiles],
      };

    case "REMOVE_FILE":
      return {
        ...state,
        files: state.files.filter((f) => f.id !== action.payload),
      };

    case "CLEAR_FILES":
      return {
        files: [],
        progress: 0,
      };

    case "SET_PROGRESS":
      return {
        ...state,
        progress: action.payload,
      };

    default:
      return state;
  }
};

type FileContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const FileContext = createContext<FileContextType | undefined>(undefined);

export const FileProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <FileContext.Provider value={{ state, dispatch }}>
      {children}
    </FileContext.Provider>
  );
};