import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import AppStore from "../assets/footer/App Store.png";
import GooglePlay from "../assets/footer/google play.png";
import Logo from "../assets/image-removebg-preview.png";

function Footer() {
  const [showPrivacy, setShowPrivacy] = React.useState(false);

  return (
    <footer className="w-full bg-[#FCDD27] px-6 py-12 md:px-12 md:py-16 lg:px-20 lg:py-20">
      <div className="bg-gradient-to-r from-[#ff7cb7ff] to-[#EC3186] text-white rounded-2xl px-6 py-8 md:px-12 md:py-12">

        {/* Logo + Description */}
        <div className="flex flex-col lg:flex-row  items-center lg:items-start text-center lg:text-left space-y-6 lg:space-y-0">
          <div className="lg:w-1/2 flex flex-col items-center lg:items-start">
            <Link to="/">
              <img
                src={Logo}
                alt="Perkyyy Logo"
                className="w-40 sm:w-52 md:w-60 rounded-2xl mb-4 lg:mb-8"
              />
            </Link>
            <p className="text-white font-bold text-lg sm:text-xl md:text-2xl max-w-xs sm:max-w-md lg:max-w-full">
              Digitizing loyalty, <br />one customer at a time.
            </p>
          </div>

          {/* Footer Links */}
          <div className="lg:w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-6 lg:pt-16 text-center lg:text-left">
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base md:text-4xl font-semibold">
              <li><Link to="/solutions" className="hover:text-orange-100 transition-colors">Solutions</Link></li>
              <li><Link to="/pricing" className="hover:text-orange-100 transition-colors">Pricing</Link></li>
              <li><Link to="/about" className="hover:text-orange-100 transition-colors">About Us</Link></li>
            </ul>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base md:text-4xl font-semibold">
              <li><Link to="/contact" className="hover:text-orange-100 transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-orange-100 transition-colors">FAQ</Link></li>
              <li><Link to="/compliance" className="hover:text-orange-100 transition-colors">Compliance</Link></li>
            </ul>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base md:text-4xl font-semibold">
              <li><button
                onClick={() => setShowPrivacy(true)}
                className="hover:text-orange-100 transition-colors"
              >
                Privacy Policy
              </button></li>
              <li><Link to="/terms" className="hover:text-orange-100 transition-colors">Terms of Service</Link></li>
              <li><Link to="/cookies" className="hover:text-orange-100 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Icons + App Store */}
        <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between mt-8 gap-6">
          {/* Social Icons */}
          <div className="flex gap-4 justify-center">
            <Link to="/linkedin" className="w-12 sm:w-14 h-12 sm:h-14 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition">
              <FaLinkedin className="text-[#0C2661]" size={24} />
            </Link>
            <Link to="/twitter" className="w-12 sm:w-14 h-12 sm:h-14 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition">
              <FaTwitter className="text-[#0C2661]" size={24} />
            </Link>
            <Link to="/instagram" className="w-12 sm:w-14 h-12 sm:h-14 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition">
              <FaInstagram className="text-[#0C2661]" size={24} />
            </Link>
            <Link to="/facebook" className="w-12 sm:w-14 h-12 sm:h-14 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition">
              <FaFacebook className="text-[#0C2661]" size={24} />
            </Link>
          </div>

          {/* App Store Badges */}
          <div className="flex flex-wrap justify-center gap-4 mt-4 lg:mt-0">
            <Link to="/app-store">
              <img
                src={AppStore}
                alt="Download on the App Store"
                className="h-12 sm:h-16 object-contain rounded-lg hover:opacity-90 transition"
              />
            </Link>
            <Link to="/google-play">
              <img
                src={GooglePlay}
                alt="Get it on Google Play"
                className="h-12 sm:h-16 object-contain rounded-lg hover:opacity-90 transition"
              />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center">
          <p className="text-[#0C2661] font-semibold text-sm sm:text-base md:text-lg">
            © 2026 Perkyyy. All rights reserved.
          </p>
        </div>
        {showPrivacy && (
          <div className="fixed inset-0 bg-black/50 z-[999] flex items-center justify-center p-4 ">
            <div className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-6 relative scrollbar-hide">

              {/* Close Button */}
              <button
                onClick={() => setShowPrivacy(false)}
                className="absolute top-4 right-4 text-xl text-black font-bold"
              >
                ✕
              </button>

              <h2 className="text-2xl font-bold mb-4 text-[#EC3186]">
                Privacy Policy
              </h2>

              <p className="text-sm text-gray-500 mb-4">
                Effective Date: April 13, 2026
              </p>

              <div className="space-y-4 text-gray-700 text-sm leading-relaxed">

                <p>
                  Welcome to Perkyyy – Rewards & Loyalty System (“Perkyyy”, “we”, “our”, or “us”).
                  We are committed to protecting your privacy and ensuring transparency in how your information is collected, used, and shared.
                </p>

                <p>
                  This Privacy Policy explains how we handle your data when you use our mobile application, website, and related services.
                </p>

                <h3 className="font-semibold">1. Information We Collect</h3>
                <p><b>a. Personal Information</b><br />Full name, email, mobile number, login credentials</p>
                <p><b>b. Usage Data</b><br />App activity, device info, IP address</p>
                <p><b>c. Transaction Data</b><br />Purchases, rewards, history</p>
                <p><b>d. Optional Data</b><br />Photos, receipts, location</p>

                <h3 className="font-semibold">2. How We Use Your Information</h3>
                <p>
                  Provide services, track rewards, improve experience, send notifications,
                  prevent fraud, and comply with legal obligations.
                </p>

                <h3 className="font-semibold">3. Data Sharing</h3>
                <p>
                  We do not sell your data. Shared only with merchants, service providers, or legal authorities.
                </p>

                <h3 className="font-semibold">4. Data Retention</h3>
                <p>
                  Data is retained only as needed for services, legal compliance, and dispute resolution.
                </p>

                <h3 className="font-semibold">5. Data Security</h3>
                <p>
                  Encryption, secure authentication, and monitoring are used to protect data.
                </p>

                <h3 className="font-semibold">6. Your Rights</h3>
                <p>
                  Access, correct, delete data, or withdraw consent by contacting support@perkyyy.com
                </p>

                <h3 className="font-semibold">7. Children’s Privacy</h3>
                <p>Not intended for users under 13.</p>

                <h3 className="font-semibold">8. Third-Party Services</h3>
                <p>We are not responsible for third-party privacy practices.</p>

                <h3 className="font-semibold">9. Policy Updates</h3>
                <p>We may update this policy anytime.</p>

                <h3 className="font-semibold">10. Contact</h3>
                <p>
                  Email: support@perkyyy.com <br />
                  Location: Unit 9G, One Corporate Place, Cavite, Philippines
                </p>

                <h3 className="font-semibold">11. Consent</h3>
                <p>
                  By using Perkyyy, you agree to this Privacy Policy.
                </p>

              </div>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}

export default Footer;
