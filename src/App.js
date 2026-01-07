import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse("");

    try {
      const res = await axios.post(
        "https://hr-bot-app-dee9h0fpgaauc3dc.southindia-01.azurewebsites.net/chat",
      // const res = await axios.post(
      //   "http://127.0.0.1:8000/chat",
        null,
        { params: { query } }
      );

      setResponse(res.data.answer);
    } catch (error) {
      setResponse("⚠️ Unable to process your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="chat-card">
        <header className="chat-header">
          <h2>HR Assistant</h2>
          <span className="subtitle">Company Policy & HR Support</span>
        </header>

        <div className="chat-body">
          {response ? (
            <div className="chat-response">
              <p>{response}</p>
            </div>
          ) : (
            <p className="placeholder">
              Ask anything about leaves, policies, notice period, documents...
            </p>
          )}
        </div>

        <form className="chat-input-area" onSubmit={handleSubmit}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type your HR question here..."
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Thinking..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
