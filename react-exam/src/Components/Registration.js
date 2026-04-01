import React from "react";
import '../CSS/Registration.css'
import Footer from './Footer.js'


const Form = () => {
    return (
        <div class="container">
        <h2>Registration Page</h2>
        <form action="#">
                <label for="fname"><b>First Name</b></label>
                <input type="text" id="fname" name="fname" placeholder="Enter First name" required></input>
            
                <label for="lname"><b>Last Name</b></label>
                <input type="text" id="lname" name="lname"  placeholder="Enter Last name"required></input>
            
                <label for="email"><b>Email</b></label>
                <input type="email" id="email" name="email"  placeholder="email address" required></input>
            
                <label for="fname"><b>Phone number</b></label>
                <input type="text" id="fname" name="fname" placeholder="Enter phone number" required></input>
            
                <label for="pwd"><b>Password</b></label>
                <input type="password" id="pwd" name="pwd" placeholder="Enter password" required></input>
           
                <label for="cpwd"><b>Confirm Password</b></label>
                <input type="password" id="cpwd" name="cpwd"   placeholder="Confirm password"required></input>
            <button class="btn1" type="button">Register</button>
        </form>
    </div>
    );
}

function Register() {
    return (
        <div>
        <Form/>
        <Footer/>
        </div>
    )
}

export default Register;