export default function FloatingHearts() {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute text-2xl text-pink-400 animate-float"
          style={{
            left: Math.random() * 100 + "%",
            animationDuration: 5 + Math.random() * 5 + "s",
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}
