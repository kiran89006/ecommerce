import React, { memo } from "react";

const Button = (props) => {
  const { handleClick, children } = props;
  console.log("rendering button", children);
  return (
    <div>
      <button onClick={handleClick}>{children}</button>
    </div>
  );
};

export default memo(Button);
