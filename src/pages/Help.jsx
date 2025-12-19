import React from "react"
import { useNavigate, Link } from "react-router-dom"

const Help = () => {
  const navigate = useNavigate()

  return (
    <div className="px-6 sm:px-10 md:px-20 py-10 mb-10 text-white">
      
      {/* Go Back */}
      <button
        onClick={() => navigate(-1)}
        className="mb-8 px-4 flex items-center gap-2 py-2 bg-[#313131] rounded-xl border border-[#666363] hover:bg-pink-700 transition-all"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
          strokeWidth={1.5} stroke="currentColor" className="size-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h14" />
        </svg>
        Go Back
      </button>

   
      <div className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl poppins font-semibold">
          Need <span className="text-pink-700 font-bold">Help?</span>
        </h1>
        <p className="mt-3 max-w-2xl mx-auto inter text-[#c1bdbd]">
          Here’s a quick guide to help you navigate and use TeamHub effectively.
        </p>
      </div>

    
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">

        <div className="bg-stone-700/50 p-6 rounded-2xl border border-stone-600">
          <h3 className="text-xl font-semibold text-pink-600 mb-2">
            🧭 Navigation
          </h3>
          <p className="inter text-sm text-[#d1d1d1]">
            Use the navbar to move between Home, About, Users, and Help pages.
            The active page is highlighted for better clarity.
          </p>
        </div>

        <div className="bg-stone-700/50 p-6 rounded-2xl border border-stone-600">
          <h3 className="text-xl font-semibold text-pink-600 mb-2">
            👥 Users Page
          </h3>
          <p className="inter text-sm text-[#d1d1d1]">
            The Users page displays all team members. Click on any user card to
            view detailed information using dynamic routing.
          </p>
        </div>

        <div className="bg-stone-700/50 p-6 rounded-2xl border border-stone-600">
          <h3 className="text-xl font-semibold text-pink-600 mb-2">
            🔗 Dynamic Routes
          </h3>
          <p className="inter text-sm text-[#d1d1d1]">
            Each user has a unique URL like <span className="text-pink-500">/users/4</span>,
            demonstrating React Router dynamic parameters.
          </p>
        </div>

        <div className="bg-stone-700/50 p-6 rounded-2xl border border-stone-600">
          <h3 className="text-xl font-semibold text-pink-600 mb-2">
            📱 Responsive Design
          </h3>
          <p className="inter text-sm text-[#d1d1d1]">
            TeamHub is fully responsive and works smoothly across mobile,
            tablet, and desktop screens.
          </p>
        </div>

      </div>

    
      <div className="text-center mt-12">
        <Link to="/users">
          <button className="px-6 py-3 rounded-xl bg-pink-700 hover:bg-pink-600 transition-all font-medium">
            Explore Team Members
          </button>
        </Link>
      </div>

    </div>
  )
}

export default Help
