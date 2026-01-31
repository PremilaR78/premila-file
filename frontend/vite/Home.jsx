import { useState } from "react";
import MessageCard from "../components/MessageCard";
import Input from "../components/Input";
import Button from "../components/Button";

function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, input]);
    setInput("");
  };

  return (
    <div className="home-page">
      <h1>My Simple App</h1>
      <div className="chat-box">
        {messages.map((msg, idx) => (
          <MessageCard key={idx} message={msg} />
        ))}
      </div>
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message..."
      />
      <Button onClick={handleSend}>Send</Button>
    </div>
  );
}

export default Home;
