import React, { useState } from "react";

const Batching = () => {
  const [num, setNum] = useState(0);
  //   const handleClick = () => {
  //     setNum((num) => num + 1);
  //     setNum((num) => num + 1);
  //     setNum((num) => num + 1);
  //   };
  return (
    <div>
      <h1>number is:{num}</h1>
      <button
        onClick={() => {
          setNum((num) => num + 1);
          setNum((num) => num + 1);
          setNum((num) => num + 1);
        }}
      >
        Increment by 3
      </button>
    </div>
  );
};

export default Batching;
