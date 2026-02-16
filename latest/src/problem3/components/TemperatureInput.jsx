import React from "react";

export default function TemperatureInput({
  label,
  value,
  onChange
}) {
  return (
    <div>
      <label>
        {label}:{" "}
        <input
          type="number"
          value={value}
          onChange={onChange}
        />
      </label>
    </div>
  );
}