import React, { createContext, useReducer, ReactNode, Dispatch } from "react";

type AlertType = "success" | "error" | "warning" | "info";

type State = {
  show: boolean;
  message: string;
  type: AlertType;
};

type Action =
  | { type: "SHOW_ALERT"; payload: { message: string; type: AlertType } }
  | { type: "HIDE_ALERT" };

const initialState: State = {
  show: false,
  message: "",
  type: "success",
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SHOW_ALERT":
      return {
        show: true,
        message: action.payload.message,
        type: action.payload.type,
      };

    case "HIDE_ALERT":
      return {
        ...state,
        show: false,
        message: "",
      };

    default:
      return state;
  }
};

type AlertContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AlertContext.Provider value={{ state, dispatch }}>
      {children}
    </AlertContext.Provider>
  );
};