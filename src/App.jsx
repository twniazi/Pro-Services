import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Company from './components/Company'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useEffect } from 'react'
const  App=()=> {
  useEffect(()=>{
    AOS.init({
      duration:1000,
      easing:'ease-in-out',
      once:true,
      offset:100

    });

  },[])
  return (
    <div>
    <Navbar />
    <Hero />
    <About />
    <Company/>
    <Services/>
    <Contact/>
    <Footer/>
    </div>
  )
}

export default App