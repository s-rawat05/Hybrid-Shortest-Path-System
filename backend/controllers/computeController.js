const selectAlgorithm = require("../algorithms/hybridSelector");

exports.computePath = (req, res) => {
  const start = Date.now();

  try {
    let { nodes, edges, source, destination, heuristic } = req.body;

    // 🔥 FIX: convert everything to numbers
    nodes = nodes.map(n => Number(n));

    edges = edges.map(e => ({
      from: Number(e.from),
      to: Number(e.to),
      weight: Number(e.weight),
    }));

    source = Number(source);
    destination = Number(destination);

    const result = selectAlgorithm({
      nodes,
      edges,
      source,
      destination,
      heuristic: heuristic || {},
    });

    console.log("RESULT:", result);

    res.json({
      algorithmUsed: result.name || "Unknown",
      path: result.result?.path || [],
      cost: result.result?.cost || 0,
      executionTime: Date.now() - start,
    });

  } catch (err) {
    console.error(err);
    res.status(400).json({
      error: err.message,
    });
  }
};