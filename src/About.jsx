import React from "react";

const About = () => {
  return (
    <><div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white">
        <img
        src="https://v1.tailwindcss.com/img/card-top.jpg"
        alt="Profile"
        className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-400 shadow-md"
      />
      <h1 className="text-xl font-semibold text-gray-800 mb-1">Rittichok Somon</h1>
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">ชื่อเล่น: โต | อายุ 19 ปี</div>
          <p className="text-gray-700 text-base">
            
          </p>
        </div>
        
      </div>
      </div>
    </>
  );
};

export default About;
