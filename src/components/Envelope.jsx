import { useState } from "react";

export default function Envelope({ onOpen }) {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(true);
    setTimeout(() => onOpen?.(), 600);
  };

  return (
    <div
      onClick={handleClick}
      className="relative w-72 h-48 cursor-pointer select-none group"
    >
      {/* Envelope Body */}
      <div
        className="
        absolute inset-0
        bg-gradient-to-br from-pink-400 to-rose-500
        rounded-md
        shadow-2xl
      "
      />

      {/* Envelope Bottom Triangle */}
      <div
        className="
        absolute bottom-0 left-0 right-0
        h-1/2
        bg-pink-300
        clip-envelope-bottom
      "
      />

      {/* Envelope Flap */}
      <div
        className={`
        absolute top-0 left-0 right-0
        h-1/2
        bg-pink-600
        origin-top
        clip-envelope-top
        transition-transform duration-700
        ${open ? "-rotate-180" : "group-hover:-rotate-12"}
      `}
      />

      {/* Seal */}
      <div
        className="
        absolute left-1/2 top-1/2
        -translate-x-1/2 -translate-y-1/2
        z-10
        w-12 h-12
        bg-white
        rounded-full
        flex items-center justify-center
        shadow-lg
        text-xl
      "
      >
        ❤️
      </div>

      {/* Text */}
      <div
        className="
        absolute bottom-3 w-full text-center
        text-white font-semibold tracking-wide
      "
      >
        Open Letter
      </div>
    </div>
  );
}
