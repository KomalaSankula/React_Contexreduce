import React, { createContext, useReducer, ReactNode, Dispatch } from "react";

type State = {
  step: number;
};

type Action =
  | { type: "NEXT" }
  | { type: "PREV" }
  | { type: "GO_TO"; payload: number }
  | { type: "RESET" };

const initialState: State = {
  step: 1,
};

const MAX_STEP = 3;

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "NEXT":
      return { step: state.step < MAX_STEP ? state.step + 1 : state.step };

    case "PREV":
      return { step: state.step > 1 ? state.step - 1 : state.step };

    case "GO_TO":
      return { step: action.payload };

    case "RESET":
      return { step: 1 };

    default:
      return state;
  }
};

type StepperContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const StepperContext = createContext<StepperContextType | undefined>(undefined);

export const StepperProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <StepperContext.Provider value={{ state, dispatch }}>
      {children}
    </StepperContext.Provider>
  );
};