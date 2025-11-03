//Login.jsx

import React, { useState } from "react";

function Login() {
   const [userName, setUserName] = useState("");
   const [password, setPassword] = useState("");

   const [loading, setLoding] = useState(false);

   const [user, setUser] = useState();

   const handleLogin = async (e) => {
      try {
         e.preventDefault();
         setUser(userName);
      } catch (error) { }
   };
   return (
      <div>
         <form data-testid='login-form' onSubmit={handleLogin}>
            <label style={{ margin: "20px" }}>UserName</label>
            <input
               type="text"
               placeholder="UserName"
               value={userName}
               onChange={(e) => setUserName(e.target.value)}
            />
            <label style={{ margin: "20px" }}>Password</label>
            <input
               type="password"
               placeholder="Password"
               value={password}
               onChange={(e) => setPassword(e.target.value)}
            />

            <button
               style={{
                  margin: "20px",
               }}
               disabled={!userName || !password}

               type="submit"
            >
               Login
            </button>

            <h1>{user}</h1>
         </form>
      </div>
   );
}

export default Login;

//Login.test.js

import Login from "./Login"
import { render, screen, fireEvent } from "@testing-library/react"

// if the userName input is getting rendered

test("userName input is getting rendered", () => {
   render(<Login />);
   const userNameElement = screen.getByPlaceholderText(/UserName/i);  // =>/UserName/i used for case insetive 
   expect(userNameElement).toBeInTheDocument();
})

// if the password input is getting renderd
test("password input is getting renderd", () => {
   render(<Login />);
   const passwordElement = screen.getByPlaceholderText(/password/i);
   expect(passwordElement).toBeInTheDocument();
})

// if the the button is getting rendered
test("login button is getting rendered", () => {
   render(<Login />);
   const btnElement = screen.getByRole("button");
   expect(btnElement).toBeInTheDocument();
})

//Button is disabled when there is no userName or password data
test("Button is disabled when there is no userName or password data", () => {
   render(<Login />);
   const btnElement = screen.getByRole("button");
   expect(btnElement).toBeDisabled()
})

// write tests for values -> input change

//userName's state input updates on Change  that's why fireEvent use to test
test("userName input updates on Change", () => {
   render(<Login />);
   const userNameElement = screen.getByPlaceholderText(/UserName/i)
   fireEvent.change(userNameElement, { target: { value: "Jivnath" } })
   expect(userNameElement.value).toBe("Jivnath")
})

//password input updates on Change
test("password input updates on Change", () => {
   render(<Login />)
   const passwordElement = screen.getByPlaceholderText(/password/i)
   fireEvent.change(passwordElement, { target: { value: "12345" } })
   expect(passwordElement.value).toBe("12345")
})

//login button enables when both inputs have values
test("login button enables when both inputs have values", () => {
   render(<Login />)
   const usernameInput = screen.getByPlaceholderText(/username/i);
   const passwordInput = screen.getByPlaceholderText(/password/i);
   const button = screen.getByRole("button", { name: /login/i });

   fireEvent.change(usernameInput, { target: { value: "testuser" } });
   fireEvent.change(passwordInput, { target: { value: "password" } });

   expect(button).not.toBeDisabled();
})