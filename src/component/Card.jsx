import React from "react";

const Card = () => {
  return (
    <div className="w-full h-full">
      <div className="flex flex-wrap justify-center gap-5 mt-5">

       
        <div className="flex flex-col items-center">
          <div className="relative w-[55vh] h-[90vh] overflow-hidden group rounded">
            <button className="absolute top-4 left-4 text-xs bg-red-500 text-white px-1.5 py-0.5 rounded tracking-widest shadow-lg z-20 uppercase">
              sold out
            </button>

      
            <img
              src="https://ziro9.com/cdn/shop/files/9_70c6f3a9-6d69-4bd3-b761-1b3955ea39b3.jpg?v=1737706676&width=800"
              alt="back"
              className="absolute inset-0 w-full h-full object-cover"
            />

        
            <img
              src="https://ziro9.com/cdn/shop/files/10_38b57fe4-6a29-4f64-bad2-e1be093b3430.jpg?v=1737706676&width=800"
              alt="front"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out group-hover:opacity-0"
            />
          </div>

          <div className="text-center mt-4">
            <h1 className="text-sm font-extrabold text-white tracking-wide">
              Rust Rebellion Hoodie
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              <span className="text-gray-600">Rs. 1,299.00</span>
            </p>
          </div>
        </div>

      
        <div className="flex flex-col items-center">
          <div className="relative w-[55vh] h-[90vh] overflow-hidden group rounded">
            <button className="absolute top-4 left-4 text-xs bg-red-500 text-white px-1.5 py-0.5 rounded tracking-widest shadow-lg z-20 uppercase">
              sold out
            </button>

            <img
              src="https://ziro9.com/cdn/shop/files/4_8ffc4d51-b023-48b5-9bb5-4087838dcf2d.jpg?v=1738072328&width=800"
              alt="back"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <img
              src="https://ziro9.com/cdn/shop/files/1_b16e484d-3b0d-4d66-b4b4-082956ffef82.jpg?v=1738072304&width=800"
              alt="front"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out group-hover:opacity-0"
            />
          </div>

          <div className="text-center mt-4">
            <h1 className="text-sm font-extrabold text-white tracking-wide">
              Alpha Roar Sweatshirt
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              <span className="text-gray-600">Rs. 1,299.00</span>
            </p>
          </div>
        </div>

       
        <div className="flex flex-col items-center">
          <div className="relative w-[55vh] h-[90vh] overflow-hidden group rounded">
            <button className="absolute top-4 left-4 text-xs bg-red-500 text-white px-1.5 py-0.5 rounded tracking-widest shadow-lg z-20 uppercase">
              sold out
            </button>

            <img
              src="https://ziro9.com/cdn/shop/files/24_980d75b6-55e9-4cad-810f-5a4a96b6cbfc.jpg?v=1737957913&width=800"
              alt="back"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <img
              src="https://ziro9.com/cdn/shop/files/17_9d31287a-b400-4c5f-a96b-894b7c95e5cd.jpg?v=1737957913&width=800"
              alt="front"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out group-hover:opacity-0"
            />
          </div>

          <div className="text-center mt-4">
            <h1 className="text-sm font-extrabold text-white tracking-wide">
              Skull Fang Sweatshirt
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              <span className="text-gray-600">Rs. 1,299.00</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Card;
