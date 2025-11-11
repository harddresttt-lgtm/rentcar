import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import Img from "../component/assets/Img.png";
import air from "../component/assets/air.png";

export default function Contact() {
  return (
    <div className="font-poppins text-gray-800">
      {/* Header */}
      <header className="text-center py-12 bg-gray-50">
        <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
        <p className="text-gray-500">Home / Contact Us</p>
      </header>

      {/* Booking Form Section */}
      <section className="flex flex-wrap justify-between items-stretch px-[5%] py-16 gap-8">
        <div className="bg-indigo-600 text-white rounded-xl p-8 flex-1 min-w-[340px]">
          <h3 className="text-2xl font-semibold mb-6">Book your car</h3>
          <form className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Pick-up location"
              className="p-3 rounded-md border-none text-gray-800 focus:ring-2 focus:ring-yellow-400 outline-none"
            />
            <input
              type="text"
              placeholder="Drop-off location"
              className="p-3 rounded-md border-none text-gray-800 focus:ring-2 focus:ring-yellow-400 outline-none"
            />
            <input
              type="date"
              className="p-3 rounded-md border-none text-gray-800 focus:ring-2 focus:ring-yellow-400 outline-none"
            />
            <input
              type="date"
              className="p-3 rounded-md border-none text-gray-800 focus:ring-2 focus:ring-yellow-400 outline-none"
            />
            <input
              type="text"
              placeholder="Car type"
              className="p-3 rounded-md border-none text-gray-800 focus:ring-2 focus:ring-yellow-400 outline-none"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-white font-bold py-3 rounded-md hover:bg-yellow-500 transition"
            >
              Search
            </button>
          </form>
        </div>

        <div className="flex-1 min-w-[340px]">
          <img
            src={Img}
            alt="Contact background"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="flex flex-wrap justify-around text-center bg-white py-12 gap-8">
        {[
          { title: "Address", info: "123 Main Street, Cary, NC 27511" },
          { title: "Email", info: "sample@caryautos.com" },
          { title: "Phone", info: "+1 567 568 865" },
          { title: "Opening Hours", info: "Mon - Fri: 9:00 AM - 5:00 PM" },
        ].map((item, index) => (
          <div key={index} className="min-w-[200px]">
            <h4 className="text-indigo-600 font-semibold mb-2">{item.title}</h4>
            <p>{item.info}</p>
          </div>
        ))}
      </section>

      {/* Blog Section */}
      <section className="text-center py-16 px-[5%] bg-gray-50">
        <h2 className="text-2xl font-bold mb-8">Latest blog posts & news</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {[
            {
              img: air,
              desc: "Learn tips to select the perfect car for your needs.",
            },
            {
              img: air,
              desc: "Strategies to keep your vehicle in top condition.",
            },
            {
              img: air,
              desc: "Discover the thrill of driving with precision.",
            },
          ].map((blog, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1 w-[300px]"
            >
              <img
                src={blog.img}
                alt={`Blog ${index + 1}`}
                className="w-full h-[180px] object-cover rounded-t-xl"
              />
              <div className="p-4">
                <h3 className="font-semibold mb-2">Blog Post {index + 1}</h3>
                <p className="text-gray-600 text-sm">{blog.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Logos */}
      <section className="flex justify-center items-center gap-10 flex-wrap py-8 bg-white">
        {[
          "/images/logo-ford.png",
          "/images/logo-jeep.png",
          "/images/logo-audi.png",
          "/images/logo-bmw.png",
        ].map((src, i) => (
          <img
            key={i}
            src={src}
            alt="brand"
            className="h-[50px] opacity-80 hover:opacity-100 transition"
          />
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white px-[5%] py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h4 className="text-lg font-semibold mb-3">Car Rental</h4>
            <p className="text-gray-400 text-sm">
              Find the perfect vehicle for your next trip.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              {["Home", "Vehicles", "About", "Contact"].map((link) => (
                <li key={link} className="hover:text-yellow-400 cursor-pointer">
                  {link}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-3">Contact</h4>
            <p className="text-gray-400 text-sm">+1 567 568 865</p>
            <p className="text-gray-400 text-sm">info@caryautos.com</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-3">Follow Us</h4>
            <div className="flex gap-4 text-xl">
              <FaFacebook className="hover:text-yellow-400 cursor-pointer" />
              <FaInstagram className="hover:text-yellow-400 cursor-pointer" />
              <FaTwitter className="hover:text-yellow-400 cursor-pointer" />
            </div>
          </div>
        </div>
        <p className="text-center text-gray-500 text-sm mt-10">
          © 2025 Car Rental. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
