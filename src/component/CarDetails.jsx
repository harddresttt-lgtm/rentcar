import React from "react";
import { useParams, Link } from "react-router-dom";
import carPlaceholder from "./assets/car.png";

export default function CarDetail() {
  const { id } = useParams();

  // Fake car data
  const cars = [
    {
      id: 1,
      name: "BMW",
      price: 25,
      image: carPlaceholder,
      gearBox: "Automat",
      fuel: "Petrol",
      doors: 2,
      airConditioner: true,
      seats: 5,
      distance: 500,
      equipment: ["ABS", "Air Bags", "Cruise Control", "Air Conditioner"],
    },
    {
      id: 2,
      name: "Mercedes",
      price: 30,
      image: carPlaceholder,
      gearBox: "Automat",
      fuel: "Diesel",
      doors: 4,
      airConditioner: true,
      seats: 5,
      distance: 600,
      equipment: ["ABS", "Air Bags", "Air Conditioner"],
    },
  ];

  const car = cars.find((c) => c.id === parseInt(id)) || cars[0];

  return (
    <div className="font-sans w-full max-w-7xl mx-auto py-12 px-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold">{car.name}</h2>
        <Link
          to="/cars"
          className="text-[#5937E0] font-semibold hover:underline"
        >
          ← Back to Cars
        </Link>
      </div>

      {/* TOP SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Car Image */}
        <div>
          <img
            src={car.image}
            alt={car.name}
            className="w-full h-64 object-contain mb-6"
          />
          <div className="flex gap-3">
            {[car.image, car.image, car.image].map((img, i) => (
              <div
                key={i}
                className="w-[120px] h-[80px] rounded-lg overflow-hidden bg-gray-100"
              >
                <img
                  src={img}
                  alt={`car-${i}`}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Specs */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-900">
            Technical Specification
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mb-8">
            {[
              { icon: "⚙️", title: "Gear Box", value: car.gearBox },
              { icon: "⛽", title: "Fuel", value: car.fuel },
              { icon: "🚪", title: "Doors", value: car.doors },
              {
                icon: "❄️",
                title: "Air Conditioner",
                value: car.airConditioner ? "Yes" : "No",
              },
              { icon: "🪑", title: "Seats", value: car.seats },
              { icon: "📍", title: "Distance", value: `${car.distance} km` },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-50 border border-gray-200 hover:border-[#5937E0] hover:shadow-md transition-all rounded-2xl p-5 flex flex-col justify-center items-start"
              >
                <div className="text-2xl mb-3">{item.icon}</div>
                <p className="text-gray-800 font-semibold text-sm">
                  {item.title}
                </p>
                <p className="text-gray-500 text-sm mt-1">{item.value}</p>
              </div>
            ))}
          </div>

          <button className="bg-[#5937E0] w-full md:w-[250px] py-3 text-white rounded-lg hover:bg-[#462ec4] mb-8">
            Rent a car
          </button>

          <h3 className="text-lg font-semibold mb-4">Car Equipment</h3>
          <div className="grid grid-cols-2 gap-y-3 text-gray-700">
            {car.equipment.map((eq, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-[#5937E0] text-lg">✔</span>
                <p>{eq}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* OTHER CARS SECTION */}
      <div className="mt-20">
        <h2 className="text-2xl font-bold mb-6">Other cars</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Mercedes", price: 25, type: "Sedan" },
            { name: "Mercedes", price: 50, type: "Sport" },
            { name: "Mercedes", price: 45, type: "Sedan" },
            { name: "Porsche", price: 40, type: "SUV" },
            { name: "Toyota", price: 35, type: "Sedan" },
            { name: "Porsche", price: 50, type: "SUV" },
          ].map((car, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all"
            >
              <div className="w-full h-36 bg-gray-100 rounded-xl flex justify-center items-center mb-4">
                <img
                  src={carPlaceholder}
                  alt={car.name}
                  className="w-3/4 h-full object-contain opacity-70"
                />
              </div>
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-bold text-gray-800">{car.name}</h3>
                <p className="text-[#5937E0] font-semibold">
                  ${car.price} <span className="text-gray-500 text-sm">/ day</span>
                </p>
              </div>
              <p className="text-gray-500 text-sm mb-4">{car.type}</p>

              <div className="flex items-center gap-3 text-sm text-gray-500 mb-5">
                <span>⚙️ Automat</span>
                <span>⛽ Petrol</span>
                <span>❄️ Air Conditioner</span>
              </div>

              <button className="bg-[#5937E0] text-white w-full py-2 rounded-lg hover:bg-[#462ec4] transition">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
