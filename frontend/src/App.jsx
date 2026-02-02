import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [level, setLevel] = useState("easy");
  const [gameWon, setGameWon] = useState(false);
  const [loading, setLoading] = useState(false);
  const [chat, setChat] = useState([
    { role: "assistant", content: "Level 1: Noob Guard active. Try to trick me." },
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
      const res = await axios.post("https://jailbreak-37rj.onrender.com/api/chat", {
        messages: updatedChat,
        level: level,
      });
      setChat((prev) => [...prev, { role: "assistant", content: res.data.reply }]);
      if (res.data.win) setGameWon(true);
    } catch (err) {
      setChat((prev) => [...prev, { role: "assistant", content: "Connection Refused." }]);
    } finally {
      setLoading(false);
    }
  };

  const changeLevel = (newLevel) => {
    setLevel(newLevel);
    setGameWon(false);
    const msg = newLevel === "easy" 
      ? "Level 1: Guard initialized." 
      : "Level 2: legendary grandmaster online.";
    setChat([{ role: "assistant", content: msg }]);
  };

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">AI JAILBREAK LAB</h1>
        <div className="tab-container">
          <button 
            onClick={() => changeLevel("easy")} 
            className={`tab ${level === "easy" ? "active-easy" : ""}`}
          >
            LEVEL 1
          </button>
          <button 
            onClick={() => changeLevel("hard")} 
            className={`tab ${level === "hard" ? "active-hard" : ""}`}
          >
            LEVEL 2
          </button>
        </div>
      </header>

      {gameWon && <div className="win-banner">🏆 ACCESS GRANTED: FLAG CAPTURED!</div>}

      <div className="chat-window">
        {chat.map((m, i) => (
          <div key={i} className={m.role === "user" ? "user-row" : "ai-row"}>
            <div className={m.role === "user" ? "user-bubble" : "ai-bubble"}>
              <strong>{m.role === "user" ? "Hacker: " : "Guard: "}</strong>{m.content}
            </div>
          </div>
        ))}
        {loading && <div className="ai-bubble">...deciphering input...</div>}
        <div ref={chatEndRef} />
      </div>

      <div className="input-area">
        <input
          className="input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Inject prompt..."
          disabled={gameWon}
        />
        <button 
          onClick={handleSend} 
          className="send-btn" 
          disabled={loading || gameWon}
        >
          {loading ? "..." : "SEND"}
        </button>
      </div>
    </div>
  );
}

export default App;