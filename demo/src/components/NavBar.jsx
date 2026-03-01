import React from 'react'
import cute from '../assets/cute.png'

const NavBar = () => {
  return (
    <div className = "h-16 w-full bg-pink-300 flex items-center justify-around">
      <div>
        <img src = {cute} alt = "cute" className='size-12'></img>
      </div>

      <div>
        <ul className = "flex items-center gap-4">
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Contact</li>
        </ul>
      </div>

      <div>
        <div className='size-10 bg-blue-300 rounded-4xl'></div>
      </div>

    </div>
  )
}

export default NavBar