import { useEffect, useState } from "react";

export default function Slideshow() {
  const images = ["/p8.jpg", "/p10.jpg", "/p6.jpg", "/p11.jpg", "/p12.jpg"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 2500);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-full flex justify-center items-center">
      <img
        src={images[index]}
        className="
        w-full
        h-65
        object-cover
        rounded-xl
        shadow-lg
      "
      />
    </div>
  );
}
