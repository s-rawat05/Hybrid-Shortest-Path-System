function aStar(graph, heuristic, source, destination) {
  let open = new Set([source]);
  let cameFrom = {};
  let g = {}, f = {};

  Object.keys(graph).forEach(n => {
    g[n] = Infinity;
    f[n] = Infinity;
  });

  g[source] = 0;
  f[source] = heuristic[source] || 0;

  while (open.size > 0) {
    let current = [...open].reduce((a, b) =>
      f[a] < f[b] ? a : b
    );

    if (current === destination) {
      return buildPath(cameFrom, g, destination);
    }

    open.delete(current);

    for (let { node, weight } of graph[current] || []) {
      let temp = g[current] + weight;

      if (temp < g[node]) {
        cameFrom[node] = current;
        g[node] = temp;
        f[node] = temp + (heuristic[node] || 0);
        open.add(node);
      }
    }
  }

  return { path: [], cost: "No Path" };
}

function buildPath(prev, dist, dest) {
  let path = [], cur = dest;

  while (cur) {
    path.unshift(cur);
    cur = prev[cur];
  }

  return {
    path,
    cost: dist[dest],
  };
}

module.exports = aStar;