import React from "react";

const Features = () => {
  const items = [
    { icon: "🚗", title: "Availability", text: "We provide 24/7 car availability across the city." },
    { icon: "💺", title: "Comfort", text: "All our vehicles are modern, clean, and safe to drive." },
    { icon: "💰", title: "Savings", text: "Get the best prices with no hidden fees." },
  ];

  return (
    <section className="max-w-6xl mx-auto py-16 px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
      {items.map((item, i) => (
        <div key={i}>
          <div className="text-purple-600 text-3xl mb-2">{item.icon}</div>
          <h4 className="font-semibold text-lg">{item.title}</h4>
          <p className="text-gray-500 text-sm mt-2">{item.text}</p>
        </div>
      ))}
    </section>
  );
};

export default Features;
