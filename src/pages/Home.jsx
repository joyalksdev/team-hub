import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='mt-10 py-12 sm:py-20 px-4 flex flex-col gap-4 text-white items-center text-center justify-center'>
      <div className='flex flex-col gap-3'>
        <h1 className='text-3xl sm:text-5xl lg:text-6xl max-w-xl poppins font-medium'>Welcome to <span className='text-pink-700 font-semibold'>TeamHub</span></h1>
        <p className='max-w-110 inter text-md font-medium'>TeamHub is a simple React application that helps you explore team members and view individual profiles. </p>
      </div>

      <p className='max-w-xl text-[#bcb9b9] inter text-sm sm:text-base font-medium'>This project demonstrates multi-page routing, navigation, and dynamic URL parameters using React Router.</p>
      
      <div className='flex flex-col sm:flex-row gap-3 justify-center mt-3'>
        <Link to='/users'>
          <button className='px-4 py-2 border rounded-xl bg-transparent border-stone-300 hover:bg-stone-800 transition-all'>View Team Members</button>
        </Link>

        <Link to='/about'>
          <button className='px-4 py-2 border flex items-center gap-2 rounded-xl bg-pink-700 border-stone-300 hover:bg-pink-600 transition-all'>Learn More About Us<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
            <path fillRule="evenodd" d="M16.72 7.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H3a.75.75 0 0 1 0-1.5h16.19l-2.47-2.47a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" /></svg>
          </button>
        </Link>

      </div>
      <div className="spacer"></div>
    </div>
  )
}

export default Home