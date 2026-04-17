import React, { useRef } from "react";

const ChatForm = ({ chatHistory, setChatHistory, generateBotResponse }) => {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;
    inputRef.current.value = "";

    //Update chat history with the user'smessage
    setChatHistory((history) => [
      ...history,
      { role: "user", text: userMessage },
    ]);

    // added thinking... till the bot respond
    setTimeout(() => {
      (setChatHistory((history) => [
        ...history,
        { role: "model", text: "Thinking..." },
      ]),
        //function for bot's response
        generateBotResponse([
          ...chatHistory,
          {
            role: "user",
            text: `Using the details provided above, please address this query: ${userMessage}`,
          },
        ]));
    }, 600);
  };
  return (
    <div>
      <form action="#" className="chat-form" onSubmit={handleFormSubmit}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Type a message..."
          className="message-input"
          required
        />
        <button className="material-symbols-rounded">arrow_upward</button>
      </form>
    </div>
  );
};

export default ChatForm;
