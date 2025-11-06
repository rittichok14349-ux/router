import React from 'react'

const Card = () => {
  return (
    <>
    <div className="text-center">
      <img
        src="https://source.unsplash.com/100x100/?portrait,man"
        alt="Profile"
        className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-400 shadow-md"
      />
      <h1 className="text-xl font-semibold text-gray-800 mb-1">Rittichok Somon</h1>
      <p className="text-gray-700">Frontend Developer | Thailand 🇹🇭</p>
    </div>
    </>
  )
}

export default Card