import React, { useEffect, useRef, useState } from "react";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let mouse = { x: 0, y: 0 };
    let pos = { x: 0, y: 0 };

    const speed = 0.35; // 👈 balanced — fast enough but still smooth

    const move = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const loop = () => {
      pos.x += (mouse.x - pos.x) * speed;
      pos.y += (mouse.y - pos.y) * speed;

      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0)`;
        ringRef.current.style.transform = `translate3d(${pos.x - 10}px, ${pos.y - 10}px, 0)`;
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    window.addEventListener("mousemove", move);

    const addHover = () => setHovered(true);
    const removeHover = () => setHovered(false);

    document.querySelectorAll("a, button, img, input").forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      document.querySelectorAll("a, button, img, input").forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  }, [hovered]);

  return (
    <>

      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-99 pointer-events-none"
        style={{
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          background: hovered
            ? "linear-gradient(135deg, #00fff2, #00b7ff)"
            : "linear-gradient(135deg, #ffffff, #bfbfbf)",
          boxShadow: hovered
            ? "0 0 10px rgba(0,255,255,0.4)"
            : "0 0 4px rgba(255,255,255,0.2)",
          transition: "all 0.18s ease-out",
        }}
      ></div>

      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-99 pointer-events-none"
        style={{
          width: hovered ? "20px" : "18px",
          height: hovered ? "20px" : "18px",
          borderRadius: "50%",
          border: hovered
            ? "1px solid rgba(0,255,255,0.5)"
            : "1px solid rgba(255,255,255,0.25)",
          transition: "all 0.2s ease",
          backdropFilter: "blur(2px)",
          mixBlendMode: "difference",
        }}
      ></div>
    </>
  );
};

export default CustomCursor;
