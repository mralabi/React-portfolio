import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from "./Components/Header";
import About from './Components/About';
import Followsection from './Components/Followsection';
import About2 from './Components/About2';
import Services from './Components/Services';
import Selectedworks from './Components/Selectedworks';
import Clients from './Components/Clients';
import Calltoaction from './Components/Calltoaction';
import Testimonial from './Components/Testimonial';
import Blognews from './Components/Blognews';
import Contactcta from './Components/Contactcta';
import Footer from './Components/Footer';

function App() {
  return (
    <>
  <Header/>
  <About/>
  <Followsection/>
  <About2/>
  <Services/>
  <Selectedworks/>
  <Clients/>
  <Calltoaction/>
  <Testimonial/>
  <Blognews/>
  <Contactcta/>
  <Footer/>
    </>
  )
}

export default App
