import React, { use } from 'react'
import './Home.css'
import pic from '../../assets/ebadpic.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

function Home() {
  useGSAP(()=>{
    let tl=gsap.timeline()
    tl.from(".lefthome img",{
      x:-100,
      opacity:0,
      duration:1,
      delay:0.5
  
    })
    
    tl.from(".homedetails .line1, .line2 ,.line3",{
      x:100,
      duration:1,
      delay:0.5,
      opacity:0,
      stagger:0.5
    })
    tl.from(".homedetails button",{
      x:100,
      duration:1,
      opacity:0,
    })
    
  })
  const openWhatsApp = () => {
  const phonenum = "923256600662";
  const message = encodeURIComponent("Hi Ebad, I want to hire you!");

  window.open(
    `https://wa.me/${phonenum}?text=${message}`,
    "_blank"
  );
}
  return (
    <div id='home'>
      <div className="lefthome">
        <img src={pic} alt=''/>

      </div>
      <div className="righthome">
        <div className="homedetails">
          <div className="line1">Hi,I'M</div>
          <div className="line2">Ebad Ul Hassan</div>
          <div className="line3">Web Developer</div>
          <button onClick={openWhatsApp}>Hire me</button>
        </div>
        
      </div>
      
    </div>
  )
}

export default Home