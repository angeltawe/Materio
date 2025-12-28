

import React from "react";
import './link.css';

const link =({href, children, className='', onclick}) =>{

    const handleClick= (e) => {
        
        if(onclick){
            e.preventDefault();
            onclick(e);
        }
    };

    return (

        <a href= {href} className={"custom-link  ${className}"}  onclick={handleClick} >{children}</a>

    );
};

export default link;