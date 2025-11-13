import React from "react";

const MovingText = () => {
  return (
    <div className="relative w-full overflow-hidden bg-black py-6">
      {/* Moving text container */}
      <div className="flex items-center whitespace-nowrap animate-marquee">
        {Array(8)
          .fill("NEW ARRIVAL")
          .map((text, i) => (
            <span
              key={i}
              className="text-5xl font-bold text-white drop-shadow-[0_0_15px_rgba(0,255,255,0.6)] mx-10 tracking-widest"
            >
              {text}
            </span>
          ))}
      </div>

      {/* Animation keyframes */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default MovingText;
