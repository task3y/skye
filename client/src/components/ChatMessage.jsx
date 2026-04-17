import React from "react";

const ChatMessage = ({ chat }) => {
  const isThinking = chat.text === "Thinking...";

  return (
    !chat.hideInChat && (
      <div
        className={`message ${chat.role === "model" ? "bot" : "user"}-message ${chat.isError ? "error" : ""}`}
      >
        {chat.role === "model" && <span className="bot-label">🍒 Skye</span>}

        {isThinking ? (
          <div className="message-text thinking-bubble">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
          </div>
        ) : (
          <p className="message-text">{chat.text}</p>
        )}
      </div>
    )
  );
};

export default ChatMessage;
