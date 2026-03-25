import React, { createContext, useReducer, ReactNode, Dispatch } from "react";

type State = {
  isMenuOpen: boolean;
};

type Action =
  | { type: "OPEN_MENU" }
  | { type: "CLOSE_MENU" }
  | { type: "TOGGLE_MENU" };

const initialState: State = {
  isMenuOpen: false,
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "OPEN_MENU":
      return { isMenuOpen: true };

    case "CLOSE_MENU":
      return { isMenuOpen: false };

    case "TOGGLE_MENU":
      return { isMenuOpen: !state.isMenuOpen };

    default:
      return state;
  }
};

type NavbarContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const NavbarContext = createContext<NavbarContextType | undefined>(undefined);

export const NavbarProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <NavbarContext.Provider value={{ state, dispatch }}>
      {children}
    </NavbarContext.Provider>
  );
};