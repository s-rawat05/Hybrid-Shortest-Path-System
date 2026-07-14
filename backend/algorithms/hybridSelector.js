const dijkstra = require("./dijkstra");

// ✅ Convert edges → adjacency list
function buildGraph(nodes, edges) {
  const graph = {};

  nodes.forEach(n => {
    graph[n] = [];
  });

  edges.forEach(e => {
    graph[e.from].push({
      node: e.to,
      weight: e.weight,
    });

    // OPTIONAL: for undirected graph
    // graph[e.to].push({
    //   node: e.from,
    //   weight: e.weight,
    // });
  });

  return graph;
}

module.exports = function selectAlgorithm({ nodes, edges, source, destination }) {

  const graph = buildGraph(nodes, edges);

  console.log("GRAPH:", graph);
  console.log("SOURCE:", source, "DEST:", destination);

  const result = dijkstra(graph, source, destination);

  return {
    name: "Dijkstra",
    result
  };
};