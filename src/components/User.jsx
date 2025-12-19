import React from 'react'
import { userData } from '../data/userData'
import { Link } from 'react-router'

const User = ({id,name,image,since}) => {
  return (
      <div className='flex flex-col border rounded-3xl border-[#505050] bg-[#333333] shadow-sm  shadow-[#571138] transition-all hover:shadow-xl overflow-hidden'>
          <div className="w-full h-40 rounded-2xl overflow-hidden">
            <img src={image} className='w-full grayscale h-full object-cover' alt="" />
          </div>
          <div className='p-3 flex flex-col gap-1 grow'>
            <div className="flex justify-between items-center">
              <h2 className='text-2xl font-bold poppins'>{name}</h2>
              <p className='text-pink-700 poppins font-semibold text-xl'>#{id}</p>
            </div>
            <h4 className='inter font-bold mb-2'><span className='font-medium text-[#c4c4c4]'>Member Since</span> {since}</h4>

           <Link to={`/users/${id}`}>
             <button className='w-full bg-pink-700 hover:bg-pink-600/70 cursor-pointer font-semibold transition-all poppins px-3 py-2 rounded-2xl'>User Details</button>
           </Link>

          </div>
        </div>
  )
}

export default User