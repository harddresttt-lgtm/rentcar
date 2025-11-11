import React from "react";
import phone from "../component/phone.png"

export default function AppDownload() {
  return (
    <section className="py-20 px-8 bg-white text-center">
      <h2 className="text-3xl font-bold mb-4">Download mobile app</h2>
      <p className="text-gray-500 mb-10 max-w-md mx-auto">
        Get our app and enjoy fast, convenient car rental right from your phone.
      </p>
      <div className="flex justify-center gap-6 mb-10">
        <img
          src={phone}
          alt="App Store"
          className="h-12"
        />
        <img
          src={phone}
          alt="Google Play"
          className="h-12"
        />
      </div>

      <div className="flex justify-center">

        
      </div>
    </section>
  );
}
