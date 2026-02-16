import React from "react";

export default function MessageHistory({ messages }) {
  return (
    <div>
      <h3>Message History</h3>
      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}