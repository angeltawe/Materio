
import React from "react";
import link from '../link';
import './about-us.css';

const aboutus = () =>{

    const servivces =[
    {
        icon: 'fas  fa-store',
        title: 'A Large Store',
        description: 'Explore ore extensive catelog of high-quality construction materials,',
        buttonText: 'Acess Store',
        buttonClass: 'btn-primary'
    },

    {
        icon:'fas  fa-comments',
        title: 'Customer Assistance',
        description: 'Get real-time support and expert device from our dedicated team.',
        buttonText: 'Open Chat',
        buttonClass: 'btn-primary'
    },

    {
        icon: 'fas  fa-robot',
        title: 'Our AI Assistant',
        description: 'Utilize our AI to decribe your project and get tailored material recommendations.',
        buttonText: 'Describe Project',
        buttonClass: 'btn-primary'
    }

  ];



  return (

        <div className="aboutUs">

                    {/* hero section */}

                <section className="hero-section">

                    <div className="container">

                        <div className="hero-container">

                            <div className="hero-text">

                                <h1 className="hero-title">
                                    Materio: Your trusted partner for construction materials
                                </h1>

                                    <p className="her0-description">
                                        At Materio, we're more than just a supplier of construction materials. We're your trusted
                                        partner in bringing your building projects to life. With a commitment to quality, reliability,
                                        and customer satisfaction, we provide everything you need to build with confidence.
                                    </p>
                            </div>

                            <div className="hero-img">
                                 <img src=""  alt="construction worker"  className="worker-img"></img>
                            </div>
                        </div>
                    </div>
                </section>



                {/* services section */}

                <section className="service-section">
                    <div className="container">
                        <h2 className="services-title">What do you propose?</h2>
                        <div className="service-grid">
                            {servicesVersion.map((service, index) =>(

                                    <div key={index}  className="service-card">
                                        <div className="service-icon">
                                            <i className={service.icon}></i>
                                        </div>

                                    <h3 className="service-title">{service.title}</h3>
                                    <p className="service-description">{service.description}</p>    
                                    <button className={"service-btn  ${service.buttonClass}"}>{service.buttonText}</button>    
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

        </div>
  );



};

export default aboutus;