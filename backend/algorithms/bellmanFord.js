function bellmanFord(nodes, edges, source, destination) {
  let dist = {}, prev = {};

  nodes.forEach(n => {
    dist[n] = Infinity;
    prev[n] = null;
  });

  dist[source] = 0;

  for (let i = 0; i < nodes.length - 1; i++) {
    for (let { from, to, weight } of edges) {
      if (dist[from] + weight < dist[to]) {
        dist[to] = dist[from] + weight;
        prev[to] = from;
      }
    }
  }

  // Negative cycle check
  for (let { from, to, weight } of edges) {
    if (dist[from] + weight < dist[to]) {
      throw new Error("Negative cycle detected");
    }
  }

  return buildPath(prev, dist, destination);
}

function buildPath(prev, dist, dest) {
  let path = [], cur = dest;

  while (cur) {
    path.unshift(cur);
    cur = prev[cur];
  }

  return {
    path,
    cost: dist[dest] === Infinity ? "No Path" : dist[dest],
  };
}

module.exports = bellmanFord;