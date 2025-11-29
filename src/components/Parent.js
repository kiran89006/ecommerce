import React, { memo, useState, useCallback } from "react";
import Title from "./Title";
import Button from "./Button";
import Count from "./Count";

const Parent = () => {
  const [age, setAge] = useState(25);
  const [sal, setSal] = useState(50000);
  const incrementAge = useCallback(() => {
    setAge(age + 1);
  }, [age]);
  const incrementSal = useCallback(() => {
    setSal(sal + 1000);
  }, [sal]);
  return (
    <div>
      <Title />
      <Count text={"Age"} value={age} />
      <Button handleClick={incrementAge}>Increment Age</Button>
      <Count text={"Sal"} value={sal} />
      <Button handleClick={incrementSal}>Increment Salary</Button>
    </div>
  );
};

export default memo(Parent);
