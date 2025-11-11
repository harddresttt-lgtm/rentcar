import React, { useState } from "react";
import { Link } from "react-router-dom"; // 🔹 qo‘shildi
import carPlaceholder from "./assets/car.png";
import toyota from "./assets/toyota.png";
import ford from "./assets/ford.png";
import mer from "./assets/mer.png";
import jeep from "./assets/jep.png";
import bmw from "./assets/bmw.png";
import audi from "./assets/audi.png";
import icon1 from "./assets/icon1.png";
import icon2 from "./assets/icon2.png";
import icon3 from "./assets/icon3.png";
import facebook from "./assets/facebook.png";
import instagram from "./assets/instagram.png";
import twitter from "./assets/xarip.png";
import youtube from "./assets/youtube.png";
import appstore from "./assets/App.png";
import playstore from "./assets/play.png";
import logo from "./assets/logo.png";

export default function Cars() {
  const [activeCategory, setActiveCategory] = useState("All vehicles");

  const cars = [
    { id: 1, name: "Mercedes", category: "Sedan", price: 80, image: carPlaceholder },
    { id: 2, name: "BMW", category: "SUV", price: 90, image: carPlaceholder },
    { id: 3, name: "Toyota", category: "Pickup", price: 70, image: carPlaceholder },
    { id: 4, name: "Porsche", category: "Cabriolet", price: 110, image: carPlaceholder },
    { id: 5, name: "Nissan", category: "Minivan", price: 60, image: carPlaceholder },
    { id: 6, name: "Ford", category: "Sedan", price: 85, image: carPlaceholder },
  ];

  const categories = ["All vehicles", "Sedan", "Cabriolet", "Pickup", "SUV", "Minivan"];

  const filteredCars =
    activeCategory === "All vehicles"
      ? cars
      : cars.filter((car) => car.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ===== MAIN ===== */}
      <main className="flex-1 px-6 py-16">
        <h2 className="text-center text-3xl font-extrabold text-gray-900 mb-10">
          Select a vehicle group
        </h2>

        {/* === CATEGORY BUTTONS === */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[#5937E0] text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* === CARS GRID === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredCars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-5 flex flex-col justify-between"
            >
              <div>
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-40 object-contain mb-4 opacity-80"
                />
                <h3 className="text-lg font-bold text-gray-800">{car.name}</h3>
                <p className="text-gray-500">{car.category}</p>
                <p className="text-[#5937E0] font-semibold mt-2">
                  ${car.price} <span className="text-gray-500 text-sm">/day</span>
                </p>
              </div>

              {/* 🔹 VIEW DETAILS BUTTON */}
              <div className="mt-4">
                <Link
                  to={`/cars/${car.id}`} // 🔹 shu joy orqali detail sahifaga o'tadi
                  className="block w-full text-center bg-[#5937E0] text-white py-2 rounded-lg hover:bg-[#442bb3] transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* === BRANDS === */}
        <div className="flex flex-wrap justify-center items-center gap-16 mt-20 py-8 bg-gray-100 rounded-xl">
          {[toyota, ford, mer, jeep, bmw, audi].map((img, i) => (
            <img
              key={i}
              src={img}
              alt="brand"
              className="w-20 h-auto opacity-70 hover:opacity-100 transition"
            />
          ))}
        </div>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="bg-white border-t py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 px-8 max-w-6xl mx-auto">
          {/* Logo */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Logo" className="w-10" />
              <p className="text-lg font-bold">Car Rental</p>
            </div>
            <p className="text-gray-600 text-sm">
              Faucibus pellentesque dictum turpis. Id pellentesque massa a id
              iaculis lorem turpis euismod.
            </p>
            <div className="flex gap-3 mt-4">
              {[facebook, instagram, twitter, youtube].map((icon, i) => (
                <img
                  key={i}
                  src={icon}
                  alt="social"
                  className="w-5 h-5 cursor-pointer hover:opacity-80"
                />
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-3">Contact</h4>
            <p className="text-sm text-gray-600 flex items-center gap-2">
              <img src={icon1} alt="addr" className="w-4" /> Oxford Ave, NC
            </p>
            <p className="text-sm text-gray-600 flex items-center gap-2">
              <img src={icon2} alt="mail" className="w-4" /> nwiger@yahoo.com
            </p>
            <p className="text-sm text-gray-600 flex items-center gap-2">
              <img src={icon3} alt="phone" className="w-4" /> +537 547-6401
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-3">Useful Links</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Gallery</li>
              <li>Blog</li>
              <li>F.A.Q</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3">Vehicles</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>Sedan</li>
              <li>Cabriolet</li>
              <li>Pickup</li>
              <li>Minivan</li>
              <li>SUV</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3">Download App</h4>
            <div className="flex flex-col gap-2">
              <img src={appstore} alt="App Store" className="w-32" />
              <img src={playstore} alt="Play Store" className="w-32" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
