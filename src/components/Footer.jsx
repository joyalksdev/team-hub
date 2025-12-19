import React from 'react'

const Footer = () => {
  return (
    <footer className="mt-auto flex flex-col sm:flex-row gap-4 sm:gap-0 text-white justify-between items-center py-5 border-t border-stone-500 px-6 sm:px-15 text-center sm:text-left">
        <p className='text-sm sm:text-base'><span className='text-pink-700'>© 2025 TeamHub.</span> Built with React Router.</p>
        <p className='flex gap-2 items-center justify-center text-sm sm:text-base'>Developed by<span className='text-pink-700 font-semibold'>Joyal</span>With
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5 text-pink-700">
            <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
        </svg> </p>
    </footer>
  )
}

export default Footer