import React from "react";
import { ShoppingCart, Search, UserRound } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="w-full bg-black text-white py-5 px-8 flex justify-between items-center border-b border-[#00ffff33] shadow-[0_0_20px_#00ffff55]">
      {/* LEFT SIDE LINKS */}
      <ul className="flex gap-8 text-gray-300 text-xs font-medium">
        <li className="hover:text-[#00ffff] cursor-pointer transition-all duration-300">
          Home
        </li>
        <li className="hover:text-[#00ffff] cursor-pointer transition-all duration-300">
          New Arrival
        </li>
        <li className="hover:text-[#00ffff] cursor-pointer transition-all duration-300">
          Contact Us
        </li>
      </ul>

      {/* LOGO */}
      <img
        src="https://ziro9.com/cdn/shop/files/ziro9_logo_ff76e929-8509-41ae-b28b-70ddbee1198d.png?v=1720077327"
        alt="ZIRO9"
        srcSet="https://ziro9.com/cdn/shop/files/ziro9_logo_ff76e929-8509-41ae-b28b-70ddbee1198d.png?v=1720077327&amp;width=540 540w"
        width="120"
        height="120"
        sizes="180px"
        className="header__logo-image"
      />

      {/* RIGHT SIDE ICONS */}
      <div className="flex items-center gap-5">
        <div className="relative cursor-pointer">
          <Search className="w-4 h-4 text-[#00ffff] hover:text-[#00cccc] transition-all duration-300 drop-shadow-[0_0_6px_#00ffff]" />
        </div>

        <div className="relative cursor-pointer">
          <UserRound className="w-4 h-4 text-[#00ffff] hover:text-[#00cccc] transition-all duration-300 drop-shadow-[0_0_6px_#00ffff]" />
        </div>

        <div className="relative cursor-pointer">
          <ShoppingCart className="w-4 h-4 text-[#00ffff] hover:text-[#00cccc] transition-all duration-300 drop-shadow-[0_0_6px_#00ffff]" />
          <span className="absolute -top-2 -right-2 bg-[#00ffff] text-black font-bold text-xs w-5 h-5 flex justify-center items-center rounded-full shadow-[0_0_8px_#00ffff]">
            2
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
