import React from 'react'
import "./Projects.css"
import Cards from '../Card/Cards'
import tic from '../../assets/tic-tac-toe.jfif'
import rock from '../../assets/rock-paper-scissor.png'
import dish from '../../assets/images.jpg'
import ama from '../../assets/amazon.jpg'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger)
function Projects() {
  useGSAP(()=>{
    let tl=gsap.timeline()
    tl.from("#projects h1",{
      y:100,
      opacity:0,
      duration:2,
      scale:0,
      scrollTrigger:{
        trigger:"#projects h1",
        scroller:"body",
        scrub:2,
        start:"top 80%",
        end:"top 70%",
      }
    })
     tl.from(".slider",{
      y:100,
      opacity:0,
      duration:1,
      scrollTrigger:{
        trigger:".slider",
        scroller:"body",
        scrub:2,
        start:"top 77%",
        end:"top 66%",
      }
    })
  })
  return (
    <div id="projects">
      <h1>My recent projects</h1>
      <div className="slider">
        <Cards  title='tic tac toe' link="https://itshassan521-star.github.io/Tic-Tac-Teo/" imge={tic}/>
       <Cards title='Rock paper ' link='https://itshassan521-star.github.io/Rock-Paper/' imge={rock}/>
       <Cards  title='Dish Go' link='https://dishgo.vercel.app/' imge={dish}/>
       <Cards title='Amazon Clone' link='https://itshassan521-star.github.io/AmazonClone/' imge={ama}/>
       
      </div>
        
    </div>
  )
}

export default Projects