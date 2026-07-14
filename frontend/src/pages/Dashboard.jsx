export default function Dashboard() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0f172a] p-6 rounded-xl border border-white/10">
          <h2 className="text-lg text-gray-400">Algorithms</h2>
          <p className="text-3xl font-bold">3</p>
        </div>

        <div className="bg-[#0f172a] p-6 rounded-xl border border-white/10">
          <h2 className="text-lg text-gray-400">Graph Types</h2>
          <p className="text-3xl font-bold">All</p>
        </div>

        <div className="bg-[#0f172a] p-6 rounded-xl border border-white/10">
          <h2 className="text-lg text-gray-400">Accuracy</h2>
          <p className="text-3xl font-bold">100%</p>
        </div>
      </div>
    </div>
  );
}