import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PrimaryButton from "../../components/ui/PrimaryButton";

const cars = [
  {
    id: 1,
    name: "McLaren 720S",
    price: "$301,000",
    img: "https://cars.mclaren.com/content/dam/mclaren-automotive/models/720s/720s/sustainment-2021/images/720S_Coupe_Dead_Front_Dynamic.jpg",
    description:
      "The perfect balance of design and performance — 710 horsepower of aerodynamic beauty.",
  },
  {
    id: 2,
    name: "McLaren Artura",
    price: "$245,000",
    img: "https://cars.mclaren.com/content/dam/mclaren-automotive/model-images/gts/gts/McLaren_Orange.png",
    description:
      "Hybrid supercar redefining efficiency and speed with its futuristic lightweight carbon chassis.",
  },
  {
    id: 3,
    name: "McLaren 750S",
    price: "$324,000",
    img: "https://mclaren.scene7.com/is/image/mclaren/P16FluxG34thFront_2?wid=1276&hei=718",
    description:
      "Pure adrenaline — lightweight, track-focused, and faster than ever before.",
  },
  {
    id: 4,
    name: "McLaren GT",
    price: "$210,000",
    img: "https://mclaren.scene7.com/is/image/mclaren/P18_QuantumLeap_Front_3-4_Thumb_v3?wid=1024&hei=576",
    description:
      "Luxury meets performance — a grand tourer crafted for comfort and long-distance speed.",
  },
  {
    id: 5,
    name: "McLaren P1",
    price: "$1,150,000",
    img: "https://www.ausmotive.com/pics/2012/McLgitaren-P1-01.jpg",
    description:
      "A true icon — hybrid hypercar blending futuristic design and blistering performance.",
  },
  {
    id: 6,
    name: "McLaren Senna",
    price: "$1,050,000",
    img: "https://www.the-lowdown.com/wp-content/uploads/2020/04/mclaren-senna-gtr-track.jpg",
    description:
      "Engineered for the track yet street-legal — built to honor the legendary Ayrton Senna.",
  },
];

const ListingPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredCars = cars.filter((car) =>
    car.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectCar = (car) => {
    navigate("/order", { state: { car } });
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-pink-900 via-fuchsia-900 to-black text-gray-200 flex flex-col justify-between overflow-x-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-20 py-24 md:py-32 flex flex-col items-center">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-pink-400 via-rose-400 to-fuchsia-500 bg-clip-text text-transparent uppercase tracking-widest drop-shadow-lg">
            Mclaren Collection
          </h1>
          <p className="text-pink-200/70 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Discover precision engineering, iconic design, and the thrill of supercars.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-16 w-full max-w-lg">
          <input
            type="text"
            placeholder="Search for a McLaren model..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-6 py-4 rounded-full bg-pink-950/40 border border-pink-500/30 text-pink-100 placeholder-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300 shadow-[0_0_20px_rgba(255,105,180,0.3)]"
          />
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 w-full">
          {filteredCars.length > 0 ? (
            filteredCars.map((car) => (
              <div
                key={car.id}
                onClick={() => handleSelectCar(car)}
                className="group relative bg-gradient-to-br from-pink-900/70 to-black rounded-3xl overflow-hidden border border-pink-600/40 shadow-[0_0_50px_rgba(255,105,180,0.2)] hover:shadow-[0_0_80px_rgba(255,105,180,0.4)] cursor-pointer transition-all duration-700 hover:scale-[1.04]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={car.img}
                    alt={car.name}
                    className="w-full h-64 sm:h-72 md:h-80 object-cover brightness-90 group-hover:brightness-110 transform group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-900 via-black/50 to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-700"></div>
                </div>

                <div className="p-8 text-center relative z-10">
                  <h3 className="text-2xl font-semibold mb-3 bg-gradient-to-r from-pink-300 to-fuchsia-500 bg-clip-text text-transparent uppercase tracking-wide">
                    {car.name}
                  </h3>
                  <p className="text-pink-100/70 text-sm sm:text-base mb-4 leading-relaxed">
                    {car.description}
                  </p>
                  <p className="text-pink-400 mb-6 text-lg font-semibold">
                    {car.price}
                  </p>

                  {/* Single Button */}
                  <div className="flex justify-center">
                    <PrimaryButton
                      label="Order Now →"
                      onClick={() => handleSelectCar(car)}
                      type="primary"
                      className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-fuchsia-600 hover:to-pink-500 text-white"
                    />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-pink-200/60 text-lg col-span-full">
              No cars found matching your search.
            </p>
          )}
        </div>

        {/* Back Button */}
        <div className="mt-24 text-center">
          <PrimaryButton
            label="← Home"
            onClick={() => navigate("/")}
            type="secondary"
            className="bg-pink-700/70 hover:bg-pink-600 text-white px-6 py-3 rounded-full transition-all"
          />
        </div>
      </div>

      <footer className="w-full bg-black/90 text-pink-200/70 text-center py-8 border-t border-pink-600/30">
        <p className="text-sm sm:text-base">
          © 2025 MclaKaren Cars. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default ListingPage;
