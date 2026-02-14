import MemoryCard from "../components/MemoryCard";
//import Timeline from "../components/Timeline";

export default function Memories() {
  const mem = [
    {
      images: ["/p15.jpg", "/p40.jpg", "/p39.jpg"],
      text: "Day 1 — Bhaktapur",
    },
    {
      images: [
        "/p2.JPG",
        "/p5.jpg",
        "/p7.jpg",
        "/p12.jpg",
        "/p10.jpg",
        "/p27.jpg",
      ],
      text: "Day 2 — Pharping",
    },
    {
      images: ["/p6.jpg", "/p13.jpg", "/p16.jpg"],
      text: "Day 3 — Sikali",
    },

    {
      images: [
        "/p17.jpg",
        "/p26.jpg",
        "/p28.jpg",
        "/p29.jpg",
        "/p30.jpg",
        "/p31.jpg",
      ],
      text: "Day 4 — Jagdol",
    },
    {
      images: ["/p21.jpg", "/p22.jpg", "/p23.jpg", "/p25.jpg"],
      text: "Day 5 — Pashupatinath",
    },
    {
      images: ["/p11.jpg", "/p8.jpg", "/p32.jpg", "/p33.jpg"],
      text: "Day 6 — Enagagement",
    },
  ];

  return (
    <div className="p-10 bg-rose-50 min-h-screen relative">
      <h2 className="text-3xl text-center font-bold text-pink-700 mb-8">
        Memories Timeline
      </h2>

      {/* <Timeline /> */}

      <div className="flex flex-wrap justify-center gap-8 mt-10">
        {mem.map((m, i) => (
          <MemoryCard key={i} images={m.images} text={m.text} />
        ))}
      </div>
    </div>
  );
}
