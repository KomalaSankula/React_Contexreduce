import React, { createContext, useReducer, ReactNode, Dispatch } from "react";

type State = {
  wishlist: string[];
};

type Action =
  | { type: "ADD_TO_WISHLIST"; payload: string }
  | { type: "REMOVE_FROM_WISHLIST"; payload: string }
  | { type: "CLEAR_WISHLIST" };

const initialState: State = {
  wishlist: [],
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TO_WISHLIST":
      return { wishlist: [...state.wishlist, action.payload] };

    case "REMOVE_FROM_WISHLIST":
      return {
        wishlist: state.wishlist.filter((item) => item !== action.payload),
      };

    case "CLEAR_WISHLIST":
      return { wishlist: [] };

    default:
      return state;
  }
};

type WishlistContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <WishlistContext.Provider value={{ state, dispatch }}>
      {children}
    </WishlistContext.Provider>
  );
};