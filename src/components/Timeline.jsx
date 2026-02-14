export default function Timeline() {
  const data = [
    { d: "First Talk", t: "Where everything started" },
    { d: "First Trip", t: "A special outing" },
    { d: "Engagement", t: "A milestone memory" },
  ];

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {data.map((e, i) => (
        <div key={i} className="flex gap-4">
          <div className="w-4 h-4 bg-pink-500 rounded-full mt-2"></div>
          <div>
            <h3 className="font-bold text-pink-600">{e.d}</h3>
            <p>{e.t}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
