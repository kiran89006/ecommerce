import React, { useEffect, useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUid] = React.useState("");
  const [password, setPass] = React.useState("");

  // console.log(this.password.value);

  const fnUid = (e) => {
    setUid(e.target.value);
  };

  const fnPass = (e) => {
    setPass(e.target.value);
  };

  const loginValidation = () => {
    fetch("http://json-placeholder.mock.beeceptor.com/login", {
      method: "post",
      body: JSON.stringify({
        username: username,
        password: password,
      }),
    })
      .then((res) => {
        return res.json();
      })
      .then((response) => {
        if (response.success) {
          navigate("/Products");
          // alert("executed");
        }
      })
      .catch((err) => {
        console.log("err", err.message);
      });
  };

  return (
    <div>
      <div>
        <h1>Welcome Myntra</h1>
      </div>

      <div style={{ alignItems: "left" }}>
        <span style={{ textAlign: "left" }}>User Name</span>
        <p>
          <input
            placeholder="Enter User Name..."
            style={{ width: 300, height: 30 }}
            onChange={fnUid}
          ></input>
        </p>
      </div>

      <div>
        <span>Password</span>
        <p>
          <input
            type="password"
            placeholder="Enter User Name..."
            style={{ width: 300, height: 30 }}
            onChange={fnPass}
          ></input>
        </p>
      </div>
      <br></br>
      <div>
        <p>
          <button
            style={{
              width: 310,
              height: 35,
              background: "#4b3cca",
              border: "#4b3cca",
              color: "white",
            }}
            onClick={loginValidation}
          >
            <b>Login</b>
          </button>
        </p>
        <p>
          Dont have an account? <a href="{}">Signup</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
