import GlassCard from "../components/GlassCard";
import { useNavigate } from "react-router-dom";

export default function Results() {
  const navigate = useNavigate();
  const data = JSON.parse(localStorage.getItem("result") || "{}");

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold">Results</h1>
          <p className="text-gray-400">Shortest path computation complete</p>
        </div>

        <button
          onClick={() => navigate("/input")}
          className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20"
        >
          ← Back
        </button>
      </div>

      {/* MAIN CARD */}
      <GlassCard>
        <h2 className="text-2xl font-semibold mb-2">
          {data.algorithmUsed || "No Algorithm"}
        </h2>
        <p className="text-gray-400 mb-6">
          Selected as optimal algorithm
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-black/30 p-4 rounded-xl">
            <p className="text-gray-400">Shortest Path</p>
            <h3 className="text-xl font-bold mt-2">
              {data.path?.length
                ? data.path.join(" → ")
                : "No Path Found"}
            </h3>
          </div>

          <div className="bg-black/30 p-4 rounded-xl">
            <p className="text-gray-400">Total Cost</p>
            <h3 className="text-xl font-bold mt-2">
              {data.cost ?? 0}
            </h3>
          </div>

          <div className="bg-black/30 p-4 rounded-xl">
            <p className="text-gray-400">Execution Time</p>
            <h3 className="text-xl font-bold mt-2">
              {data.executionTime ?? 0} ms
            </h3>
          </div>

        </div>
      </GlassCard>
    </div>
  );
}