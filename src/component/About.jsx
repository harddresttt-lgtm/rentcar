import React from "react";


export default function App() {
  return (
    <div className="font-sans w-[1460px] text-gray-800 mx-auto">
      <header className="flex justify-between items-center px-8 py-4 shadow-md">
        <div className="flex items-center space-x-2">
          <span className="font-bold flex items-center gap-[10px] text-lg">
            <img src={logo} alt="" /> Car Rental
          </span>
        </div>
        <nav className="flex space-x-8">
          <a href="#" className="text-black">Home</a>
          <a href="#" className="text-black font-bold">Vehicles</a>
          <a href="#" className="text-black">Details</a>
          <a href="#" className="text-black">About Us</a>
          <a href="#" className="text-black">Contact Us</a>
        </nav>
        <div className="flex items-center space-x-2">
          <img src={tel} alt="" />
          <div>
            <p className="text-sm text-gray-800">Need help?</p>
            <p className="text-black font-bold">+998 247-1680</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl pr-[100px] mx-auto py-12 px-6 grid md:grid-cols-2 gap-12">

        <div>
          <div className="pl-[30px]">
            <h2 className="text-3xl font-bold mb-2">BMW</h2>
            <p className="text-blue-600 text-[30px] font-semibold mb-6">
            $25 <span className="text-gray-500 text-base">/ day</span>
            </p>
          </div>
          <div className="w-[636px] h-[303px]  ">
            <img src={car} alt="Car" className="w-full h-full object-contain" />
          </div>
          <div className="flex pl-[30px] space-x-4">
            {[bir, ikki, uch].map((img, index) => (
              <div key={index} className="w-[140px] h-[100px] rounded-lg overflow-hidden">
                <img
                  src={img}
                  alt={`car-view-${index}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>


        <div className="pl-[100px]">
          <h3 className="text-lg pb-[30px] font-bold mb-4">
            Technical Specification
          </h3>

          <div className="flex-wrap w-[700px] flex  grid-cols-2 gap-4 mb-8">
            {[{ img: one, title: "Gear Box", text: "Automat" },
              { img: two, title: "Fuel", text: "Petrol" },
              { img: three, title: "Doors", text: "2" },
              { img: four, title: "Air Conditioner", text: "Yes" },
              { img: five, title: "Seats", text: "5" },
              { img: six, title: "Distance", text: "500" }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 w-[196px] h-[148px] border rounded-lg p-4"
              >
                <img src={item.img} alt={item.title} className="pb-[20px]" />
                <p className="font-semibold">{item.title}</p>
                <p className="text-gray-500 text-sm">{item.text}</p>
              </div>
            ))}
          </div>

          <button className="bg-[#5937E0] w-[290px] h-[50px] text-white rounded-lg hover:bg-purple-700 mb-8">
            Rent a car
          </button>

          <h3 className="text-lg font-semibold mb-4">Car Equipment</h3>
          <div className="grid grid-cols-2 gap-y-3 text-gray-700">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <img src={gal} alt="icon" />
                <p>ABS</p>
              </div>
              <div className="flex items-center gap-2">
                <img src={gal} alt="icon" />
                <p>ABS</p>
              </div>
              <div className="flex items-center gap-2">
                <img src={gal} alt="icon" />
                <p>Air Bags</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <img src={gal} alt="icon" />
                <p>Air Bags</p>
              </div>
              <div className="flex items-center gap-2">
                <img src={gal} alt="icon" />
                <p>Cruise Control</p>
              </div>
              <div className="flex items-center gap-2">
                <img src={gal} alt="icon" />
                <p>Air Conditioner</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
