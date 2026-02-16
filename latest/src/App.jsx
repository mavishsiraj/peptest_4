import React, { useState, useRef, useEffect } from "react";
import MessageInput from "./components/MessageInput";
import MessageHistory from "./components/MessageHistory";

export default function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const inputRef = useRef(null);
  const focusCountRef = useRef(0);
  const previousMessagesRef = useRef([]);

  // Track focus count using useEffect
  useEffect(() => {
    const input = inputRef.current;

    const handleFocus = () => {
      focusCountRef.current += 1;
    };

    input.addEventListener("focus", handleFocus);

    return () => {
      input.removeEventListener("focus", handleFocus);
    };
  }, []);

  const handleSubmit = () => {
    if (message.trim() === "") return;

    setMessages([...messages, message]);
    previousMessagesRef.current.push(message);
    setMessage("");
  };

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <h1>Focus Tracker & Message History</h1>

      <MessageInput
        inputRef={inputRef}
        message={message}
        setMessage={setMessage}
        onSubmit={handleSubmit}
        onFocusClick={focusInput}
      />

      <p>Input focused: {focusCountRef.current} times</p>

      <MessageHistory messages={messages} />
    </div>
  );
}