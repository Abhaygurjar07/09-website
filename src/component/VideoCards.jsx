import React from "react";



const VideoCards = () => {
  return (
    <div className="w-full h-[60vh] mt-10 flex items-center justify-center gap-2 px-2">
      <div className="w-[32vh] h-[58vh]  rounded-xl overflow-hidden">
        <video
           src="https://cdn.storista.io/stories/clips/8G3gjrzKdg2nhfPGjrxiPUk7XTx702Cz4KO6lwl3AcP8.mp4"
           autoPlay
           muted
           loop
           playsInline
          className="w-full h-full rounded-xl  object-cover bg-center"
          preload="auto"
       />

      </div>

      <div className="w-[32vh] h-[58vh]  rounded-xl overflow-hidden">
        <video
          className="h-full w-full object-cover bg-center"
          autoPlay
          muted
          loop
          src="https://cdn.storista.io/stories/clips/5QHwMsKtbGJSGXgG9K8T4AHIKl5wqixS4M65o016MSi8.mp4"
        />
      </div>

      <div className="w-[32vh] h-[58vh]  rounded-xl">
        <video className="h-full w-full object-cover bg-center rounded-xl" autoPlay muted loop src="https://cdn.storista.io/stories/clips/K9q8jE8Npd44PjEKcDa8027ErBeHAu1QFD00VRizxe3e8.mp4"></video>
      </div>
      <div className="w-[32vh] h-[58vh]  rounded-xl">
        <video className="h-full w-full object-cover bg-center rounded-xl" autoPlay muted loop  src="https://cdn.storista.io/stories/clips/02vE7Z7r2oqq02ih01FHYMdy6uTW008202xSXTBelzjLGN00s.mp4"></video>
      </div>
      <div className="w-[32vh] h-[58vh]  rounded-xl">
        <video className="h-full w-full object-cover bg-center rounded-xl" autoPlay muted loop src="https://cdn.storista.io/stories/clips/Kxa0101yZOyNFM4b00YRuvh3qMrm9SHEpl00LPfiZkUfQ48.mp4"></video>
      </div>
       <div className="w-[32vh] h-[58vh]  rounded-xl">
        <video className="h-full w-full object-cover bg-center rounded-xl" autoPlay muted loop src="https://cdn.storista.io/stories/clips/UC5tFZQLnLedyzvwlFmEa00OsKbsyyQpX01ITXQwxsnYY.mp4"></video>
      </div>
    </div>
  );
};

export default VideoCards;
