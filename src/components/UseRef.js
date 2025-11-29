import React, { useRef } from "react";
function ReactRefExample() {
  const inputRef = useRef();
  function handleClick() {
    console.log("user typed:", inputRef.current.value);
  }
  return (
    <div>
      <input type="text" ref={inputRef} placeholder="type something here" />
      <button onClick={handleClick}>Get Input</button>
    </div>
  );
}
export default ReactRefExample;
