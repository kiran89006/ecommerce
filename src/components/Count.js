import React, { memo } from "react";

const Count = ({ text, value }) => {
  console.log("rendering increment", text);
  return (
    <div>
      <p>
        {text}: {value}
      </p>
    </div>
  );
};

export default memo(Count);
