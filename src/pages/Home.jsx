import Countdown from "../components/Countdown";
import Slideshow from "../components/Slideshow";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="
      min-h-screen
      flex flex-col items-center justify-center
      gap-8
      bg-rose-50
      px-6
      text-center
      relative
      z-10
    "
    >
      {/* Main Image */}
      <img
        src="/p11.jpg"
        className=" p-2
          w-64 md:w-80
          rounded-2xl
          shadow-xl
          object-cover
        "
      />

      {/* Title */}
      <h1
        className="text-4xl md:text-5xl text-rose-700"
        style={{ fontFamily: "Playfair Display" }}
      >
        Happy Valentine Day ❤️
      </h1>

      {/* Soft subtitle */}
      <p className="text-rose-500 text-lg italic">
        On this Valentine’s Day, I just want you to know how deeply grateful I
        am to have you in my life. Being around you gives me a kind of peace and
        safety I never knew I needed so much. Your presence alone makes my days
        feel lighter and my worries feel smaller. With you, life simply feels
        better. I feel incredibly lucky to be loved by you and to love you in
        return. You understand me in ways no one else does, and the comfort I
        feel when I’m with you is something I treasure every single day. I don’t
        just appreciate what you do for me — I appreciate who you are. Every
        memory we’ve created together — the talks, the laughs, the small silly
        moments, and even the quiet times — mean more to me than I can fully
        express. Those moments are truly some of the best parts of my life, and
        I carry them in my heart all the time. I look forward to making so many
        more with you. Thank you for being my safe place, my happiness, and
        someone I can always count on. I feel so fortunate that my journey is
        shared with you.
      </p>

      {/* Countdown */}
      <Countdown />

      {/* Slideshow */}
      <div className="w-full flex justify-center">
        <div className="w-[320px] md:w-105">
          <Slideshow />
        </div>
      </div>

      {/* Button */}
      <Link to="/memories">
        <button
          className="
            bg-rose-500
            text-white
            px-8 py-3
            rounded-xl
            hover:bg-rose-600
            hover:scale-105
            transition
          "
          style={{ fontFamily: "Playfair Display" }}
        >
          View Memories
        </button>
      </Link>
    </div>
  );
}
