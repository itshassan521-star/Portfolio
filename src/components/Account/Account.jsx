import React from 'react'
import './Account.css'

export default function Account({image,link,name}) {
  return (
        <div className="account">
        
            <img src={image}></img>
            <a
              href={link}
              target="_blank"
            >
              {name}
            </a>
          </div>
          
 )
}
