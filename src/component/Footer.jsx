import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white text-gray-700 py-16 px-8 border-t">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-purple-600 mb-3">CarRent</h3>
          <p className="text-gray-500 mb-4">
            Premium car rental experience tailored for you.
          </p>
          <div className="flex gap-3 text-xl">
            <span>🌐</span>
            <span>📘</span>
            <span>📸</span>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Popular Destinations</h4>
          <ul className="space-y-1 text-gray-500">
            <li>Dubai</li>
            <li>London</li>
            <li>Paris</li>
            <li>New York</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 text-gray-500">
            <li>About</li>
            <li>Cars</li>
            <li>Pricing</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Get Our App</h4>
          <div className="flex flex-col gap-2">
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              className="h-10"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="h-10"
            />
          </div>
        </div>
      </div>

      <p className="text-center text-gray-400 mt-10">
        © 2025 CarRent. All rights reserved.
      </p>
    </footer>
  );
}
