import React, { useState } from "react";

const Parent = () => {
  return <User names="Kiran" />;
};
const User = ({ name = "guest" }) => {
  const [likes, setLikes] = useState(0);

  return (
    <>
      <h2>{name}</h2>
      <p>Likes: {likes}</p>
      <button onClick={() => setLikes(likes + 1)}>Like</button>
    </>
  );
};
const PropsState = () => {
  return (
    <div>
      <Parent />
    </div>
  );
};

export default PropsState;
