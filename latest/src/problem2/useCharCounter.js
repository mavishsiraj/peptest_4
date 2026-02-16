import { useState, useEffect } from "react";

const LIMIT = 50;

export default function useCharCounter() {
  const [text, setText] = useState("");
  const [remaining, setRemaining] = useState(LIMIT);
  const [warning, setWarning] = useState(false);

  useEffect(() => {
    const length = text.length;
    setRemaining(LIMIT - length);

    if (LIMIT - length <= 10) {
      setWarning(true);
    } else {
      setWarning(false);
    }
  }, [text]);

  const handleChange = (e) => {
    if (e.target.value.length <= LIMIT) {
      setText(e.target.value);
    }
  };

  return { text, remaining, warning, handleChange };
}