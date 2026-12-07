import React from 'react'
import './Cards.css'
function Cards({title,link,imge}) {
  return (
    
    <div className='card'>
      <h2>{title}</h2>
      <span>click to view project</span>
      <a href={link} target='_blank' >
        <div className="hovercard">
          <img src={imge} alt="" />
        </div>
        </a>
        <span></span>
    </div>
   
  )
}
export default Cards