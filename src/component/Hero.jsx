import React from "react";
import carImg from "./car.png";

const Hero = () => {
  return (
    <section className="relative bg-purple-700 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Chap tomon (matn) */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Experience the road like never before
          </h1>
          <p className="text-lg text-purple-200 mb-8 max-w-md mx-auto lg:mx-0">
            Drive your dream car today with CarRental’s easy booking process and
            premium service.
          </p>
          <button className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg text-[white] transition">
          View all cars          </button>
        </div>

        {/* O‘ng tomon (yangi forma) */}
        <div className="flex-1 flex justify-center">
          <div className="bg-white text-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-sm relative z-10">
            <h3 className="text-xl font-semibold mb-6 text-center">Book your car</h3>
            <form className="flex flex-col space-y-4">
              <select className="border border-gray-200 bg-gray-50 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none text-gray-600">
                <option>Car type</option>
                <option>Economy</option>
                <option>Business</option>
                <option>Luxury</option>
              </select>

              <input
                type="text"
                placeholder="Place of rental"
                className="border border-gray-200 bg-gray-50 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
              />

              <input
                type="text"
                placeholder="Place of return"
                className="border border-gray-200 bg-gray-50 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
              />

              <input
                type="date"
                placeholder="Rental date"
                className="border border-gray-200 bg-gray-50 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
              />

              <input
                type="date"
                placeholder="Return date"
                className="border border-gray-200 bg-gray-50 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
              />

              <button className="bg-yellow-400 text-white font-semibold py-3 rounded-lg hover:bg-yellow-500 transition">
                Book now
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Mashina rasmi */}
      <img
        src={carImg}
        alt="Car"
        className="absolute top-0 right-0 w-[450px] opacity-10 lg:opacity-20 hidden lg:block select-none"
      />
    </section>
  );
};

export default Hero;
