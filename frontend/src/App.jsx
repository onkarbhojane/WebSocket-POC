import { io } from "socket.io-client";
import { useEffect, useState } from "react";
import "./App.css";

const socket = io("http://localhost:8085");

const App = () => {
  const [message, setMessage] = useState("");
  const [input, setInput] = useState("");

  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });
    socket.on("message", (data) => {
      setMessage(data);
      console.log("Message received:", data);
    });

    socket.on("subscribeToStock", (stock) => {
      console.log("Subscribed to stock:", stock);
    });
    // return () => {
    //   socket.off("message");
    //   socket.disconnect();
    // };
  }, []);

  const sendMessage = () => {
    // if (!input.trim()) return;
    socket.emit("message", input);
    setInput("");
  };

  return (
    <div className="container">
      <div className="card">

        <h1>⚡ Socket Chat</h1>
        <p className="subtitle">
          Real-time messaging with Socket.IO
        </p>

        <div className="inputBox">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button onClick={sendMessage}>
            Send
          </button>
        </div>

        <div className="messageBox">
          <p>{message || "Waiting for message..."}</p>
        </div>
        <div onClick={()=>{
          socket.emit("subscribeToStock", "TCS");
        }}>
          fetchMarketData
        </div>

      </div>
    </div>
  );
};

export default App;