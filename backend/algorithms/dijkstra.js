module.exports = function dijkstra(graph, start, end) {
  const distances = {};
  const prev = {};
  const visited = new Set();

  // initialize
  Object.keys(graph).forEach(node => {
    distances[node] = Infinity;
    prev[node] = null;
  });

  distances[start] = 0;

  while (true) {
    let closest = null;

    for (let node in distances) {
      if (!visited.has(node)) {
        if (closest === null || distances[node] < distances[closest]) {
          closest = node;
        }
      }
    }

    if (closest === null) break;
    if (closest == end) break;

    visited.add(closest);

    for (let neighbor of graph[closest]) {
      let newDist = distances[closest] + neighbor.weight;

      if (newDist < distances[neighbor.node]) {
        distances[neighbor.node] = newDist;
        prev[neighbor.node] = closest;
      }
    }
  }

  // reconstruct path
  let path = [];
  let curr = end;

  while (curr !== null) {
    path.unshift(Number(curr));
    curr = prev[curr];
  }

  // ❗ if no path exists
  if (path[0] != start) {
    return { path: [], cost: Infinity };
  }

  return {
    path,
    cost: distances[end]
  };
};