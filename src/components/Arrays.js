import React, { useEffect } from "react";

const Arrays = () => {
  const array = [1, 2, 3, 4, 5];
  useEffect(() => {
    sumByReduce(array);
  }, []);

  const sumByReduce = (array) => {
    const x = array.reduce((acc, item, ind, oa) => {
      return acc + item;
    }, 0);
    console.log("sum", x);
  };

  return <div></div>;
};

export default Arrays;
