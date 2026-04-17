import React from "react";
import Sidebar from "../components/Sidebar";
import ChatbotIcon from "../components/ChatbotIcon";

const Support = () => {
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
        </div>
      </main>
    </div>
  );
};

export default Support;
