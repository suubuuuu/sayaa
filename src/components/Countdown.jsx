import { useEffect, useState } from "react";

export default function Countdown() {
  // Local time — Feb 14, 2026 at midnight
  const target = new Date(2026, 1, 14, 0, 0, 0);

  const calc = () => target.getTime() - new Date().getTime();
  const [t, setT] = useState(calc());

  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  if (t <= 0) return <div>💖 Time reached</div>;

  const d = Math.floor(t / 86400000);
  const h = Math.floor((t / 3600000) % 24);
  const m = Math.floor((t / 60000) % 60);
  const s = Math.floor((t / 1000) % 60);

  return (
    <div className="text-pink-600 font-bold">
      Valentine Countdown: {d}d {h}h {m}m {s}s
    </div>
  );
}
