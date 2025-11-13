import React from "react";

const PerfumeShowcase = () => {
  return (
    <div className="w-full min-h-max bg-gradient-to-blue mt-20 from-[#0a0a0a] via-[#111827] to-[#1e1e1e] flex flex-col items-center justify-center gap-20">
      
  
      <div className="w-full flex flex-col md:flex-row items-center justify-center gap-12 px-10">
       
        <div className="flex-1 flex items-center justify-center">
          <div className="relative group">
            <div className="absolute   rounded-3xl blur opacity-40 group-hover:opacity-70 transition duration-700"></div>
            <img
              src="https://images.unsplash.com/photo-1724157073080-fcffb8d6c956?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fDNkJTIwcGVyZnVtZSUyMGJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
              alt="Perfume Bottle"
              className="relative h-[70vh] object-contain rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.1)] transition duration-100"
            />
            <img
              src="https://images.unsplash.com/photo-1720423738890-37689a6f6b95?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fDNkJTIwcGVyZnVtZSUyMGJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
              alt="Perfume 2 Back"
              className="absolute inset-0 h-[70vh] object-cover rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
            />
          </div>
        </div>

       
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-white text-7xl md:text-9xl font-extrabold tracking-widest">
            MAFIA
          </h1>
          <p className="text-gray-300 mt-4 text-lg leading-relaxed text-start">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam id
            provident exercitationem nesciunt. Est dolores animi temporibus
            expedita laudantium distinctio?
          </p>

        
          <button
            className="mt-6 px-6 py-3 bg-gradient-to-red  text-white font-semibold rounded-xl
               transition-all duration-500 ease-in-out
              hover:shadow-[0_0_30px_rgba(255,180,50,0.9)]"
          >
            Explore Now
          </button>
        </div>
      </div>

  
      <div className="w-full flex flex-col md:flex-row-reverse items-center justify-center gap-12 px-10 m-5">
    
        <div className="flex-1 flex items-center justify-center">
          <div className="relative group">
            <div className="absolute  rounded-3xl blur opacity-40 group-hover:opacity-70 transition duration-700"></div>

            
            <img
              src="https://media.istockphoto.com/id/2171007594/photo/luxury-perfume-bottle-mockup-with-spheres-3d-illustration-render.jpg?s=612x612&w=0&k=20&c=fRhIFMIZjHFjyztntCfRkCfLRGLHBCAwgAB18kPiON8="
              alt="Perfume 2 Front"
              className="relative h-[70vh] object-contain rounded-2xl transition-opacity duration-700 group-hover:opacity-0"
            />

           
            <img
              src="https://images.unsplash.com/photo-1746958620331-49df32d509d7?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=600"
              alt="Perfume 2 Back"
              className="absolute inset-0 h-[70vh] object-cover rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
            />
          </div>
        </div>

        
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-white text-7xl md:text-8xl font-extrabold tracking-widest">
            MILLINARS
          </h1>
          <p className="text-gray-300 mt-4 text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum unde
            porro quasi distinctio voluptatum doloribus assumenda dicta, qui
            fugiat illum eos pariatur corporis.
          </p>

        
          <button
            className="mt-6 px-6 py-3  from-[#00CFFF] to-[#0077FF] text-white font-semibold rounded-xl
               transition-all duration-500 ease-in-out
              hover:shadow-[0_0_30px_rgba(100,200,255,0.6)]"
          >
            Discover More
          </button>
        </div>
      </div>
    </div>
  );
};

export default PerfumeShowcase;
