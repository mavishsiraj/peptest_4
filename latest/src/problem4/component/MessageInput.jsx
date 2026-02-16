import React from "react";

export default function MessageInput({
  inputRef,
  message,
  setMessage,
  onSubmit,
  onFocusClick
}) {
  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="Type message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={onSubmit}>Submit</button>
      <button onClick={onFocusClick}>Focus Input</button>
    </div>
  );
}