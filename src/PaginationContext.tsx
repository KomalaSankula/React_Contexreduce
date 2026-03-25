import React, { createContext, useReducer, ReactNode, Dispatch } from "react";

type State = {
  page: number;
  perPage: number;
};

type Action =
  | { type: "NEXT_PAGE" }
  | { type: "PREV_PAGE" }
  | { type: "GO_TO_PAGE"; payload: number }
  | { type: "SET_PER_PAGE"; payload: number };

const initialState: State = {
  page: 1,
  perPage: 10,
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "NEXT_PAGE":
      return { ...state, page: state.page + 1 };

    case "PREV_PAGE":
      return { ...state, page: state.page > 1 ? state.page - 1 : 1 };

    case "GO_TO_PAGE":
      return { ...state, page: action.payload };

    case "SET_PER_PAGE":
      return { ...state, perPage: action.payload, page: 1 };

    default:
      return state;
  }
};

type PaginationContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const PaginationContext = createContext<PaginationContextType | undefined>(undefined);

export const PaginationProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <PaginationContext.Provider value={{ state, dispatch }}>
      {children}
    </PaginationContext.Provider>
  );
};