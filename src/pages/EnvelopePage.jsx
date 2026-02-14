import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Confetti from "react-confetti";
import Envelope from "../components/Envelope";

export default function EnvelopePage() {
  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  const handleOpen = () => {
    setOpen(true);
    setTimeout(() => nav("/letter"), 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-100 relative">
      {open && <Confetti />}
      <Envelope onOpen={handleOpen} />
    </div>
  );
}
