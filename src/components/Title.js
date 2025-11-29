import React, { memo } from "react";

const Title = () => {
  console.log("rendering title");
  return (
    <div>
      <h2>This is title</h2>
    </div>
  );
};

export default memo(Title);
