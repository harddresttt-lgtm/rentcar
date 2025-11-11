import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import Features from "./component/Features";
import CarsSection from "./component/CarsSection";
import Stats from "./component/Stats";
import AppDownload from "./component/AppDownload";
import Newsletter from "./component/Newsletter";
import Footer from "./component/Footer";
import Cars from "./component/Cars";
import Carsdetails from "./component/CarDetails";
import About from "./component/About"
import Contact from "./component/Contact";

export default function App() {
  return (
    <Router>
      <div className="font-sans min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <Features />
                  <CarsSection />
                  <Stats />
                  <AppDownload />
                  <Newsletter />
                </>
              }
            />

            {/* Barcha mashinalar sahifasi */}
            <Route path="/cars" element={<Cars />} />

            {/* Mashina detali */}
            <Route path="/cars/:id" element={<Carsdetails />} />

            {/* Contact sahifa */}
            <Route path="/contact" element={<Contact />} />

            <Route path="/About" element={<About />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
