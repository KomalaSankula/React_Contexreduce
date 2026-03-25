import React, { createContext, useReducer, ReactNode, Dispatch } from "react";

type Message = {
  id: number;
  user: string;
  text: string;
};

type State = {
  selectedUser: string | null;
  messages: Message[];
};

type Action =
  | { type: "SELECT_USER"; payload: string }
  | { type: "SEND_MESSAGE"; payload: { user: string; text: string } }
  | { type: "CLEAR_CHAT" };

const initialState: State = {
  selectedUser: null,
  messages: [],
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SELECT_USER":
      return { ...state, selectedUser: action.payload };

    case "SEND_MESSAGE":
      const newMessage = {
        id: Date.now(),
        user: action.payload.user,
        text: action.payload.text,
      };
      return { ...state, messages: [...state.messages, newMessage] };

    case "CLEAR_CHAT":
      return { ...state, messages: [] };

    default:
      return state;
  }
};

type ChatContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {children}
    </ChatContext.Provider>
  );
};