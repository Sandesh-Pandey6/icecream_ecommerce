import { useState, useEffect } from "react";
import {
  Twitter,
  Facebook,
  Linkedin,
  Instagram,
  ChevronUp,
} from "lucide-react";
import iceCream1Gif from "./images/ice-cream1.gif";
import TeamCard from "./Teamcard";
import { teamMembers } from "./Teamdata";

const AboutUs = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // const teamMembers = [
  //   { name: "Chilly Charlie", role: "Master Ice Cream Artisan", image: "👨‍🍳" },
  //   { name: "Frosty Fiona", role: "Frozen Dessert Connoisseur", image: "👩‍🍳" },
  //   { name: "Coolhand Caleb", role: "Chief Ice Cream Curator", image: "👨‍🍳" },
  //   { name: "Churner Chuck", role: "Frozen Delights Designer", image: "👨‍🍳" },
  // ];

  const missions = [
    "Locally Sourced Ingredients",
    "Handcrafted in Small Batches",
    "Innovative Flavors",
    "Sustainability",
    "Dairy-Free & Vegan Options",
    "Artisanal Craftsmanship",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <div
        className="relative h-96 bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521017432531-fbd92d768814')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">About Us</h1>

          <div className="flex items-center text-lg">
            <a
              href="/home"
              className="hover:underline transition-all duration-300"
            >
              Home
            </a>
            <span className="mx-3">•</span>
            <span>About Section</span>
          </div>
        </div>
      </div>

      {/* Main Title */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 transition-all duration-500 hover:text-purple-600">
            Traditional & Delicious Ice Cream Since 1950
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>

        {/* Story and Mission Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {/* Our Story */}
          <div className="bg-white rounded-3xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Story</h3>
            <h4 className="text-lg text-gray-600 mb-4 italic">
              At RollAura, we believe that ice cream is more than just a
              dessert—it's an experience.
            </h4>
            <p className="text-gray-700 leading-relaxed">
              From our humble beginnings in a small town, we've grown into a
              beloved brand that combines premium ingredients, innovative
              flavors, and a passion for crafting the perfect scoop. Whether
              it's a classic favorite or a daring new creation, our ice cream
              reflects the love and dedication we put into each batch.
            </p>
          </div>

          {/* Center Image */}
          <div className="relative group">
            <div className=" rounded-3xl overflow-hidden shadow-xl h-full transform group-hover:scale-105">
              <div
                className="absolute inset-0 flex items-center justify-center text-9xl bg-no-repeat bg-cover bg-center "
                style={{ backgroundImage: `url(${iceCream1Gif})` }}
              >
                {/* <img
                  src={iceCream1Gif}
                  alt="Ice Cream"
                  className="w-48 h-48 object-contain"
                ></img> */}
              </div>
              {/* <div className="absolute inset-0 bg-gradient-to-t from-purple-500 to-transparent opacity-20"></div> */}
            </div>
          </div>

          {/* Our Mission */}
          <div className="bg-white rounded-3xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Our Mission
            </h3>
            <p className="text-gray-700 mb-6">
              Our mission is simple: to bring joy and sweetness into every
              moment.
            </p>
            <div className="space-y-3">
              {missions.map((mission, index) => (
                <div
                  key={index}
                  className="flex items-start transform transition-all duration-500 hover:translate-x-2"
                >
                  <span className="text-green-500 mr-3 text-xl">✓</span>
                  <span className="text-gray-600 text-sm">{mission}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-gradient-to-r from-pink-300 via-yellow-200 to-blue-300 rounded-3xl p-12 mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12 text-center">
            Experienced & Most Famous Ice Cream Chefs
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <TeamCard key={index} member={member} />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
          <a href="#" className="inline-block mb-6 group">
            <h1 className="text-4xl md:text-5xl font-bold">
              <span className="text-purple-600">Roll</span>
              <span className="text-gray-800 group-hover:text-pink-500 transition-colors duration-300">
                Aura
              </span>
            </h1>
          </a>

          <div className="flex justify-center space-x-4 mb-8">
            {[Twitter, Facebook, Linkedin, Instagram].map((Icon, index) => (
              <button
                key={index}
                className="w-12 h-12 rounded-full border-2 border-gray-300 text-gray-600 flex items-center justify-center hover:border-purple-500 hover:text-purple-500 hover:-translate-y-2 transition-all duration-300"
              >
                <Icon size={20} />
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-4 max-w-3xl mx-auto">
            <div className="md:border-r border-gray-200">
              <h5 className="font-bold text-gray-800 mb-3">Get In Touch</h5>
              <p className="text-gray-600 mb-1">123 Street, Kathmandu, Nepal</p>
              <p className="text-gray-600">9887653412</p>
            </div>
            <div>
              <h5 className="font-bold text-gray-800 mb-3">Opening Hours</h5>
              <p className="text-gray-600 mb-1">Mon – Sat, 8AM – 5PM</p>
              <p className="text-gray-600">Sunday: Closed</p>
            </div>
          </div>

          <p className="text-gray-600 text-sm">
            ©{" "}
            <a
              href="#"
              className="text-purple-600 hover:text-pink-500 transition-colors duration-300"
            >
              Domain
            </a>
            . All Rights Reserved RollAura
          </p>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-14 h-14 bg-purple-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-pink-500 transition-all duration-300 transform hover:scale-110 z-50 animate-bounce"
        >
          <ChevronUp size={24} />
        </button>
      )}
    </div>
  );
};

export default AboutUs;
