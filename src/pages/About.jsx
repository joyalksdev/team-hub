import React from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";

const About = () => {
  const navigate = useNavigate()
  const handleClick = ()=>{
    navigate(-1)
  }
  return (

  <div className="px-4 sm:px-10 md:px-20 py-10 mb-10 text-white">
    
      <button onClick={handleClick} className="px-4 py-2 mb-6 flex gap-2 bg-[#313131] rounded-xl border border-[#666363] hover:bg-pink-700 transition-all"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h14" />
    </svg>Go Back</button>
    

    <div className="flex gap-4 py-15 items-center text-center justify-center flex-col">

      
      <h1 className="text-4xl sm:text-5xl md:text-6xl poppins font-medium">
          About<span className="text-pink-700 font-semibold"> TeamHub</span>
      </h1>

      <p className="max-w-xl inter text-sm sm:text-md font-medium">
          TeamHub is built to demonstrate how routing works in a React
          application.
      </p>
      
      <p className="max-w-2xl inter text-sm sm:text-md text-[#c1bdbd]">
        It uses React Router to navigate between pages such as Home, About, and
        Users, and to display individual user details through dynamic routes.
        This project focuses on clean component structure, smooth navigation,
        and simple UI design.
      </p>

      <Link to='/users'>
        <button className='px-4 py-2 mt-2 mb-4 flex gap-2 rounded-xl border border-[#515151] bg-[#313131] hover:bg-pink-600 transition-all'>Meet Our Team Members<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
            <path fillRule="evenodd" d="M16.72 7.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H3a.75.75 0 0 1 0-1.5h16.19l-2.47-2.47a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
          </svg></button>
      </Link>

    </div>
  </div>

  );
};

export default About;
