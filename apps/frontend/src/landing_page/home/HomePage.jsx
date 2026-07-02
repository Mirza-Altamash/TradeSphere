import React from 'react'
import Products from './Products';
import Stats from './Stats';
import Pricing from './Pricing';
import Education from './Education';
import Steps from '../Steps';
import Hero from './Hero';
import Navbar from '../Navbar';
import Footer from '../Footer';

function HomePage() {
    return ( 
        <>
       
        <Hero/>
        <Products/>
        <Stats/>
        <Pricing/>
        <Education/>
        <Steps/>
        
        </>
     );
}

export default HomePage;