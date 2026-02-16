import { useState, useEffect } from "react";

export default function useTemperature() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [lastChanged, setLastChanged] = useState(null);

  useEffect(() => {
    if (lastChanged === "celsius" && celsius !== "") {
      setFahrenheit(((celsius * 9) / 5 + 32).toFixed(2));
    }
    if (lastChanged === "fahrenheit" && fahrenheit !== "") {
      setCelsius((((fahrenheit - 32) * 5) / 9).toFixed(2));
    }
  }, [celsius, fahrenheit, lastChanged]);

  return {
    celsius,
    fahrenheit,
    setCelsius,
    setFahrenheit,
    setLastChanged
  };
}