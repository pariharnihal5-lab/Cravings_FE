import React from "react";
import { FaSearch } from "react-icons/fa";
function Hero() {
  return (
    <section
      className="min-h-[calc(100vh-80px)] bg-cover bg-center bg-no-repeat flex items-center justify-center relative"
      style={{
        backgroundImage:
          "url('https://project-cravings.ricr.in/assets/bgImage1-BgVBBcls.jpg')",
      }}
    >
     
      <div className="absolute inset-0 bg-black/30"></div>

      
      <div className="relative z-10 w-full max-w-6xl px-6 text-center text-white">

        
        <h1 className="text-2xl md:text-6xl font-bold leading-tight mb-6">
          Your Favorite Food,
          <br />
          Delivered Fast
        </h1>

       
        <p className="text-lg md:text-2xl text-gray-200 mb-10">
          Order from thousands of restaurants and get it delivered to your doorstep
        </p>

       
        <div className="flex justify-center gap-5 mb-10">

          <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-10 py-4 rounded-xl transition">
            Sign Up
          </button>

          <button className="bg-white hover:bg-gray-200 text-gray-900 font-bold px-10 py-4 rounded-xl transition">
            Order Now
          </button>

        </div>

        
        <div className="max-w-6xl mx-auto bg-white rounded-xl flex items-center px-5 py-4 shadow-lg">

          <span className="text-2xl mr-4 text-gray-800">
            <FaSearch />
          </span>

          <input
            type="text"
            placeholder="Search restaurants or dishes..."
            className="w-full outline-none text-gray-800 text-lg placeholder:text-orange-300"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;