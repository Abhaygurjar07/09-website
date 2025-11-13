import React from "react";

const Text = () => {
  return (
    <div className="text-white mt-10">
      <h1 className="text-2xl font-bold text-center">
        Built Different. Worn to Rule.
      </h1>

      <p className="text-sm text-center mt-2">
        ZIRO9 T-shirts aren’t trends—they’re power moves. <br />
        For the ones who lead, not follow. This drop? It’s for the legacy-makers.
      </p>

  
      <div className="flex justify-end px-8 mt-5">
        <button
          className="relative text-[18px] font-extrabold uppercase text-[#e1e1e1]
          transition-colors duration-300 ease-out hover:text-white
          after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0
          after:bg-white after:transition-all after:duration-300 after:ease-out
          hover:after:w-full hover:after:left-0 after:content-['']"
        >
          VISIT ALL
        </button>
      </div>
    </div>
  );
};

export default Text;
