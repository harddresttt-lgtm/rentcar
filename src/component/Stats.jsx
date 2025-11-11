import React from "react";
import { Car, Users, MapPin } from "lucide-react";

const stats = [
  {
    icon: <Car size={32} />,
    number: "500+",
    label: "Cars Available",
  },
  {
    icon: <Users size={32} />,
    number: "10K+",
    label: "Happy Customers",
  },
  {
    icon: <MapPin size={32} />,
    number: "45+",
    label: "Cities Covered",
  },
];

export default function Stats() {
  return (
    <section className="bg-purple-600 text-white py-16 text-center">
      <h2 className="text-3xl font-bold mb-4">Facts In Numbers</h2>
      <p className="text-purple-200 mb-10 max-w-lg mx-auto">
        Here are some of the key statistics that define our commitment and growth.
      </p>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {stats.map((item, i) => (
          <div
            key={i}
            className="bg-purple-700 rounded-2xl p-8 shadow-lg flex flex-col items-center"
          >
            <div className="mb-4 text-yellow-300">{item.icon}</div>
            <h3 className="text-2xl font-bold">{item.number}</h3>
            <p className="text-purple-200">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
