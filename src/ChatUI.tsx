import React, { useContext, useState } from "react";
import { ChatContext } from "./ChatContext";
import "./assets/Style.css";

const users = ["Alice", "Bob", "Charlie"];

const ChatUI = () => {
  const context = useContext(ChatContext);
  if (!context) return null;

  const { state, dispatch } = context;
  const [text, setText] = useState("");

  const filteredMessages = state.messages.filter(
    (msg) => msg.user === state.selectedUser
  );

  return (
    <div className="container">
      <h1>Chat App</h1>

      <div className="users">
        {users.map((user) => (
          <button
            key={user}
            className={state.selectedUser === user ? "active" : ""}
            onClick={() =>
              dispatch({ type: "SELECT_USER", payload: user })
            }
          >
            {user}
          </button>
        ))}
      </div>

      <div className="chat-box">
        {state.selectedUser ? (
          <>
            <h3>Chat with {state.selectedUser}</h3>

            <div className="messages">
              {filteredMessages.map((msg) => (
                <p key={msg.id}>{msg.text}</p>
              ))}
            </div>

            <div className="input-box">
              <input
                type="text"
                placeholder="Type message..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />

              <button
                onClick={() => {
                  if (text.trim() === "" || !state.selectedUser) return;
                  dispatch({
                    type: "SEND_MESSAGE",
                    payload: { user: state.selectedUser, text },
                  });
                  setText("");
                }}
              >
                Send
              </button>
            </div>

            <button
              className="clear"
              onClick={() => dispatch({ type: "CLEAR_CHAT" })}
            >
              Clear Chat
            </button>
          </>
        ) : (
          <p>Select a user to start chat</p>
        )}
      </div>
    </div>
  );
};

export default ChatUI;