import { useRef, useState } from "react";

export default function MusicToggle() {
  const ref = useRef();
  const [play, setPlay] = useState(false);

  const toggle = () => {
    if (play) ref.current.pause();
    else ref.current.play();
    setPlay(!play);
  };

  return (
    <>
      <audio ref={ref} loop src="/music.mp3" />
      <button
        onClick={toggle}
        className="fixed bottom-4 right-4 bg-pink-500 text-white px-4 py-2 rounded-full shadow z-50"
      >
        {play ? "Pause Music" : "This song reminds me of you(Play the music)"}
      </button>
    </>
  );
}
