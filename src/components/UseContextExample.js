import React, { createContext, useContext } from "react";

const ctx = createContext();
const UseContextExample = () => {
  const { Provider } = ctx;
  return (
    <Provider value={{ name: "Kirankumar" }}>
      <A />
      <B />
    </Provider>
  );
};

const A = () => {
  const { name } = useContext(ctx);
  return (
    <div>
      <p>welcome, {name}</p>
    </div>
  );
};
const B = () => {
  const { name } = useContext(ctx);
  return (
    <div>
      <p>welcome, {name}</p>
    </div>
  );
};

export default UseContextExample;
