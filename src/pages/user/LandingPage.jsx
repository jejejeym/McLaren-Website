import React from "react";
import { useNavigate } from "react-router-dom";
import "../../App.css";
import Navbar from "../../components/ui/navbar";
import PrimaryButton from "../../components/ui/PrimaryButton";

const LandingPage = () => {
  const navigate = useNavigate();
  const handleExplore = () => navigate("/listing");
  const handleOrder = () => navigate("/order");

  const features = [
    {
      icon: "⚡",
      title: "Unmatched Performance",
      desc: "McLaren vehicles are known for their incredible performance capabilities, thanks to their lightweight construction and powerful engines.",
    },
    {
      icon: "💎",
      title: "Innovative Technology",
      desc: "McLaren integrates cutting-edge technology in their vehicles to enhance both performance and safety.",
    },
    {
      icon: "🌸",
      title: "Iconic Design",
      desc: "Every curve, every finish, designed to turn heads and inspire emotion.",
    },
  ];

  const backgroundUrl =
    "https://img.freepik.com/premium-photo/pink-mclaren-720s-sports-car-with-doors-open-front-car-has-doors-open_81048-10679.jpg?w=740";

  return (
    <div
      className="relative min-h-screen w-full font-sans text-gray-100 overflow-x-hidden flex flex-col bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${backgroundUrl})` }}
    >
      {/* 🔮 Pink overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-fuchsia-900/70 to-black/90"></div>

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        {/* 🏁 Hero Section */}
        <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 sm:px-10 md:px-16 lg:px-20 py-20 md:py-32 gap-12 md:gap-20 flex-grow">
          {/* Left Text Section */}
          <div className="w-full md:w-1/2 text-left text-gray-100">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6 bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,182,193,0.3)]">
              Drive with Elegance & Power
            </h2>
            <p className="text-pink-100 text-base sm:text-lg mb-10 leading-relaxed max-w-lg opacity-90">
              Discover the next evolution of McLaren, where hypercar
              performance meets timeless  luxury. Experience the fusion of
              speed, style, and sophistication.
            </p>

            {/* 🎯 Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center sm:justify-start items-center">
              <PrimaryButton
                label=" Explore Models"
                onClick={handleExplore}
                type="primary"
                className="text-base sm:text-lg px-6 py-3"
              />
              <PrimaryButton
                label="🚗 Order Now"
                onClick={handleOrder}
                type="secondary"
                className="text-base sm:text-lg px-6 py-3"
              />
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src="https://img.freepik.com/premium-photo/purple-pink-mclaren-720s-sports-car-is-purple-background_900101-37074.jpg"
              alt="McLaren 750S"
              className="rounded-3xl w-full max-w-md md:max-w-lg object-cover brightness-90 hover:brightness-110 transition-all duration-700 shadow-[0_0_50px_rgba(255,105,180,0.4)] hover:shadow-[0_0_80px_rgba(255,105,180,0.6)]"
            />
          </div>
        </section>

                {/* 🌸 Highlights Section - Redesigned Layout */}
        <section id="features" className="py-24 border-t border-pink-900/60 bg-black/40">
          <div className="text-center mb-16 px-6">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-fuchsia-500 bg-clip-text text-transparent uppercase tracking-wide">
              Why Choose McLaren?
            </h3>
            <p className="text-pink-100/80 text-base sm:text-lg max-w-2xl mx-auto">
              A celebration of beauty, technology, and driving passion.
            </p>
          </div>

          <div className="flex flex-col gap-10 px-6 sm:px-10 md:px-20">
            {features.map((item, index) => (
              <div
                key={index}
                className="group flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-r from-pink-950/70 via-black/80 to-pink-900/60 rounded-3xl p-8 sm:p-10 shadow-[0_0_30px_rgba(255,182,193,0.2)] hover:shadow-[0_0_60px_rgba(255,105,180,0.4)] transition-all duration-500 hover:scale-[1.02]"
              >
                {/* Icon Container */}
                <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-fuchsia-600 shadow-[0_0_25px_rgba(255,105,180,0.5)] group-hover:scale-110 transition-transform duration-500">
                  <span className="text-4xl text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                    {item.icon}
                  </span>
                </div>

                {/* Text Section */}
                <div className="flex-1 text-center sm:text-left">
                  <h4 className="text-2xl sm:text-3xl font-semibold mb-3 bg-gradient-to-r from-pink-300 to-fuchsia-400 bg-clip-text text-transparent">
                    {item.title}
                  </h4>
                  <p className="text-pink-100/80 text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
            {/* 💖 About Section */}
<section
  id="about"
  className="py-24 bg-gradient-to-b from-black/80 via-fuchsia-950/60 to-black/90 border-t border-pink-900/60"
>
  <div className="text-center mb-16 px-6">
    <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-300 to-fuchsia-400 bg-clip-text text-transparent uppercase tracking-wide">
      About McLaren
    </h3>
    <p className="text-pink-100/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
      McLaren is more than just a car manufacturer, it’s a symbol of innovation, 
      artistry, and performance. From the racetrack to the open road, each McLaren 
      is designed with precision engineering and crafted using cutting-edge materials. 
      Our goal is to redefine speed, style, and driving pleasure for enthusiasts worldwide.
    </p>
  </div>

  <div className="flex flex-col md:flex-row items-center justify-center gap-10 px-6 sm:px-10 md:px-20">
    <img
      src="https://img.freepik.com/premium-photo/pink-mclaren-supercar-is-parked-pink-room-with-doors-open_81048-6880.jpg"
      alt="About McLaren"
      className="rounded-3xl w-full md:w-1/2 object-cover shadow-[0_0_50px_rgba(255,105,180,0.3)] hover:shadow-[0_0_70px_rgba(255,105,180,0.5)] transition-all duration-700"
    />
    <div className="w-full md:w-1/2 text-left text-pink-100/90 leading-relaxed">
      <h4 className="text-2xl sm:text-3xl font-semibold mb-4 bg-gradient-to-r from-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
        A Legacy of Speed & Luxury
      </h4>
      <p className="mb-6">
        Since its inception, McLaren has been at the forefront of automotive excellence.
        From Formula 1 heritage to futuristic hypercars, we deliver vehicles that
        balance raw performance with artistic design.
      </p>
      <p>
        Every McLaren is built to ignite passion, whether you're on the racetrack or
        cruising through the city, you’ll feel the heartbeat of innovation with every drive.
      </p>
    </div>
  </div>
</section>

{/* 📞 Contact Section */}
<section
  id="contact"
  className="py-24 bg-gradient-to-b from-black/80 via-pink-950/60 to-black/90 border-t border-pink-900/60 text-center"
>
  <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-300 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent uppercase">
    Contact Us 
  </h3>
  <p className="text-pink-100/80 text-base sm:text-lg mb-12 max-w-xl mx-auto leading-relaxed">
    Have questions or want to experience McLaren up close? 
    Get in touch, our team is ready to help you find your dream car.
  </p>

  <form className="max-w-xl mx-auto bg-black/40 backdrop-blur-md p-8 rounded-3xl shadow-[0_0_40px_rgba(255,105,180,0.3)] border border-pink-800/40">
    <div className="flex flex-col gap-4">
      <input
        type="text"
        placeholder="Your Name"
        className="p-3 rounded-lg bg-black/60 border border-pink-700/40 text-pink-100 focus:ring-2 focus:ring-pink-500 outline-none"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="p-3 rounded-lg bg-black/60 border border-pink-700/40 text-pink-100 focus:ring-2 focus:ring-pink-500 outline-none"
      />
      <textarea
        rows="4"
        placeholder="Your Message"
        className="p-3 rounded-lg bg-black/60 border border-pink-700/40 text-pink-100 focus:ring-2 focus:ring-pink-500 outline-none"
      ></textarea>
      <PrimaryButton
        label="Send Message"
        type="primary"
        onClick={(e) => e.preventDefault()}
        className="w-full mt-4"
      />
    </div>
  </form>
</section>


                {/* 🚘 CTA Section - McLaren Luxury Experience */}
        <section className="w-full border-b bg-black/70 backdrop-blur-lg text-center py-24 px-6 sm:px-10 md:px-20">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-300 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent uppercase">
            Experience the McLaren
          </h3>
          <p className="mb-10 text-base sm:text-lg text-pink-100/80 max-w-2xl mx-auto leading-relaxed">
            Every McLaren is crafted for those who crave more than speed, it’s for those who seek 
            perfection. From the carbon-fiber chassis to aerodynamic artistry, McLaren embodies 
            precision engineering wrapped in pure elegance. Discover the fusion of performance 
            and luxury that defines every masterpiece.
          </p>
          <PrimaryButton
            label="🏁 Discover McLaren Models"
            onClick={handleExplore}
            type="primary"
          />
        </section>


        {/* Footer */}
        <footer className="w-full bg-black/80 text-pink-300/80 text-center py-8 border-t border-pink-800/50 px-4 mt-auto backdrop-blur-md">
          <p className="text-sm sm:text-base">
            © 2025 McLaren Cars. Elegance in Motion.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
