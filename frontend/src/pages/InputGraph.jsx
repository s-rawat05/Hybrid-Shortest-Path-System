import { useState } from "react";
import axios from "axios";
import GraphCanvas from "../components/GraphCanvas";
import { useNavigate } from "react-router-dom";

export default function InputGraph() {
  const [edges, setEdges] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState("");

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  const navigate = useNavigate();

  // ✅ ADD EDGE (FIXED TYPES)
  const addEdge = () => {
    if (!from || !to || !weight) {
      alert("Fill all edge fields");
      return;
    }

    const newEdge = {
      from: Number(from),
      to: Number(to),
      weight: Number(weight),
    };

    setEdges([...edges, newEdge]);

    setFrom("");
    setTo("");
    setWeight("");
  };

  // ✅ COMPUTE (FIXED TYPES + DEBUG)
  const compute = async () => {
    try {
      if (source === "" || destination === "") {
        alert("Enter source and destination");
        return;
      }

      if (edges.length === 0) {
        alert("Add edges first");
        return;
      }

      const nodes = [...new Set(edges.flatMap(e => [e.from, e.to]))];

      const payload = {
        nodes,
        edges,
        source: Number(source),
        destination: Number(destination),
        heuristic: {}
      };

      console.log("SENDING:", payload);

      const res = await axios.post(
        "http://localhost:5000/api/compute-path",
        payload
      );

      console.log("RESPONSE:", res.data);

      // ❗ CHECK EMPTY RESULT
      if (!res.data.path || res.data.path.length === 0) {
        alert("No path found or backend issue");
      }

      localStorage.setItem("result", JSON.stringify(res.data));
      navigate("/results");

    } catch (err) {
      console.error(err);
      alert("Error computing path");
    }
  };

  // ✅ UNIQUE NODES
  const uniqueNodes = [...new Set(edges.flatMap(e => [e.from, e.to]))];

  // ✅ GRAPH NODES (PREMIUM STYLE)
  const rfNodes = uniqueNodes.map((node, i) => ({
    id: node.toString(),
    data: { label: `Node ${node}` },
    position: {
      x: 150 + (i % 5) * 120,
      y: 100 + Math.floor(i / 5) * 120,
    },
    style: {
      background: "#020617",
      color: "white",
      border: "2px solid #06b6d4",
      borderRadius: "50%",
      padding: 10,
      boxShadow: "0 0 15px rgba(0,255,255,0.4)"
    }
  }));

  // ✅ GRAPH EDGES
  const rfEdges = edges.map((e, i) => ({
    id: i.toString(),
    source: e.from.toString(),
    target: e.to.toString(),
    label: e.weight.toString(),
    animated: true,
    style: { stroke: "#06b6d4" }
  }));

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

      {/* LEFT GRAPH */}
      <div className="lg:col-span-2 bg-[#020617] rounded-xl p-4 border border-white/10">
        <h2 className="text-xl mb-4">Graph Visualization</h2>

        <div className="h-[400px]">
          <GraphCanvas nodes={rfNodes} edges={rfEdges} />
        </div>

        {/* EDGE LIST */}
        <div className="mt-4 text-sm text-gray-400">
          <h3 className="text-white mb-2">Edge List ({edges.length})</h3>
          {edges.map((e, i) => (
            <p key={i}>
              {e.from} → {e.to} (w: {e.weight})
            </p>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="space-y-4">

        {/* CONFIG */}
        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
          <h3 className="mb-2">Graph Configuration</h3>

          <input
            placeholder="Source Node"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="input"
          />

          <input
            placeholder="Destination Node"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="input"
          />
        </div>

        {/* ADD EDGE */}
        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
          <h3 className="mb-2">Add Edge</h3>

          <input
            placeholder="From"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="input"
          />

          <input
            placeholder="To"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="input"
          />

          <input
            placeholder="Weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="input"
          />

          <button
            onClick={addEdge}
            className="w-full mt-2 bg-cyan-500 hover:bg-cyan-600 py-2 rounded"
          >
            + Add Edge
          </button>
        </div>

        {/* COMPUTE */}
        <button
          onClick={compute}
          className="w-full bg-green-500 hover:bg-green-600 py-3 rounded text-lg"
        >
          Compute Path
        </button>

      </div>
    </div>
  );
}