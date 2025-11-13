import React from "react";

const ExploreButton = () => {
  return (
    <button
      className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#7808d0] px-4 py-2 font-semibold text-white transition-colors duration-300 hover:bg-black"
    >

      <span className="relative grid h-[25px] w-[25px]  place-items-center rounded-full bg-white text-[#7808d0] overflow-hidden">

        <svg
          viewBox="0 0 14 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute w-3 text-current transition-transform duration-300 ease-in-out group-hover:translate-x-[150%] group-hover:-translate-y-[150%]"
        >
          <path
            d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
            fill="currentColor"
          ></path>
        </svg>
        <svg
          viewBox="0 0 14 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute w-3 text-current transition-transform duration-300 ease-in-out delay-100 translate-x-[-150%] translate-y-[150%] group-hover:translate-x-0 group-hover:translate-y-0"
        >
          <path
            d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
            fill="currentColor"
          ></path>
        </svg>
      </span>
      <span className="whitespace-nowrap">Explore All</span>
    </button>
  );
};

export default ExploreButton;
