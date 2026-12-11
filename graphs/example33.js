// Example 3.3 in Inverse problems for isogeny graphs of ordinary abelian varieties.
// The two layouts follow figures/plates.tex and figures/prescribed-volcanoes.tex.
(() => {
  const examples = window.ISOGENY_PRODUCT_EXAMPLES;
  const curves = window.ISOGENY_FACTOR_EXAMPLES ?? [];
  const star = curves.find(graph => graph.id === "ec-463-40");
  const volcano = curves.find(graph => graph.id === "ec-463-32");
  if (!examples || !star || !volcano) return;

  const directory = "graphs/products/example33-";
  const factorColours = ["#22649A", "#AD4841"];
  const drawings = [
    {
      id: "stars",
      label: "Nine stars",
      fixedFactor: 1,
      description: "Each blue star fixes the second curve. A red edge carries the same point of the star to the next copy.",
      image: directory + "nine-stars.svg",
      imageAlt: "Nine blue four-spoke stars arranged around a red triangular crater and its six leaves.",
      viewBox: [0, 0, 652, 460],
      nodes: [
        [326, 146.72], [199.3, 313.83], [452.7, 313.83], [581.5, 313.83], [70.5, 313.83],
        [261.6, 61.76], [134.9, 398.72], [390.4, 61.76], [517.1, 398.72], [285.75, 157.31],
        [159.05, 324.43], [412.45, 324.43], [541.25, 324.43], [30.25, 324.43], [221.35, 72.42],
        [94.65, 409.38], [350.15, 72.42], [476.85, 409.38], [326, 167.97], [199.3, 335.02],
        [452.7, 335.02], [581.5, 335.02], [70.5, 335.02], [261.6, 83.01], [134.9, 419.98],
        [390.4, 83.01], [517.1, 419.98], [366.25, 136.12], [239.55, 303.17], [492.95, 303.17],
        [621.75, 303.17], [110.75, 303.17], [301.85, 51.17], [175.15, 388.12], [430.65, 51.17],
        [557.35, 388.12], [326, 125.46], [199.3, 292.57], [452.7, 292.57], [581.5, 292.57],
        [70.5, 292.57], [261.6, 40.57], [134.9, 377.53], [390.4, 40.57], [517.1, 377.53]
      ]
    },
    {
      id: "volcanoes",
      label: "Five volcanoes",
      fixedFactor: 0,
      description: "Each red volcano fixes the first curve. The blue edges join matching vertices across the five copies.",
      image: directory + "five-volcanoes.svg",
      imageAlt: "Five copies of the red volcano, joined by blue edges from the centre to the four outer copies.",
      viewBox: [0, 0, 990, 432],
      nodes: [
        [493.82, 187.46], [473.75, 234.75], [513.89, 234.75], [554.49, 233.54], [433.15, 233.54],
        [472.75, 140.25], [454.22, 283.17], [514.89, 140.25], [533.42, 283.17], [182.72, 73.81],
        [162.65, 121.09], [202.79, 121.09], [243.39, 119.88], [122.05, 119.88], [161.65, 26.59],
        [143.12, 169.52], [203.79, 26.59], [222.32, 169.52], [182.72, 301.12], [162.65, 348.4],
        [202.79, 348.4], [243.39, 347.19], [122.05, 347.19], [161.65, 253.9], [143.12, 396.83],
        [203.79, 253.9], [222.32, 396.83], [804.92, 73.81], [784.85, 121.09], [824.99, 121.09],
        [865.59, 119.88], [744.25, 119.88], [783.85, 26.59], [765.32, 169.52], [825.99, 26.59],
        [844.52, 169.52], [804.92, 301.12], [784.85, 348.4], [824.99, 348.4], [865.59, 347.19],
        [744.25, 347.19], [783.85, 253.9], [765.32, 396.83], [825.99, 253.9], [844.52, 396.83]
      ]
    }
  ];

  const factors = [
    { ...star, title: "First elliptic factor", trace: star.traces[0],
      image: directory + "factor-star.svg", viewBox: [0, 0, 294, 160],
      nodes: [[147, 78], [61, 103], [147, 130], [233, 53], [147, 26]] },
    { ...volcano, title: "Second elliptic factor", trace: volcano.traces[0],
      image: directory + "factor-volcano.svg", viewBox: [0, 0, 294, 160],
      nodes: [[147, 53], [98, 101], [196, 101], [260, 98], [34, 98],
              [115, 17], [63, 138], [179, 17], [231, 138]] }
  ];
  const productCoordinates = [];
  const nodeLabels = [];
  const edges = [];
  const vertex = (i, j) => i * volcano.nodes.length + j;
  for (const [i, firstLabel] of star.nodeLabels.entries()) {
    for (const [j, secondLabel] of volcano.nodeLabels.entries()) {
      productCoordinates.push([i, j]);
      nodeLabels.push(`(${firstLabel.slice(4)}, ${secondLabel.slice(4)})`);
    }
    for (const [a, b, weight] of volcano.edges) edges.push([vertex(i, a), vertex(i, b), weight]);
  }
  for (const [a, b, weight] of star.edges) {
    for (let j = 0; j < volcano.nodes.length; j++) edges.push([vertex(a, j), vertex(b, j), weight]);
  }

  examples.unshift({
    id: "prod-f463-star-volcano",
    title: "A four-spoke star × a triangular volcano",
    family: "product", field: 463, ell: 3, traces: [40, 32],
    label: "45 vertices",
    summary: "The two drawings show the same 45 surfaces. Each of the 81 edges carries one degree-three kernel in each direction. The gold ring marks (329, 286).",
    explanation: "Example 3.3 of “Inverse problems for isogeny graphs of ordinary abelian varieties”. The traces 40 and 32 differ modulo 3, so every rational degree-three step changes exactly one elliptic factor.",
    drawings, factors, factorColours, factorDashes: [false, false],
    initialVertex: 0, productCoordinates, nodeLabels, edges,
    nodes: drawings[0].nodes.map(([x, y]) => [x, y, 0]),
    viewBox: drawings[0].viewBox,
    image: drawings[0].image,
    imageAlt: drawings[0].imageAlt,
    legendTitle: "", layerNames: ["Product surface"], figureLinkLabel: "Open drawing"
  });
})();
