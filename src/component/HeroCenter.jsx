import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react"; 

const HeroCenter = () => {
  const images = [
    "https://images.unsplash.com/photo-1552263998-b44c2e8a34e1?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1724184888115-e76e42f53dcc?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1524678414626-d77fc270b6b9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1635715226585-004fef5a55a4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNsb3RoaW5nJTIwYnJhbmR8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1724184888075-99af09dfa57c?q=80&w=1932&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1561961849-6bb7f5c70fa3?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`cloth-${index}`}
            className={`absolute top-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

    
      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          WEAR YOUR VISION
        </h1>
        <button className="px-9 py-2 bg-transparent hover:border-black border-2 rounded-full text-lg font-semibold transition-all duration-300">
          Shop Now
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <ChevronDown
          size={40}
          className="text-white animate-bounce opacity-80 cursor-pointer"
          onClick={() => {
            window.scrollTo({
              top: window.innerHeight,
              behavior: "smooth",
            });
          }}
        />
      </div>
    </div>
  );
};

export default HeroCenter;
