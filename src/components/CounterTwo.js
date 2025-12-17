import React, { useState } from "react";
import useCounter from "../hooks/useCounter";

const CounterTwo = () => {
  const [count, incrementCount, decrementCount, resetCount] = useCounter(
    10,
    10
  );
  return (
    <div>
      <h2>Count={count}</h2>
      <button onClick={incrementCount}>Increment</button>
      <button onClick={decrementCount}>Decrement</button>
      <button onClick={resetCount}>Reset</button>
    </div>
  );
};

export default CounterTwo;
