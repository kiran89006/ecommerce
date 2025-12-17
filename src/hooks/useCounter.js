import { useState } from "react";

function useCounter(initialCount = 0, value) {
  const [count, setCount] = useState(initialCount);
  const incrementCount = () => {
    setCount((prevcount) => prevcount + value);
  };
  const decrementCount = () => {
    setCount((prevcount) => prevcount - value);
  };
  const resetCount = () => {
    setCount(0);
  };
  return [count, incrementCount, decrementCount, resetCount];
}

export default useCounter;
