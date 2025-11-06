import React from "react";

const Home = () => {
  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-blue-500" >
        <div className="w-96 bg-white rounded-2xl shadow-xl p-6 text-center">
          <h1> My Rittichok Somon</h1>
          <p className="text-gray-800 mb-1"> ชื่อเล่น: โต | อายุ 19 ปี </p>
          <p className="text-gray-800 ">
            {" "}
            🏠 จังหวัดนครปฐม ตำบลศีรษะทอง อำเภอนครชัยศรี 🌄
          </p>
        </div>
      </div>
    </>
  );
};

export default Home;
