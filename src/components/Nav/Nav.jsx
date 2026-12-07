import React, { useRef } from 'react'
import { Link } from 'react-scroll'
import './Nav.css'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
function Nav() {
  let menu=useRef()
  let mobile=useRef()
  useGSAP(()=>{
    let tl=gsap.timeline()
    tl.from("nav h1",{
      y:-100,
      duration:0.5,
      opacity:0,
    })
    tl.from("nav ul li",{
      y:-100,
      opacity:0,
      duration:0.5,
      stagger:0.5

    })
  })
  return (
    <nav>
        <h1>EBAD UL HASSAN</h1>
        <ul className='desktopmenu'>
        <Link to='home' activeClass='active'spy={true} smooth={true} duration={500}><li>Home</li></Link>
        <Link to='about' activeClass='active'spy={true} smooth={true} duration={500}><li>About</li></Link>
        <Link to='projects' activeClass='active'spy={true} smooth={true} duration={500}><li>Projects</li></Link>
        <Link to='contact' activeClass='active'spy={true} smooth={true} duration={500}><li>Contact</li></Link>
        </ul>
        <div className="humbridge" ref={menu} onClick={()=>{
          mobile.current.classList.toggle("activemobile")
          menu.current.classList.toggle("activeham")
        }}>
            <div className="hum"></div>
            <div className="hum"></div>
            <div className="hum"></div>
        </div>
        <ul className='mobilemenu'ref={mobile}>
        <Link to='home' activeClass='active'spy={true} smooth={true} duration={500}><li>Home</li></Link>
        <Link to='about' activeClass='active'spy={true} smooth={true} duration={500}><li>About</li></Link>
        <Link to='projects' activeClass='active'spy={true} smooth={true} duration={500}><li>Projects</li></Link>
        <Link to='contact' activeClass='active'spy={true} smooth={true} duration={500}><li>Contact</li></Link>
        </ul>

    </nav>
  )
}

export default Nav