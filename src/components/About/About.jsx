import React from "react";
import "./About.css";
import { TbBrandHtml5 } from "react-icons/tb";
import { RiTailwindCssFill } from "react-icons/ri";
import { TbBrandJavascript } from "react-icons/tb";
import { FaReact } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { MdOutlineSettingsApplications } from "react-icons/md";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger)
function About() {
  useGSAP(()=>{
    let tl=gsap.timeline()
    tl.from(".personalinfo h1",{
      x:-100,
      opacity:0,
      duration:1,
      scrollTrigger:{
        trigger:".personalinfo h1",
        scroller:"body",
        scrub:2,
        start:"top 90%",
        end:"top 80%",
      }
    })
     tl.from(".personalinfo p",{
      x:-100,
      opacity:0,
      duration:1,
      scrollTrigger:{
        trigger:".personalinfo p",
        scroller:"body",
        scrub:2,
        start:"top 80%",
        end:"top 70%",
      }
    })
    tl.from(".resume ",{
      x:-100,
      opacity:0,
      duration:1,
      scrollTrigger:{
        trigger:".resume",
        scroller:"body",
        scrub:2,
        start:"top 90%",
        end:"top 80%",
      }
    }),
    
    tl.from(".line",{
      opacity:0,
      duration:0.3,
      scale:0.2,
       scrollTrigger:{
        trigger:".line",
        scroller:"body",
        scrub:1,
        start:"top 70%",
        end:"top 75%",
      }
      
    })
    tl.from(".rightabout h1",{
      x:10,
      opacity:0,
      duration:1.5,
      stagger:0.5,
       scrollTrigger:{
        trigger:".rightabout",
        scroller:"body",
        scrub:2,
        start:"top 30%",
        end:"top 20%",
      }
    })
     tl.from(".technologies",{
      opacity:0,
      duration:1,
      stagger:0.5,
       scrollTrigger:{
        trigger:".technologies",
        scroller:"body",
        scrub:2,
        start:"top 45%",
        end:"top 50%",
      }
      
    })
    tl.from(".diff-tech .icon",{
      scale:0,
      opacity:0,
      duration:1,
      stagger:0.3,
       scrollTrigger:{
        trigger:".diff-tech .icon",
        scroller:"body",
        scrub:2,
        start:"top 58%",
        end:"top 60%",
      }
      
    })
    tl.from(".diff-tech h2",{
       scale:0,
      opacity:0,
      duration:1,
      stagger:0.3,
       scrollTrigger:{
        trigger:".diff-tech h2",
        scroller:"body",
        scrub:2,
        start:"top 56%",
        end:"top 60%",
      }
      
    })
    tl.from(".diff-tech p",{
      scale:0,
      opacity:0,
      duration:1,
      stagger:0.3,
       scrollTrigger:{
        trigger:".diff-tech p",
        scroller:"body",
        scrub:2,
        start:"top 54%",
        end:"top 55%",
      }
      
    })
    

  })
  return (
    <div id="about">
      <div className="leftabout">
        <div className="personalinfo">
          <h1>About Me</h1>
          <p>
            I'm a passionate Web Developer dedicated to creating beautiful,
            responsive, and user-friendly websites. I love transforming creative
            ideas into interactive digital experiences using modern web
            technologies. I'm always eager to learn, grow, and build something
            amazing through code.
          </p>
          <a href="public/EBAD.pdf" download><button className="resume">Download Resume</button></a>
        </div>
      </div>
      <div className="line"></div>

      <div className="rightabout">
        <h1>Skills</h1>
        <div className="technologies">
          <div className="diff-tech">
            <TbBrandHtml5 className="icon" />
            <h2>HTML</h2>
            <p>
              Creating clean, well-structured page layouts with semantic markup
              for better accessibility and SEO
            </p>
          </div>
          <div className="diff-tech">
            <RiTailwindCssFill className="icon" />
            <h2>Tailwind CSS</h2>
            <p>
              Creating responsive, modern, and clean layouts quickly using
              utility-first styling
            </p>
          </div>
          <div className="diff-tech">
            <TbBrandJavascript className="icon" />
            <h2>JavaScript</h2>
            <p>
              Writing efficient, modern, and optimized code for both frontend
              and backend logic.
            </p>
          </div>
          <div className="diff-tech">
            <FaReact className="icon" />
            <h2>React.js</h2>
            <p>
              Developing scalable backend logic and high-performance server-side
              applications.
            </p>
          </div>
          <div className="diff-tech">
            <SiMongodb className="icon" />
            <h2>MongoDB</h2>
            <p>
              Managing NoSQL databases with flexible schemas for
              high-performance data storage.
            </p>
          </div>
          <div className="diff-tech">
            <MdOutlineSettingsApplications className="icon" />
            <h2>GSAP</h2>
            <p>
              Built with GSAP to deliver silky-smooth, high-performance
              JavaScript animations across the interface.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
