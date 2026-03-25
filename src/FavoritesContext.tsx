import React, { createContext, useReducer, ReactNode, Dispatch } from "react";

type State = {
  favorites: number[];
};

type Action =
  | { type: "LIKE"; payload: number }
  | { type: "UNLIKE"; payload: number };

const initialState: State = {
  favorites: [],
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "LIKE":
      if (state.favorites.includes(action.payload)) return state;
      return {
        favorites: [...state.favorites, action.payload],
      };

    case "UNLIKE":
      return {
        favorites: state.favorites.filter((id) => id !== action.payload),
      };

    default:
      return state;
  }
};

type FavoritesContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <FavoritesContext.Provider value={{ state, dispatch }}>
      {children}
    </FavoritesContext.Provider>
  );
};