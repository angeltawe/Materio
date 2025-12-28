

import React from "react";
import link from './link';
import './header.css';
import { Link } from "react-router-dom";

const head = () => {

    return (
        
    <header className="header">
           
        <div className="header-container">
                <div className="logo">
                    <span className="logo">MATERIO</span>
                </div>

            <nav className="navigation">

                <Link href="home" className="nav-link active">Home</Link>
                <Link href="Our porducts" className="nav-link">Our Products</Link>
                <Link href="about" className="nav-link">About</Link>
            
            </nav>

                    <div className="header-action">

                        <button className="search-btn">
                            <i className="fas  fa-search"></i>
                        </button>

                        <button className="profile-btn">
                            <i className="fas fa-user"></i>
                        </button>
                    
                    </div>
         </div>

      </header> 

    );
};

export default head;