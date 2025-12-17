import React, { useState } from "react";

const UserForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLasttName] = useState("");
  const submitHandler = () => {
    alert(`hello ${firstName} ${lastName}`);
  };
  return (
    <div>
      <form onSubmit={submitHandler}>
        <div>
          <label>FirstName</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          ></input>
        </div>

        <div>
          <label>LasttName</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLasttName(e.target.value)}
          ></input>
        </div>
        <button>Submit</button>
      </form>
    </div>
  );
};

export default UserForm;
