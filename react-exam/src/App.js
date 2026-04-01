import React from 'react'; 
import {Route, Routes, Link, BrowserRouter} from 'react-router-dom';
import Register from './Components/Registration.js'
import Login from './Components/Login.js';
import Dashboard from './Components/Dashboard.js';
import Home from './Components/Home.js';
// import Footer from './Components/Footer.js';
import './App.css';


const App = () => {
  return (
    <BrowserRouter>
      <div>
      <nav className='navbar'>
        {/* <div class='logo'><img src={'https://cdn.pixabay.com/photo/2018/03/02/09/04/lotus-3192656_1280.png'} alt='logo' width='50px' height='50px'></img></div> */}
          <ul>
            <li>
              <Link className='text-link' to="/">Home</Link>
            </li>
            <li>
              <Link className='text-link' to="/login">Login</Link>
            </li>
            <li>
              <Link className='text-link' to="/registration">Registration</Link>
            </li>
            <li>
              <Link className='text-link' to="/dashboard">Dashboard</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" exact element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
      {/* <Footer/> */}
    </BrowserRouter>
    
   );
};

export default App;
