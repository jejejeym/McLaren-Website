import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PrimaryButton from "../../components/ui/PrimaryButton";

const OrderPage = () => {
  const navigate = useNavigate();
  const [selectedCar, setSelectedCar] = useState("");

  // Car database
  const cars = {
    "McLaren 720S": {
      price: "$301,000",
      description:
        "Handcrafted luxury meets high-performance engineering. Experience elegance, speed, and precision.",
      image: "https://cars.mclaren.com/content/dam/mclaren-automotive/models/720s/720s/sustainment-2021/images/720S_Coupe_Dead_Front_Dynamic.jpg",
    },
    "McLaren Artura":{
        price: "$245,000",
        description:
        "A next-generation hybrid supercar combining a V6 engine and electric motor for 680 PS of pure performance and efficiency. Elegant, futuristic, and thrillingly fast.",
        image: "https://cars.mclaren.com/content/dam/mclaren-automotive/model-images/gts/gts/McLaren_Orange.png",
    },
    "McLaren 750s":{
        price:"$324,000",
        description:
        "An evolution of raw power and agility, 750 PS from a twin-turbo V8, lighter than ever, delivering lightning-fast acceleration and unmatched control.",
        image: "https://mclaren.scene7.com/is/image/mclaren/P16FluxG34thFront_2?wid=1276&hei=718"
    },
    "McLaren GT": {
      price: "$210,000",
      description:
        "A refined grand tourer blending performance with everyday usability.",
      image: "https://mclaren.scene7.com/is/image/mclaren/P18_QuantumLeap_Front_3-4_Thumb_v3?wid=1024&hei=576",
    },
    "McLaren P1": {
      price: "$1,150,000",
      description:
        "A plug-in hybrid hypercar with stunning performance and futuristic design.",
      image: "https://www.ausmotive.com/pics/2012/McLaren-P1-01.jpg",
    },
    "McLaren Senna":{
        price: "$1,050,000",
        description:
        "Built for ultimate track dominance, the Senna delivers extreme aerodynamics, precision handling, and over 800 PS of raw racing performance.",
        image: "https://www.the-lowdown.com/wp-content/uploads/2020/04/mclaren-senna-gtr-track.jpg",
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCar) {
      alert("Please select a car model before submitting!");
      return;
    }
    alert(`Your order for ${selectedCar} has been submitted!`);
    navigate("/");
  };

  const car = selectedCar ? cars[selectedCar] : null;

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-pink-950 via-fuchsia-900 to-black text-pink-100 flex flex-col items-center justify-center px-6 py-16 sm:py-24 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,105,180,0.15),transparent_70%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,182,193,0.1),transparent_70%)]"></div>

      {/* Header */}
      <div className="relative text-center mb-14">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-3 bg-gradient-to-r from-pink-400 via-rose-400 to-fuchsia-500 bg-clip-text text-transparent uppercase tracking-widest drop-shadow-lg">
          Order Your McLaren
        </h1>
        <p className="text-pink-200/70 text-base sm:text-lg max-w-2xl mx-auto">
          Choose your McLaren model, customize your preferences, and submit your order.
        </p>
      </div>

      {/* Main Section */}
      <div className="relative flex flex-col lg:flex-row gap-10 w-full max-w-6xl bg-gradient-to-br from-pink-950/70 to-black border border-pink-700/40 rounded-3xl shadow-[0_0_50px_rgba(255,105,180,0.2)] hover:shadow-[0_0_80px_rgba(255,105,180,0.4)] transition-all duration-700 p-8 sm:p-10 backdrop-blur-lg">
        {/* Left: Car Display */}
        <div className="flex-1 flex flex-col items-center justify-center text-center lg:text-left">
          {car ? (
            <>
              <img
                src={car.image}
                alt={selectedCar}
                className="w-full max-w-sm rounded-3xl shadow-[0_0_30px_rgba(255,105,180,0.3)] mb-6"
              />
              <h2 className="text-3xl font-bold text-pink-300">{selectedCar}</h2>
              <p className="text-pink-200/70 text-lg mt-2">{car.price}</p>
              <p className="text-sm text-pink-300/60 mt-4">{car.description}</p>
            </>
          ) : (
            <p className="italic text-pink-300/70">
              Select a car model to view its details and image.
            </p>
          )}
        </div>

        {/* Right: Form */}
        <div className="flex-1">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Select Car */}
            <div>
              <label className="block mb-2 font-semibold text-pink-300">
                Select Car Model
              </label>
              <select
                onChange={(e) => setSelectedCar(e.target.value)}
                value={selectedCar}
                className="w-full p-3 rounded-xl bg-black/60 border border-pink-600/50 text-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                required
              >
                <option value="">-- Choose a Car --</option>
                {Object.keys(cars).map((car) => (
                  <option key={car} value={car}>
                    {car}
                  </option>
                ))}
              </select>
            </div>

            {/* Personal Details */}
            <div className="grid gap-6 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Full Name"
                className="bg-black/60 border border-pink-600/50 rounded-xl px-4 py-3 w-full text-pink-100 placeholder-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                className="bg-black/60 border border-pink-600/50 rounded-xl px-4 py-3 w-full text-pink-100 placeholder-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                required
              />
              <input
                type="text"
                placeholder="Contact Number"
                className="bg-black/60 border border-pink-600/50 rounded-xl px-4 py-3 w-full text-pink-100 placeholder-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                required
              />
              <input
                type="date"
                placeholder="Preferred Delivery Date"
                className="bg-black/60 border border-pink-600/50 rounded-xl px-4 py-3 w-full text-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                required
              />
            </div>

            {/* Additional Fields */}
            <div className="grid gap-6 sm:grid-cols-2">
              <select
                className="bg-black/60 border border-pink-600/50 rounded-xl px-4 py-3 w-full text-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              >
                <option value="">Select Car Color</option>
                <option>Rose Pink</option>
                <option>Crimson Red</option>
                <option>Jet Black</option>
                <option>Pearl White</option>
              </select>

              <select
                className="bg-black/60 border border-pink-600/50 rounded-xl px-4 py-3 w-full text-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              >
                <option value="">Select Payment Method</option>
                <option>Credit Card</option>
                <option>Bank Transfer</option>
                <option>Gcash</option>
                <option>PayPal</option>
              </select>

              <select
                className="bg-black/60 border border-pink-600/50 rounded-xl px-4 py-3 w-full text-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              >
                <option value="">Delivery Option</option>
                <option>Pick-up at Dealer</option>
                <option>Home Delivery</option>
              </select>

              <input
                type="text"
                placeholder="Preferred Dealer Location"
                className="bg-black/60 border border-pink-600/50 rounded-xl px-4 py-3 w-full text-pink-100 placeholder-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
              />
            </div>

            <textarea
              placeholder="Special Requests (optional)"
              className="bg-black/60 border border-pink-600/50 rounded-xl px-4 py-3 w-full h-32 text-pink-100 placeholder-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all resize-none"
            ></textarea>

            {/* Buttons */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
              <PrimaryButton
                label="Submit Order"
                type="primary"
                onClick={handleSubmit}
                className="w-full sm:w-auto bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-fuchsia-600 hover:to-pink-500 text-white font-semibold shadow-[0_0_30px_rgba(255,105,180,0.4)] hover:shadow-[0_0_60px_rgba(255,105,180,0.6)] px-10 py-3 text-base tracking-wide transition-all duration-500 rounded-full"
              />
              <PrimaryButton
                label="← Back"
                onClick={() => navigate("/listing")}
                type="secondary"
                className="bg-pink-800/70 hover:bg-pink-700 text-white font-medium px-8 py-2 rounded-full transition-all duration-500"
              />
            </div>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative w-full text-center text-pink-200/60 text-sm sm:text-base mt-20 border-t border-pink-700/30 pt-8">
        © 2025 MclaKaren Cars. All rights reserved.
      </footer>
    </div>
  );
};

export default OrderPage;
