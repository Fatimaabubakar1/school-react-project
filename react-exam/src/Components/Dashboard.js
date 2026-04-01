import React from "react";
import '../CSS/Dashboard.css';
import Footer from "./Footer";

const Sidenav = () => {
    return (
        <div class="sidebar">
            <img class="profile-picture" src= {'https://cdn.pixabay.com/photo/2016/11/29/02/59/girl-1866959_1280.jpg'} alt="Profile"></img>
            <ul>
                <li>Dashboard</li>
                <li>Home </li>
                <li>Login</li>
                <li>Registeration</li>
            </ul>
        </div>

    );
};

const Content = () => {
    return (
        <div class="content">
        <h2>Welcome to the Dashboard</h2>

    </div>
    )
}


function Dashboard() {
    return (
        <div>
        <Sidenav/>
        <Content/>
        
        <Footer/>
        </div>
    )
}

export default Dashboard;
