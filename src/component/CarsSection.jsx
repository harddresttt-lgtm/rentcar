import React from "react";
import { Link } from "react-router-dom";

export default function CarsSection() {
  const cars = [
    { id: 1, name: "Mercedes", type: "Luxury", price: 25, fuel: "Petrol", transmission: "Auto" },
    { id: 2, name: "BMW", type: "Business", price: 40, fuel: "Diesel", transmission: "Manual" },
    { id: 3, name: "Porsche", type: "Sport", price: 50, fuel: "Petrol", transmission: "Auto" },
    { id: 4, name: "Toyota", type: "Economy", price: 35, fuel: "Hybrid", transmission: "Auto" },
    { id: 5, name: "Maybach", type: "Luxury", price: 70, fuel: "Petrol", transmission: "Auto" },
  ];

  return (
    <section className="py-20 bg-white max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-2xl font-bold text-gray-900">
          Choose the car that suits you
        </h2>
        <Link to="/cars" className="text-[#6C47FF] font-semibold hover:underline">
          View all →
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cars.map((car) => (
          <div
            key={car.id}
            className="bg-gray-50 rounded-2xl shadow hover:shadow-lg transition p-6 flex flex-col"
          >
            <div className="h-40 bg-gray-200 rounded-lg mb-4"></div>
            <h3 className="text-lg font-semibold">{car.name}</h3>
            <p className="text-gray-500">{car.type}</p>
            <div className="flex justify-between items-center mt-3 text-sm text-gray-600">
              <span>⛽ {car.fuel}</span>
              <span>⚙ {car.transmission}</span>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <p className="text-[#6C47FF] font-bold">${car.price}/day</p>
              <Link
                to={`/cars/${car.id}`}
                className="bg-[#6C47FF] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#5636cc]"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
