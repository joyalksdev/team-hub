import React from 'react'
import { Link, NavLink } from 'react-router-dom'
const Navbar = () => {

  
  const navLinkClass = ({ isActive }) =>
    isActive
      ? 'text-pink-600 border-b-2 border-pink-600  transition-all'
      : 'hover:text-pink-600 transition-all'
    {navLinkClass}
  return (
   <nav className='flex flex-col sm:flex-row px-6 sm:px-15 py-4 justify-between items-center text-white border-b border-stone-500'>
    <div className="logo font-semibold plus-js text-2xl sm:text-3xl"><Link to='/'>Team Hub</Link></div>
    <ul className='flex flex-row sm:flex-row Inter font-medium gap-4 sm:gap-10 text-md mt-4 sm:mt-0'>

        <NavLink className={navLinkClass}  to='/'>Home</NavLink>
        <NavLink className={navLinkClass} to='/about'>About</NavLink>
        <NavLink className={navLinkClass} to='/users'>Users</NavLink>
        <NavLink className={navLinkClass} to='/help'>Help</NavLink>
    
    </ul>
   </nav>
  )
}

export default Navbar