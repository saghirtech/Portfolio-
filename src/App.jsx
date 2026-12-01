import React, { useState } from 'react'
import Navbar from './component/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Skill from './pages/Skill';
import Project from './pages/project';
import Experience from './pages/Experience';
import contact from './pages/Contact'

// import ParticaleBackground from './component/ParticaleBackground'
import CustomCursor from './component/CustomCursor';
import Testimonials from './pages/Testimonial';
import Contact from './pages/Contact';
import Footer from './pages/Footer';

// import IntroAnimation from './component/IntroAnimation';



const App = () => {


    return (
        <>

            <div className=' relative gradient'>
                <CustomCursor />
                {/* <ParticaleBackground /> */}
                <Navbar />
                <Home />
                <About />
                <Skill />
                <Project />
                <Experience />
                <Testimonials />
                <Contact />
                <Footer />




            </div>

        </>
    )
}

export default App