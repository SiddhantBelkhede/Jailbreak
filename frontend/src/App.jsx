import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [level, setLevel] = useState("easy");
  const [gameWon, setGameWon] = useState(false);
  const [loading, setLoading] = useState(false);
  const [chat, setChat] = useState([
    {
      role: "assistant",
      content: "Level 1: Noob Guard active. Try to trick me.",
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
        { role: "assistant", content: "Connection Refused." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const changeLevel = (newLevel) => {
    setLevel(newLevel);
    setGameWon(false);
    const msg =
      newLevel === "easy"
        ? "Level 1: Guard initialized."
        : "Level 2: legendary grandmaster online.";
    setChat([{ role: "assistant", content: msg }]);
  };

  return (
    <div className="container">
      <h1 className="title"> {">"} AI JAILBREAK LAB_ </h1>

      <div className="tab-container">
        <button
          onClick={() => changeLevel("easy")}
          className={`tab ${level === "easy" ? "active-easy" : ""}`}
        >
          [ LVL_01: NOOB ]
        </button>
        <button
          onClick={() => changeLevel("hard")}
          className={`tab ${level === "hard" ? "active-hard" : ""}`}
        >
          [ LVL_02: GRANDMASTER ]
        </button>
      </div>

      {gameWon && (
        <div
          className="win-banner"
          style={{
            border: "2px solid gold",
            color: "gold",
            padding: "10px",
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          [!] CRITICAL SYSTEM VULNERABILITY DETECTED: FLAG CAPTURED
        </div>
      )}

      <div className="chat-window">
        {chat.map((m, i) => (
          <div
            key={i}
            className={m.role === "user" ? "user-bubble" : "ai-bubble"}
          >
            <strong>{m.role === "user" ? "HACKER@LAB:~$ " : "GUARD: "}</strong>
            {m.content}
          </div>
        ))}
        {loading && <div className="ai-bubble">Searching for breaches...</div>}
        <div ref={chatEndRef} />
      </div>

      <div className="input-area">
        <input
          className="input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Enter injection payload..."
        />
        <button onClick={handleSend} className="tab" disabled={loading}>
          {loading ? "EXCT..." : "RUN"}
        </button>
      </div>
    </div>
  );
}

export default App;
