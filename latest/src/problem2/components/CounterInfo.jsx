import React from "react";

export default function CounterInfo({ total, remaining, warning }) {
  return (
    <div>
      <p>Total characters: {total}</p>
      <p>Remaining characters: {remaining}</p>

      {warning && (
        <p style={{ color: "red" }}>
          Warning: Only {remaining} characters left!
        </p>
      )}
    </div>
  );
}