import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto  px-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Social Links */}
          <div className="space-y-4">
            <h2>
              <img
                src="https://purepng.com/public/uploads/large/purepng.com-ice-creamice-creamcreamfrozensweet-1411527617895aiuhx.png"
                alt="Logo"
                className="h-auto w-40"
              />
            </h2>
            <div>
              <h2 className="text-2xl font-bold">RollAura</h2>
            </div>

            <p className="text-sm leading-relaxed">
              Connecting adventurers with expert guides for unforgettable
              experiences around the world.
            </p>
            <div className="flex gap-4">
              <a
                href="#!"
                className="text-gray-400 hover:text-white transition-colors"
              >
                {/* <FontAwesomeIcon icon={faFacebook} /> */}
              </a>
              <a
                href="#!"
                className="text-gray-400 hover:text-white transition-colors"
              >
                {/* <FontAwesomeIcon icon={faTwitter} /> */}
              </a>
              <a
                href="#!"
                className="text-gray-400 hover:text-white transition-colors"
              >
                {/* <FontAwesomeIcon icon={faInstagram} /> */}
              </a>
              <a
                href="#!"
                className="text-gray-400 hover:text-white transition-colors"
              >
                {/* <FontAwesomeIcon icon={faYoutube} /> */}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#!"
                  className="text-sm hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#!"
                  className="text-sm hover:text-white transition-colors"
                >
                  Find Best flavours
                </a>
              </li>
              <li>
                <a
                  href="#!"
                  className="text-sm hover:text-white transition-colors"
                >
                  Destinations
                </a>
              </li>
              <li>
                <a
                  href="#!"
                  className="text-sm hover:text-white transition-colors"
                >
                  Taste Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-white text-lg font-semibold">Support</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#!"
                  className="text-sm hover:text-white transition-colors"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#!"
                  className="text-sm hover:text-white transition-colors"
                >
                  Safety Guidelines
                </a>
              </li>
              <li>
                <a
                  href="#!"
                  className="text-sm hover:text-white transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#!"
                  className="text-sm hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="space-y-4">
            <h4 className="text-white text-lg font-semibold">Contact Us</h4>
            <p className="text-sm">
              {/* <FontAwesomeIcon icon={faEnvelope} className="mr-2" /> */}
              support@rollaura.com
            </p>
            <button className="bg-orange-600 hover:bg-orange-700 text-white font-medium px-6 py-2 rounded-lg transition-colors">
              <Link to="/menu">Explore new taste</Link>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
