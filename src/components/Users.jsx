import React from 'react'
import { data, Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import User from './User'
import { userData } from '../data/userData'

const Users = () => {
  const navigate = useNavigate()
  const handleClick = ()=>{
    navigate(-1)
  }
  return (
    <div className='px-4 sm:px-10 lg:px-20 py-10 mb-10 text-white'>
      <div className='flex flex-col sm:flex-row justify-between items-center gap-6 mb-12'>
        
        <div>
          <button onClick={handleClick} className="px-4 py-2 flex items-center gap-2 bg-[#313131] rounded-xl border border-[#666363] hover:bg-pink-700 transition-all"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
           <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h14" />
            </svg>Go Back
          </button>
        </div>

        <h1 className='text-3xl sm:text-4xl lg:text-5xl font-semibold text-center poppins'><span className='text-pink-700 font-bold'>Team</span> Members</h1>

        <h4 className='px-4 py-2 bg-[#313131] rounded-xl border border-[#666363]'>Total Members: {userData.length}</h4>

      </div>

      <div className='mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>

        {
          userData.map((data)=>(
              <User
            key={data.id}
            name={data.name}
            since={data.since}
            image={data.image}
            id={data.id}

            />
          ))
        }

      </div>

    </div>
  )
}

export default Users