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
//     <footer className="
// relative
// overflow-hidden
// bg-gradient-to-br
// from-pink-50
// via-white
// to-blue-50
// px-6
// py-20
// md:px-12
// lg:px-20
// ">
//   {/* Background Glow */}
//   <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 blur-[140px] rounded-full" />
//   <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[140px] rounded-full" />
//     <div
// className="
// relative
// bg-gradient-to-br
// from-pink-500
// via-purple-700
// to-blue-600
// p-[1px]
// rounded-[36px]
// shadow-2xl
// "
// >

// <div
// className="
// relative
// bg-white/95
// backdrop-blur-xl
// rounded-[36px]
// overflow-hidden
// px-8
// py-10
// "
// >

// <div className="absolute -top-20 -right-20 w-64 h-64 bg-pink-400/10 blur-3xl rounded-full"></div>


//         {/* Logo + Description */}
//         <div className="flex flex-col lg:flex-row  items-center lg:items-start text-center lg:text-left space-y-6 lg:space-y-0">
//           <div className="lg:w-1/2 flex flex-col items-center lg:items-start">
//             <Link to="/">
//               <img
//                 src={Logo}
//                 alt="Perkyyy Logo"
//                 className="w-40 sm:w-52 md:w-60 mb-4 lg:mb-8 object-contain"
//               />
//             </Link>
//             <p className="text-gray-500 text-xl leading-8 font-medium">
// Digitizing loyalty,
// <br />
// one customer at a time.
// </p>
//           </div>

//           {/* Footer Links */}
//           <div className="lg:w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-6 lg:pt-16 text-center lg:text-left">
//             <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base md:text-4xl font-semibold">
//               <li><Link to="/solutions" className="hover:text-orange-100 transition-colors">Solutions</Link></li>
//               <li><Link to="/pricing" className="hover:text-orange-100 transition-colors">Pricing</Link></li>
//               <li><Link to="/about" className="hover:text-orange-100 transition-colors">About Us</Link></li>
//             </ul>
//             <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base md:text-4xl font-semibold">
//               <li><Link to="/contact" className="hover:text-orange-100 transition-colors">Contact Us</Link></li>
//               <li><Link to="/faq" className="hover:text-orange-100 transition-colors">FAQ</Link></li>
//               <li><Link to="/compliance" className="hover:text-orange-100 transition-colors">Compliance</Link></li>
//             </ul>
//             <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base md:text-4xl font-semibold">
//               <li><button
//                 onClick={() => setShowPrivacy(true)}
//                 className="hover:text-orange-100 transition-colors"
//               >
//                 Privacy Policy
//               </button></li>
//               <li><Link to="/terms" className="hover:text-orange-100 transition-colors">Terms of Service</Link></li>
//               <li><Link to="/cookies" className="hover:text-orange-100 transition-colors">Cookie Policy</Link></li>
//             </ul>
//           </div>
//         </div>

//         {/* Social Icons + App Store */}
//         <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between mt-8 gap-6">
//           {/* Social Icons */}
//           <div className="flex gap-4 justify-center">
//             <Link to="/linkedin" className="w-12 sm:w-14 h-12 sm:h-14 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition">
//               <FaLinkedin className="text-[#0C2661]" size={24} />
//             </Link>
//             <Link to="/twitter" className="w-12 sm:w-14 h-12 sm:h-14 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition">
//               <FaTwitter className="text-[#0C2661]" size={24} />
//             </Link>
//             <Link to="/instagram" className="w-12 sm:w-14 h-12 sm:h-14 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition">
//               <FaInstagram className="text-[#0C2661]" size={24} />
//             </Link>
//             <Link to="/facebook" className="w-12 sm:w-14 h-12 sm:h-14 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition">
//               <FaFacebook className="text-[#0C2661]" size={24} />
//             </Link>
//           </div>

//           {/* App Store Badges */}
//           <div className="flex flex-wrap justify-center gap-4 mt-4 lg:mt-0">
//             <Link to="/app-store">
//               <img
//                 src={AppStore}
//                 alt="Download on the App Store"
//                 className="h-12 sm:h-16 object-contain rounded-lg hover:opacity-90 transition"
//               />
//             </Link>
//             <Link to="/google-play">
//               <img
//                 src={GooglePlay}
//                 alt="Get it on Google Play"
//                 className="h-12 sm:h-16 object-contain rounded-lg hover:opacity-90 transition"
//               />
//             </Link>
//           </div>
//         </div>

//         {/* Copyright */}
//         <div className="mt-8 text-center">
//           <p className="text-[#0C2661] font-semibold text-sm sm:text-base md:text-lg">
//             © 2026 Perkyyy. All rights reserved.
//           </p>
//         </div>
//         {showPrivacy && (
//           <div className="fixed inset-0 bg-black/50 z-[999] flex items-center justify-center p-4 ">
//             <div className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-6 relative scrollbar-hide">

//               {/* Close Button */}
//               <button
//                 onClick={() => setShowPrivacy(false)}
//                 className="absolute top-4 right-4 text-xl text-black font-bold"
//               >
//                 ✕
//               </button>

//               <h2 className="text-2xl font-bold mb-4 text-[#EC3186]">
//                 Privacy Policy
//               </h2>

//               <p className="text-sm text-gray-500 mb-4">
//                 Effective Date: April 13, 2026
//               </p>

//               <div className="space-y-4 text-gray-700 text-sm leading-relaxed">

//                 <p>
//                   Welcome to Perkyyy – Rewards & Loyalty System (“Perkyyy”, “we”, “our”, or “us”).
//                   We are committed to protecting your privacy and ensuring transparency in how your information is collected, used, and shared.
//                 </p>

//                 <p>
//                   This Privacy Policy explains how we handle your data when you use our mobile application, website, and related services.
//                 </p>

//                 <h3 className="font-semibold">1. Information We Collect</h3>
//                 <p><b>a. Personal Information</b><br />Full name, email, mobile number, login credentials</p>
//                 <p><b>b. Usage Data</b><br />App activity, device info, IP address</p>
//                 <p><b>c. Transaction Data</b><br />Purchases, rewards, history</p>
//                 <p><b>d. Optional Data</b><br />Photos, receipts, location</p>

//                 <h3 className="font-semibold">2. How We Use Your Information</h3>
//                 <p>
//                   Provide services, track rewards, improve experience, send notifications,
//                   prevent fraud, and comply with legal obligations.
//                 </p>

//                 <h3 className="font-semibold">3. Data Sharing</h3>
//                 <p>
//                   We do not sell your data. Shared only with merchants, service providers, or legal authorities.
//                 </p>

//                 <h3 className="font-semibold">4. Data Retention</h3>
//                 <p>
//                   Data is retained only as needed for services, legal compliance, and dispute resolution.
//                 </p>

//                 <h3 className="font-semibold">5. Data Security</h3>
//                 <p>
//                   Encryption, secure authentication, and monitoring are used to protect data.
//                 </p>

//                 <h3 className="font-semibold">6. Your Rights</h3>
//                 <p>
//                   Access, correct, delete data, or withdraw consent by contacting support@perkyyy.com
//                 </p>

//                 <h3 className="font-semibold">7. Children’s Privacy</h3>
//                 <p>Not intended for users under 13.</p>

//                 <h3 className="font-semibold">8. Third-Party Services</h3>
//                 <p>We are not responsible for third-party privacy practices.</p>

//                 <h3 className="font-semibold">9. Policy Updates</h3>
//                 <p>We may update this policy anytime.</p>

//                 <h3 className="font-semibold">10. Contact</h3>
//                 <p>
//                   Email: support@perkyyy.com <br />
//                   Location: Unit 9G, One Corporate Place, Cavite, Philippines
//                 </p>

//                 <h3 className="font-semibold">11. Consent</h3>
//                 <p>
//                   By using Perkyyy, you agree to this Privacy Policy.
//                 </p>

//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//       </div>
//     </footer>
<footer className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-blue-50 px-6 py-20 md:px-12 lg:px-20">

  {/* Background Glow */}
  <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 blur-[140px] rounded-full" />
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[140px] rounded-full" />

  <div className="max-w-8xl mx-auto">

    {/* Gradient Border */}
    <div
      className="
      bg-gradient-to-br
      from-pink-500
      via-purple-700
      to-blue-600
      p-[1px]
      rounded-[36px]
      shadow-2xl
      "
    >

      {/* Glass Card */}
      <div
        className="
        relative
        bg-white/95
        backdrop-blur-xl
        rounded-[36px]
        overflow-hidden
        px-8
        py-10
        "
      >

        {/* Glow */}
        <div className="absolute -top-16 -left-16 w-64 h-64 bg-pink-400/10 blur-[110px] rounded-full"></div>
        <div className="absolute -bottom-20 -right-16 w-72 h-72 bg-blue-400/10 blur-[120px] rounded-full"></div>

        {/* ================= TOP ================= */}

        <div className="relative flex flex-col lg:flex-row gap-14">

          {/* LEFT */}

          <div className="lg:w-[35%]">

            <Link to="/">
              <img
                src={Logo}
                alt="Perkyyy Logo"
                className="w-56 object-contain"
              />
            </Link>

            <p className="mt-8 text-lg leading-8 text-gray-500 max-w-md">
              Digitizing loyalty one customer at a time.
              Empowering businesses with smart loyalty,
              rewards and customer engagement.
            </p>

          </div>

          {/* RIGHT */}

          <div className="lg:flex-1 grid md:grid-cols-3 gap-10">

            {/* Product */}

            <div>

              <h3 className="text-xl font-bold text-[#1e1b4b] mb-5">
                Product
              </h3>

              <ul className="space-y-4 text-gray-500">

                <li>
                  <Link
                    to="/solutions"
                    className="hover:text-[#EC3186] transition"
                  >
                    Solutions
                  </Link>
                </li>

                <li>
                  <Link
                    to="/pricing"
                    className="hover:text-[#EC3186] transition"
                  >
                    Pricing
                  </Link>
                </li>

                <li>
                  <Link
                    to="/about"
                    className="hover:text-[#EC3186] transition"
                  >
                    About Us
                  </Link>
                </li>

              </ul>

            </div>

            {/* Company */}

            <div>

              <h3 className="text-xl font-bold text-[#1e1b4b] mb-5">
                Company
              </h3>

              <ul className="space-y-4 text-gray-500">

                <li>
                  <Link
                    to="/contact"
                    className="hover:text-[#EC3186] transition"
                  >
                    Contact
                  </Link>
                </li>

                <li>
                  <Link
                    to="/faq"
                    className="hover:text-[#EC3186] transition"
                  >
                    FAQ
                  </Link>
                </li>

                <li>
                  <Link
                    to="/compliance"
                    className="hover:text-[#EC3186] transition"
                  >
                    Compliance
                  </Link>
                </li>

              </ul>

            </div>

            {/* Legal */}

            <div>

              <h3 className="text-xl font-bold text-[#1e1b4b] mb-5">
                Legal
              </h3>

              <ul className="space-y-4 text-gray-500">

                <li>

                  <button
                    onClick={() => setShowPrivacy(true)}
                    className="hover:text-[#EC3186] transition"
                  >
                    Privacy Policy
                  </button>

                </li>

                <li>

                  <Link
                    to="/terms"
                    className="hover:text-[#EC3186] transition"
                  >
                    Terms of Service
                  </Link>

                </li>

                <li>

                  <Link
                    to="/cookies"
                    className="hover:text-[#EC3186] transition"
                  >
                    Cookie Policy
                  </Link>

                </li>

              </ul>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="my-4 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>

        {/* ================= Bottom ================= */}

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

          {/* Social */}

          <div className="flex gap-4">

            {[
              {
                icon: <FaLinkedin className="w-8 h-8"/>,
                link: "/linkedin",
              },
              {
                icon: <FaTwitter className="w-8 h-8"/>,
                link: "/twitter",
              },
              {
                icon: <FaInstagram className="w-8 h-8"/>,
                link: "/instagram",
              },
              {
                icon: <FaFacebook className="w-8 h-8"/>,
                link: "/facebook",
              },
            ].map((item, index) => (

              <Link
                key={index}
                to={item.link}
                className="
                w-12
                h-12
                rounded-2xl
                bg-gradient-to-br
                from-pink-500
                via-purple-700
                to-blue-600
                flex
                items-center
                justify-center
                text-white
                shadow-lg
                hover:scale-110
                transition-all
                duration-300
                "
              >
                {item.icon}
              </Link>

            ))}

          </div>

          {/* Store Buttons */}

          <div className="flex gap-5 flex-wrap justify-center">

            <Link
              to="/app-store"
              className="
              bg-white
              rounded-2xl
              shadow-lg
              hover:shadow-xl
              hover:scale-105
              transition
              
              "
            >
              <img
                src={AppStore}
                className="h-14 object-contain"
                alt=""
              />
            </Link>

            <Link
              to="/google-play"
              className="
              bg-white
              rounded-2xl
              shadow-lg
              hover:shadow-xl
              hover:scale-105
              transition
             
              "
            >
              <img
                src={GooglePlay}
                className="h-14 object-contain"
                alt=""
              />
            </Link>

          </div>

        </div>

        

        {/* Divider */}

        <div className="mt-4 pt-8 border-t border-purple-100">

          <p className="text-center text-gray-500">

            © 2026
            <span className="font-semibold text-[#1e1b4b]">
              {" "}Perkyyy
            </span>

            . All Rights Reserved.

          </p>

        </div>

      </div>

    </div>
{showPrivacy && (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-center justify-center p-6">

    {/* Gradient Border */}
    <div
      className="
      bg-gradient-to-br
      from-pink-500
      via-purple-700
      to-blue-600
      p-[1px]
      rounded-[32px]
      w-full
      max-w-4xl
      shadow-2xl
      "
    >

      {/* Glass Card */}
      <div
        className="
        relative
        bg-white/95
        backdrop-blur-xl
        rounded-[32px]
        max-h-[90vh]
        overflow-y-auto
        p-8
        scrollbar-hide
        "
      >

        {/* Glow */}
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-pink-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-blue-400/10 rounded-full blur-3xl"></div>

        {/* Close Button */}

        <button
          onClick={() => setShowPrivacy(false)}
          className="
          absolute
          top-6
          right-6
          w-10
          h-10
          rounded-xl
          bg-gradient-to-br
          from-pink-500
          via-purple-700
          to-blue-600
          text-white
          flex
          items-center
          justify-center
          shadow-lg
          hover:scale-110
          transition
          "
        >
          ✕
        </button>

        {/* Badge */}

        <span
          className="
          inline-flex
          px-4
          py-2
          rounded-full
          bg-gradient-to-r
          from-pink-100
          via-purple-100
          to-blue-100
          text-[#EC3186]
          font-semibold
          text-sm
          "
        >
          Legal Information
        </span>

        {/* Title */}

        <h2
          className="
          mt-5
          text-4xl
          font-bold
          bg-gradient-to-r
          from-pink-500
          via-purple-700
          to-blue-600
          bg-clip-text
          text-transparent
          "
        >
          Privacy Policy
        </h2>

        <p className="mt-2 text-gray-500">
          Effective Date: April 13, 2026
        </p>

        {/* Content */}

        <div className="mt-8 space-y-8 text-gray-600 leading-8">

          <div>
            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-3">
              Welcome
            </h3>

            <p>
              Welcome to Perkyyy – Rewards & Loyalty System.
              We are committed to protecting your privacy and
              ensuring transparency in how your information
              is collected, used, and stored.
            </p>
          </div>

          <div>

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-3">
              1. Information We Collect
            </h3>

            <ul className="list-disc pl-6 space-y-2">

              <li>Full name, email and phone number</li>

              <li>Account login credentials</li>

              <li>Device and usage information</li>

              <li>Reward transactions and purchases</li>

              <li>Optional uploads such as photos or receipts</li>

            </ul>

          </div>

          <div>

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-3">
              2. How We Use Your Information
            </h3>

            <p>
              We use your information to provide loyalty services,
              process rewards, improve customer experience,
              send notifications, prevent fraud,
              and comply with legal requirements.
            </p>

          </div>

          <div>

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-3">
              3. Data Sharing
            </h3>

            <p>
              We never sell personal information.
              Data is shared only with participating merchants,
              trusted service providers,
              or government authorities when legally required.
            </p>

          </div>

          <div>

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-3">
              4. Data Retention
            </h3>

            <p>
              Information is stored only for as long as necessary
              to provide our services and satisfy legal obligations.
            </p>

          </div>

          <div>

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-3">
              5. Security
            </h3>

            <p>
              Perkyyy protects your data using encrypted
              communication, secure authentication,
              and continuous security monitoring.
            </p>

          </div>

          <div>

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-3">
              6. Your Rights
            </h3>

            <p>
              You may request access, correction,
              deletion of your information,
              or withdraw your consent by contacting us.
            </p>

          </div>

          <div>

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-3">
              7. Children's Privacy
            </h3>

            <p>
              Our platform is not intended for users
              under 13 years of age.
            </p>

          </div>

          <div>

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-3">
              8. Third-Party Services
            </h3>

            <p>
              Third-party integrations operate under
              their own privacy policies.
            </p>

          </div>

          <div>

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-3">
              9. Policy Updates
            </h3>

            <p>
              This Privacy Policy may be updated periodically.
              Continued use of Perkyyy means you accept
              any revisions.
            </p>

          </div>

          <div>

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-3">
              10. Contact
            </h3>

            <p>

              Email:
              <span className="font-semibold text-[#EC3186]">
                {" "}support@perkyyy.com
              </span>

              <br />

              Unit 9G,
              One Corporate Place,
              Cavite,
              Philippines

            </p>

          </div>

        </div>

        {/* Bottom Button */}

        <div className="mt-10 flex justify-end">

          <button
            onClick={() => setShowPrivacy(false)}
            className="
            px-8
            py-3
            rounded-2xl
            bg-gradient-to-r
            from-pink-500
            via-purple-700
            to-blue-600
            text-white
            font-semibold
            shadow-lg
            hover:scale-105
            transition-all
            "
          >
            Close
          </button>

        </div>

      </div>

    </div>

  </div>
)}
  </div>
</footer>
  );
}

export default Footer;
