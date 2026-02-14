import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const loc = useLocation();

  const linkStyle = (path) =>
    `relative px-4 py-2 transition duration-300 
     hover:scale-110 hover:text-pink-200
     ${loc.pathname === path ? "text-white" : "text-white/80"}`;

  return (
    <nav
      className="
      sticky top-0 z-50
      backdrop-blur-md
      bg-linear-to-r from-pink-500/80 via-rose-400/80 to-pink-600/80
      shadow-lg
    "
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div
          className="text-2xl md:text-3xl text-white tracking-wide"
          style={{ fontFamily: "Playfair Display" }}
        >
          Saya
        </div>

        {/* Links */}
        <div
          className="flex gap-6 text-lg font-medium"
          style={{ fontFamily: "Playfair Display" }}
        >
          <Link to="/" className={linkStyle("/")}>
            Home
          </Link>
          <Link to="/memories" className={linkStyle("/memories")}>
            Memories
          </Link>
          <Link to="/envelope" className={linkStyle("/envelope")}>
            प्रेम पत्र
          </Link>
        </div>
      </div>
    </nav>
  );
}
