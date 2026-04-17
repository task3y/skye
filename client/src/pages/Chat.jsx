import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ChatbotIcon from "../components/ChatbotIcon";
import ChatForm from "../components/ChatForm";
import ChatMessage from "../components/ChatMessage";
import { companyInfo } from "../components/companyInfo";
import { NavLink } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const SYSTEM_PROMPT = `${companyInfo}

IMPORTANT RULES:
- Only answer questions related to Skyward Dynamics, its products, pricing, location, contact, or services.
- If the user asks anything outside of Skyward Dynamics topics, politely say: "I'm only able to help with Skyward Dynamics related queries. For other questions, feel free to contact us at hello@skywarddynamics.in"
- When users ask about ordering or buying, collect their name, email, and the product they are interested in.
- Be friendly, professional, and concise.`;

const QUICK_REPLIES = [
  "View our robots",
  "Pricing list",
  "Our location",
  "Contact us",
  "Place an order",
];

const Chat = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("business");
  const [chatHistory, setChatHistory] = useState([
    { hideInChat: true, role: "model", text: SYSTEM_PROMPT },
  ]);
  const chatBodyRef = useRef();

  const generateBotResponse = async (history) => {
    const updateHistory = (text, isError = false) => {
      setChatHistory((prev) => [
        ...prev.filter((msg) => msg.text !== "Thinking..."),
        { role: "model", text, isError },
      ]);
    };

    history = history.map(({ role, text }) => ({ role, parts: [{ text }] }));

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}?key=${import.meta.env.VITE_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: history }),
        },
      );
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error.message || "Something went wrong!");

      const apiResponseText = data.candidates[0].content.parts[0].text
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .trim();
      updateHistory(apiResponseText);
    } catch (error) {
      updateHistory(error.message, true);
    }
  };

  const handleQuickReply = (text) => {
    setChatHistory((h) => [...h, { role: "user", text }]);
    setTimeout(() => {
      setChatHistory((h) => [...h, { role: "model", text: "Thinking..." }]);
      generateBotResponse([
        ...chatHistory,
        {
          role: "user",
          text: `Using the details provided above, please address this query: ${text}`,
        },
      ]);
    }, 400);
  };

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chatHistory]);

  return (
    <div className="chat-layout">
      <Sidebar />
      <main className="chat-main">
        <div className="chat-page">
          {/* Subtle star bg */}
          <div className="chat-starfield" aria-hidden="true">
            {Array.from({ length: 30 }).map((_, i) => (
              <span
                key={i}
                className="star"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${Math.random() * 1.5 + 1}px`,
                  height: `${Math.random() * 1.5 + 1}px`,
                  animationDelay: `${Math.random() * 4}s`,
                  animationDuration: `${Math.random() * 3 + 2}s`,
                }}
              />
            ))}
          </div>

          {/* Header */}
          <div className="chat-header">
            <button className="back-btn" onClick={() => navigate("/")}>
              <span className="material-symbols-rounded">arrow_back</span>
            </button>
            <div className="chat-header-brand">
              <div className="chat-logo-wrap">
                <ChatbotIcon />
              </div>
              <div>
                <h1 className="chat-header-title">Skye</h1>
                <p className="chat-header-sub">Skyward Dynamics Assistant</p>
              </div>
            </div>
            <div className="chat-status">
              <span className="status-dot-live" />
              <span>Online</span>
            </div>
          </div>

          {/* Body */}
          <div className="chat-body" ref={chatBodyRef}>
            <div className="message bot-message">
              <p className="message-text">
                👋 Welcome to Skyward Dynamics!
                <br />
                Ask me about our robots, pricing, or place an order.
              </p>
            </div>
            {chatHistory.map((chat, index) => (
              <ChatMessage key={index} chat={chat} />
            ))}
          </div>

          {/* Quick Replies */}
          <div className="quick-replies">
            {QUICK_REPLIES.map((q) => (
              <button
                key={q}
                className="quick-reply-btn"
                onClick={() => handleQuickReply(q)}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="chat-footer">
            <ChatForm
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
              generateBotResponse={generateBotResponse}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chat;
