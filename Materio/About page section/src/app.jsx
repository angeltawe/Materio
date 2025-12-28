

import './app.css';
import React from 'react';
import head from './components/header';
import aboutus from './components/about-us';

function app (){

    return (
        <div  className="app">
            <head />
            <aboutus />
        </div>
    );

}

export default app;


