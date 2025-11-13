import React from "react";

const Footer = () => {
  return (
    <footer className="w-full text-gray-200 py-12 px-6 md:px-20 mt-10 ">
      <div className=" flex items-start justify-start gap-10 ">
       
        <div>
          <h2 className="text-xl font-semibold text-white mb-4 ">About</h2>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-pink-400 transition">About Us</a></li>
            <li><a href="#" className="hover:text-pink-400 transition">Contact</a></li>
          </ul>
        </div>

       
        <div>
          <h2 className="text-xl font-semibold text-white mb-4 tracking-wide">Policies</h2>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-purple-400 transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-purple-400 transition">Refund Policy</a></li>
            <li><a href="#" className="hover:text-purple-400 transition">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-purple-400 transition">Terms of Service</a></li>
            <li><a href="#" className="hover:text-purple-400 transition">Contact Us for any Queries</a></li>
          </ul>
        </div>

   
        <div>
          <h2 className="text-xl font-semibold text-white mb-4 tracking-wide">Stay Connected</h2>
          <p className="text-xs mb-3 text-gray-300">Drop your email to get updates & exclusive offers </p>
          <div className="flex items-center bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            <input
              type="email"
              placeholder="Enter your email..."
              className="w-full px-4 py-2 text-sm bg-transparent text-white focus:outline-none placeholder-gray-400"
            />
            <button className=" from-fuchsia-600 via-pink-500 to-orange-500 text-white px-5 py-2 text-sm font-semibold hover:brightness-110 transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-400 text-xs mt-10 border-t border-gray-700 pt-4 tracking-wider">
        © {new Date().getFullYear()} ZIRO9 — Built Different. Worn to Rule
      </div>
    </footer>
  );
};

export default Footer;
