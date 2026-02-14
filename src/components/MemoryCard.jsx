import { useEffect, useState } from "react";

export default function MemoryCard({ images = [], text }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 2000);

    return () => clearInterval(id);
  }, [images.length]);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden w-[320px] h-90 hover:scale-105 transition">
      <div className="w-full h-62.5">
        <img src={images[index]} className="w-full h-full object-cover" />
      </div>

      <div className="p-4 text-center">{text}</div>
    </div>
  );
}
