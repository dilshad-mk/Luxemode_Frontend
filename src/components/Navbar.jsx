import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import Signup from './Pages/Signup'

function Navbar() {
// Signup page navigation 
const navigate=useNavigate();
const tosignuppage=()=>{
  navigate('/signup')
}

// login page navigation 
const tologinpage =()=>{
  navigate('/login')
}

  const [isOpen, setIsOpen] = useState(false)
  return (
    <nav className="flex justify-between items-center px-12 py-3 shadow-xl fixed top-0 left-0 w-full bg-[white] z-50">
      {/* Brand */}
      <div className="brand">
        <h5 className="font-medium text-2xl">LUXEMODE</h5>
      </div>

      {/* only visible below md screen width */}
      <div className="block md:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          <i className="bi bi-list text-3xl"></i>
        </button>
      </div>

      {/* Navigation item big screens*/}
      <div className="navigation hidden md:block">
        <ul className="flex gap-5">
          <li className="text-[15px] font-semibold text-[#6c6d6e] cursor-pointer hover:text-black ease-in duration-300"><NavLink to="/">Home</NavLink></li>
          <li className="text-[15px] font-semibold text-[#6c6d6e] cursor-pointer hover:text-black ease-in duration-300" onClick={tosignuppage}>Shop</li>
          <a href="#category">
          <li className="text-[15px] font-semibold text-[#6c6d6e] cursor-pointer hover:text-black ease-in duration-300">Categories</li>

          </a>
          <li className="text-[15px] font-semibold text-[#6c6d6e] cursor-pointer hover:text-black ease-in duration-300"><NavLink to='/about'>About</NavLink></li>
          <li className="text-[15px] font-semibold text-[#6c6d6e] cursor-pointer hover:text-black ease-in duration-300"><NavLink to='/contact'>Contact</NavLink></li>
        </ul>
      </div>

      {/* Right Section big screens */}
      <div className="hidden md:flex items-center gap-5">
        {/* Login and
         Sign Up */}
        <div className="flex gap-3">
          <button className="px-3 py-1 border rounded-md font-semibold text-[13px] cursor-pointer hover:bg-[#d5d5d5] hover:text-white duration-300 ease-in-out" onClick={tologinpage}>
            Login
          </button>
          <button className="px-3 py-1 bg-black text-white rounded-md font-semibold text-[13px] cursor-pointer hover:bg-[#d5d5d5] hover:text-white duration-300 ease-in-out" onClick={tosignuppage}>
            Sign Up
          </button>
        </div>

        {/* Cart  icon*/}
        <div className="relative">
          <i className="bi bi-cart text-2xl cursor-pointer mr-1" onClick={tosignuppage}></i>
          <div className="absolute -top-[-3px] right-0.5 w-4 h-4 bg-black rounded-full text-white text-[10px] flex items-center justify-center">
            0
          </div>
        </div>
      </div>

      {/*medium size screen and below  */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden">
          <ul className="flex flex-col gap-4 p-6">
            <li className="text-[15px] font-semibold text-[#6c6d6e] cursor-pointer hover:text-black"><NavLink to="/">Home</NavLink></li>
            <li className="text-[15px] font-semibold text-[#6c6d6e] cursor-pointer hover:text-black" onClick={tosignuppage}>Shop</li>
            <a href="#category">         <li className="text-[15px] font-semibold text-[#6c6d6e] cursor-pointer hover:text-black">Categories</li></a>
            <li className="text-[15px] font-semibold text-[#6c6d6e] cursor-pointer hover:text-black"><NavLink to='/about'>About</NavLink></li>
            <li className="text-[15px] font-semibold text-[#6c6d6e] cursor-pointer hover:text-black"><NavLink to='/contact'>Contact</NavLink></li>

            {/* sign up and login btn */}
            <div className="flex gap-3 mt-4">
              <button className="px-3 py-1 border rounded-md font-semibold text-[13px] cursor-pointer hover:bg-[#d5d5d5] hover:text-white" onClick={tologinpage}>Login</button>
              <button className="px-3 py-1 bg-black text-white rounded-md font-semibold text-[13px] cursor-pointer hover:bg-[#d5d5d5] hover:text-white" onClick={tosignuppage}>Sign Up</button>
            </div>

            {/* Cart icon */}
            <div className="relative mt-4">
              <i className="bi bi-cart text-2xl cursor-pointer"></i>
              <div className="absolute top-px left-2.5 w-4 h-4 bg-black rounded-full text-white text-[10px] flex items-center justify-center">
                0
              </div>
            </div>
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navbar