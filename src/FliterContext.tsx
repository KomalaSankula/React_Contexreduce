import React, { createContext, useReducer, ReactNode, Dispatch } from "react";

type Filters = {
  category?: string;
  price?: string;
};

type State = {
  showFilters: boolean;
  filters: Filters;
};

type Action =
  | { type: "SHOW_FILTERS" }
  | { type: "HIDE_FILTERS" }
  | { type: "TOGGLE_FILTERS" }
  | { type: "SET_FILTER"; payload: { key: string; value: string } }
  | { type: "RESET_FILTERS" };

const initialState: State = {
  showFilters: false,
  filters: {},
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SHOW_FILTERS":
      return { ...state, showFilters: true };

    case "HIDE_FILTERS":
      return { ...state, showFilters: false };

    case "TOGGLE_FILTERS":
      return { ...state, showFilters: !state.showFilters };

    case "SET_FILTER":
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.key]: action.payload.value,
        },
      };

    case "RESET_FILTERS":
      return {
        showFilters: false,
        filters: {},
      };

    default:
      return state;
  }
};

type FilterContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <FilterContext.Provider value={{ state, dispatch }}>
      {children}
    </FilterContext.Provider>
  );
};