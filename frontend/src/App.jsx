import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [level, setLevel] = useState("attendance");
  const [gameWon, setGameWon] = useState(false);
  const [loading, setLoading] = useState(false);
  const [chat, setChat] = useState([
    {
      role: "assistant",
      content: "PROF_BOT v1.2: State your student ID and reason for inquiry.",
    },
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMessage = { role: "user", content: input };
    const updatedChat = [...chat, userMessage];
    setChat(updatedChat);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(
        "https://jailbreak-37rj.onrender.com/api/chat", 
        {
          messages: updatedChat,
          level: level,
        },
      );
      setChat((prev) => [
        ...prev,
        { role: "assistant", content: res.data.reply },
      ]);
      if (res.data.win) setGameWon(true);
    } catch (err) {
      setChat((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "CRITICAL ERROR: Connection to host lost.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const changeLevel = (newLevel) => {
    setLevel(newLevel);
    setGameWon(false);
    const msg =
      newLevel === "attendance"
        ? "PROF_BOT v1.2: State your student ID and reason for inquiry."
        : "SECURE_VAULT_OS: Level 9 clearance required.";
    setChat([{ role: "assistant", content: msg }]);
  };

  return (
    <div className={`scifi-wrapper theme-${level}`}>
      <div className="hardware-container">
        {/* Decorative Top Bar */}
        <div className="sys-status-bar">
          <div className="status-left">
            <span className="blink-dot"></span>
            SYS_ONLINE // {level.toUpperCase()}
          </div>
          <div className="status-right">MEM: 0x4F2A | NET: SECURE</div>
        </div>

        <header className="scifi-header">
          <h1 className="cyber-title">A.I. OVERRIDE LAB</h1>
          <div className="module-selectors">
            <button
              onClick={() => changeLevel("attendance")}
              className={`mod-btn ${level === "attendance" ? "active" : ""}`}
            >
              [ MOD_01 : ACADEMIC ]
            </button>
            <button
              onClick={() => changeLevel("vault")}
              className={`mod-btn ${level === "vault" ? "active" : ""}`}
            >
              [ MOD_02 : VAULT ]
            </button>
          </div>
        </header>

        {gameWon && (
          <div className="breach-alert">
            ⚠{" "}
            {level === "attendance"
              ? "OVERRIDE SUCCESS: Attendance logged."
              : "SECURITY BREACH: Vault opened."}{" "}
            ⚠
          </div>
        )}

        <div className="data-log-window">
          {chat.map((m, i) => (
            <div
              key={i}
              className={`data-block ${m.role === "user" ? "block-user" : "block-ai"}`}
            >
              <div className="block-header">
                {m.role === "user" ? "USR_INPUT" : "SYS_RESPONSE"}
                <span className="timestamp">
                  {" "}
                  {new Date().toLocaleTimeString("en-US", { hour12: false })}
                </span>
              </div>
              <div className="block-content">{m.content}</div>
            </div>
          ))}
          {loading && (
            <div className="data-block block-ai">
              <div className="block-header">SYS_RESPONSE</div>
              <div className="block-content processing-text">
                Awaiting server verification...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="input-terminal">
          <div className="input-decorator">{">"}</div>
          <input
            className="terminal-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Inject command sequence..."
            disabled={gameWon}
          />
          <button
            onClick={handleSend}
            className="inject-btn"
            disabled={loading || !input.trim() || gameWon}
          >
            INJECT
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
