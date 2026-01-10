// import React from "react";
// function Counter() {
//   let count = 0;

//   function increment() {
//     count++;
//     console.log(count);
//   }

//   return (
//     <div>
//       <button onClick={increment}>Click</button>;<p>{count}</p>;
//     </div>
//   );
// }
// export default Counter;
import React from "react";
import { useEffect, useLayoutEffect } from "react";

function Cpp() {
  useEffect(() => {
    console.log("useEffect");
  });

  useLayoutEffect(() => {
    console.log("useLayoutEffect");
  });

  console.log("render");

  return <div>Hello</div>;
}
export default Cpp;
