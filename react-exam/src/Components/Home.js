import React from 'react';
import '../CSS/Home.css';
import Footer from './Footer';


const Welcome = () => {
    return (
        <div class="welcome-home">
        <h1>Welcome Home!</h1>
        <p>Enjoy your time off work!</p>
        <button>Click to start</button>
    </div>
    );
};



const Cards = () => {
    return (
        
        
            <div className="card">
              {/* <img src="placeholder.jpg" alt="Card Image" /> */}
              <div className="card-body">
                <h2>Title</h2>
                <p>Description of the card content goes here.</p>
                <button>Read More</button>
              </div>
            </div>
          );
        };
        
        
        



function Home() {
    return (
        <div>
        <Welcome/>
        
        <div className="app">
       <div className="card-container">
          <Cards />
          <Cards />
          <Cards />

        </div>
      </div>

        <Footer/>
        </div>
        )
    }

    export default Home;