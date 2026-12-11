// Alternate drawings of the verified Cartesian products. Each coordinate array follows
// the vertex order in products.js, so changing a drawing preserves the selected surface.
(() => {
  const products = window.ISOGENY_PRODUCT_EXAMPLES;
  if (!products) return;
  const layouts = {
    "prod-star-path": {
      summary: "Three four-spoke stars meet through a path whose middle vertex has two self-kernels. Swap the drawing to see the same 15 surfaces as five copies of that looped path.",
      drawings: [
        {
          id: "star-path-stars",
          label: "Three stars",
          fixedFactor: 1,
          description: "Fix the second curve to see a four-spoke star. Matching spokes in successive stars are joined by moves in the second curve.",
          image: "graphs/products/star-path-stars.svg",
          imageAlt: "Three stars. Fix the second curve to see a four-spoke star. Matching spokes in successive stars are joined by moves in the second curve.",
          viewBox: [0, 0, 740, 365],
          nodes: [[370, 103], [145, 230], [595, 230], [319, 103.4], [94, 230.4], [544, 230.4], [371.8, 54.3], [146.8, 181.3], [596.8, 181.3], [421, 102.6], [196, 229.6], [646, 229.6], [368.2, 151.7], [143.2, 278.7], [593.2, 278.7]],
        },
        {
          id: "star-path-paths",
          label: "Five looped paths",
          fixedFactor: 0,
          description: "Fix the first curve to see a three-vertex path. Each path has two self-kernels at its middle vertex, where the second curve has j = 62.",
          image: "graphs/products/star-path-paths.svg",
          imageAlt: "Five looped paths. Fix the first curve to see a three-vertex path. Each path has two self-kernels at its middle vertex, where the second curve has j = 62.",
          viewBox: [0, 0, 740, 365],
          nodes: [[370, 175], [370.3, 138.5], [369.7, 211.5], [113, 85], [113.3, 48.5], [112.7, 121.5], [627, 85], [627.3, 48.5], [626.7, 121.5], [627, 265], [627.3, 228.5], [626.7, 301.5], [113, 265], [113.3, 228.5], [112.7, 301.5]],
        },
      ],
    },
    "prod-two-triangles": {
      summary: "Each of the two first-factor curves gives a complete nine-vertex volcano. An edge joins the matching vertices of the two volcanoes. Group the same 18 surfaces by their second curve to see nine edges.",
      drawings: [
        {
          id: "two-triangles-volcanoes",
          label: "Two volcanoes",
          fixedFactor: 0,
          description: "Fix the first curve and trace a triangular crater with two leaves at each corner. Each first-factor edge joins matching positions in the two volcanoes.",
          image: "graphs/products/two-triangles-volcanoes.svg",
          imageAlt: "Two volcanoes. Fix the first curve and trace a triangular crater with two leaves at each corner. Each first-factor edge joins matching positions in the two volcanoes.",
          viewBox: [0, 0, 740, 365],
          nodes: [[172.1, 120.6], [135.7, 202.2], [234.1, 184.8], [123.2, 85.6], [198.8, 65.1], [70.9, 186.2], [117.9, 257.1], [291.6, 153.4], [268.1, 233.6], [543.1, 152.6], [506.7, 234.2], [605.1, 216.8], [494.2, 117.6], [569.8, 97.1], [441.9, 218.2], [488.9, 289.1], [662.6, 185.4], [639.1, 265.6]],
        },
        {
          id: "two-triangles-edges",
          label: "Nine edges",
          fixedFactor: 1,
          description: "Fix the second curve to see an edge between the two first-factor classes. Nine such edges sit at the vertices of the larger volcano.",
          image: "graphs/products/two-triangles-edges.svg",
          imageAlt: "Nine edges. Fix the second curve to see an edge between the two first-factor classes. Nine such edges sit at the vertices of the larger volcano.",
          viewBox: [0, 0, 740, 365],
          nodes: [[351.2, 146], [169.2, 226], [531.2, 236], [235.2, 57], [463.2, 50], [42.2, 171], [114.2, 312], [657.2, 173], [591.2, 315], [388.8, 154], [206.8, 234], [568.8, 244], [272.8, 65], [500.8, 58], [79.8, 179], [151.8, 320], [694.8, 181], [628.8, 323]],
        },
      ],
    },
  };
  for (const graph of products) {
    const figures = layouts[graph.id];
    if (!figures) continue;
    graph.drawings = figures.drawings;
    graph.summary = figures.summary;
    graph.explanation = "These two layouts were drawn for this gallery from the elliptic-factor data in abvar-isog-inverse.";
    graph.initialVertex = 0;
  }
})();
