import React from "react";

export default function Newsletter() {
  return (
    <section className="bg-purple-600 text-white py-16 px-8 text-center">
      <h2 className="text-3xl font-bold mb-3">
        Enjoy every mile with adorable companionship.
      </h2>
      <p className="text-purple-200 mb-8">
        Subscribe to get the latest deals and updates directly in your inbox.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto">
        <input
          type="email"
          placeholder="Enter your email"
          className="p-3 rounded-lg text-gray-700 w-full"
        />
        <button className="bg-yellow-400 text-purple-900 px-6 py-3 rounded-lg font-semibold">
          Subscribe
        </button>
      </div>
    </section>
  );
}
