import React from "react";
import "./Contact.css";
import insta from "../../assets/insta1.png";
import Account from "../Account/Account";
import whatsapp from "../../assets/whatsapp.png";
import gmail from "../../assets/gmail.png";
import github from "../../assets/github.png";
import location from "../../assets/location.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { useState } from "react";
export default function Contact() {
  useGSAP(() => {
    let tl = gsap.timeline();
    tl.from(".leftcontact h1", {
      x: -100,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: ".leftcontact h1",
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 70%",
      },
    });
    tl.from(".socialmedia ", {
      x: -100,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: ".socialmedia ",
        scroller: "body",
        scrub: 2,
        start: "top 75%",
        end: "top 65%",
      },
    });
    tl.from(".rightcontact", {
      x: 100,
      opacity: 0,
      duration: 0.3,
      scrollTrigger: {
        trigger: ".rightcontact",
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 50%",
      },
    });
    tl.from(".rightcontact input,textarea", {
      x: 100,
      opacity: 0,
      duration: 0.3,
      stagger: 0.3,
      scrollTrigger: {
        trigger: ".rightcontact input,textarea",
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 80%",
      },
    });
  });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneNumber = "923256600662";

    const text = `Hello!
      Name: ${formData.name}
      Email: ${formData.email}
      Message: ${formData.message}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

    window.open(whatsappURL, "_blank");
  };

  
  return (
    <div id="contact">
      <div className="leftcontact">
        <h1>Let's work together!</h1>
        <div className="socialmedia">
          <Account
            image={insta}
            name="@calligraphybyibad"
            link="https://www.instagram.com/calligraphybyibad/"
          />
          <Account image={whatsapp} name="WhatsApp" link="https://wa.me" />
          <Account
            image={github}
            name="GitHub"
            link="https://github.com/itshassan521-star"
          />
          <Account image={gmail} name="its.hassan521@gmail.com" />
          <Account image={location} name="Gujranwala,Punjab,Pakistan" />
        </div>
      </div>
      <div className="rightcontact">
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            id="textarea"
            placeholder="message me"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <input type="Submit" id="btn" value="submit" />
        </form>
      </div>
    </div>
  );
}
