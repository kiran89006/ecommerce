import React, { useState, useEffect } from "react";
function Demo() {
  const [count, setCount] = useState(0);

  // Mount
  useEffect(() => {
    console.log("Component mounted");

    return () => {
      // Unmount
      console.log("Component unmounted");
    };
  }, []);

  // Update (runs when count changes)
  useEffect(() => {
    console.log("Count updated: ", count);
  }, [count]);

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <div onClickCapture={() => console.log("Parent Capture")}>
        <button onClick={() => console.log("Child")}>Click</button>
      </div>
    </>
  );
}
export default Demo;
