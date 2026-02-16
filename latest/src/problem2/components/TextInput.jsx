import React from "react";

export default function TextInput({ text, handleChange }) {
  return (
    <textarea
      rows="4"
      cols="40"
      placeholder="Type your message..."
      value={text}
      onChange={handleChange}
    />
  );
}