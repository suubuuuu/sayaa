import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Memories from "./pages/Memories";
import EnvelopePage from "./pages/EnvelopePage";
import Letter from "./pages/Letter";

import Navbar from "./components/Navbar";
import FloatingHearts from "./components/FloatingHearts";
import MusicToggle from "./components/MusicToggle";

export default function App() {
  return (
    <BrowserRouter>
      <FloatingHearts />
      <Navbar />
      <MusicToggle />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/envelope" element={<EnvelopePage />} />
        <Route path="/letter" element={<Letter />} />
      </Routes>
    </BrowserRouter>
  );
}
