import React from "react";
import '../CSS/Login.css';
import Footer from "./Footer";

const Form = () => {
    return (
        <div class="container">
            <h2>Login Page</h2>
            <label for="uname"><b>Username</b></label>
            <input type="text" placeholder="Enter Username" name="uname" required></input>

            <label for="psw"><b>Password</b></label>
            <input type="password" placeholder="Enter Password" name="psw" required></input>

            <button class="btn" type="button">Login</button>
            <button class="btn" type="button">Sign Up</button>
        </div>
    );
};


function Login() {
    return (
        <div>
        <Form/>
        <Footer/>
        </div>
    )
}

export default Login;
