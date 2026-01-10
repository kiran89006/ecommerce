import React, { useState } from "react";
import useCounter from "../hooks/useCounter";

const CounterOne = () => {
  const [count, incrementCount, decrementCount, resetCount] = useCounter(0, 1);
  return (
    <div>
      <h2>Count={count}</h2>
      <button onClick={incrementCount}>Increment</button>
      <button onClick={decrementCount}>Decrement</button>
      <button onClick={resetCount}>Reset</button>
    </div>
  );
};

export default CounterOne;
