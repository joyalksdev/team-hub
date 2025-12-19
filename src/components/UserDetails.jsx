import React from 'react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { userData } from '../data/userData'


const UserDetails = () => {
  const navigate = useNavigate()
  const handleClick=(()=>{
    navigate(-1)
  })

  const {id} = useParams()
  const [user,setUser] = useState({})

    useEffect(()=>{
      const data = userData.find(u=>u.id === Number(id))
      if(data){
        console.log(userData)
        setUser(data)
      } 
    },[id])

  return (
    <div className='text-white px-4 sm:px-10 lg:px-20 py-6 sm:py-10'>

      <div className='flex flex-col sm:flex-row items-center justify-start sm:gap-12 lg:gap-100 gap-6 mb-10'>
        
        <div>
          <button onClick={handleClick} className="px-4 flex py-2 bg-[#313131] rounded-xl border border-[#666363] cursor-pointer hover:bg-pink-700 transition-all"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
           <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h14" />
            </svg>Go Back
          </button>
        </div>

        <h1 className='text-6xl font-semibold poppins'><span className='text-pink-700 font-bold'>User</span> Details</h1>
      </div>

      <div className='px-4 sm:px-10 py-10 flex justify-center'>
        <div className=' bg-stone-700/50 px-5 py-6 flex flex-col items-center rounded-2xl w-full max-w-md'>
          <div className='w-32 h-32 sm:w-40 sm:h-40 mb-4 overflow-hidden'>
            {user.image && <img className='w-full h-full rounded-xl object-cover' src={user.image} alt={user.name} />}
          </div>

          <div className='text-xl inter flex flex-col gap-3'>
            
            <div className='flex flex-col sm:flex-row sm:justify-between border-b border-[#a8a8a8b0] gap-2 sm:gap-10'>
              <h2>User Id: </h2>
              <h2 className='text-pink-600 mb-2'>#{user.id}</h2>
            </div>

            <div className='flex flex-col sm:flex-row sm:justify-between border-b border-[#a8a8a8b0] gap-2 sm:gap-10'>
              <h2>Name: </h2>
              <h2 className='text-pink-600 font-medium mb-2'>{user.name}</h2>
            </div>

            <div className='flex flex-col sm:flex-row sm:justify-between border-b border-[#a8a8a8b0] gap-2 sm:gap-10'>
              <h2>Email: </h2>
              <h2 className='text-pink-600 mb-2'>{user.email}</h2>
            </div>

            <div className='flex flex-col sm:flex-row sm:justify-between gap-2 sm:gap-10'>
              <h2>Member Since: </h2>
              <h2 className='text-pink-600 mb-2'>{user.since}</h2>
            </div>

            <div>

            </div>
    
          </div>

        </div>
      </div>

    </div>
  )
}

export default UserDetails