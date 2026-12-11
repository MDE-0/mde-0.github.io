/* Rational elliptic 3-isogeny components. Edges retain the multiplicity of each kernel.
 * Equations and j-invariants are over the indicated prime field.
 * Computed using abvar-isog-inverse/figures/generate.py (elliptic_graph, j_invariant).
 * For fields other than 463, the same enumeration was run with P set to the indicated prime.
 * Each directed component was checked against gallery/generators/volcanoes.py (factor, volcano).
 * The two F463 examples with traces 40 and 32 use the specific curves from Example 3.3.
 */
window.ISOGENY_FACTOR_EXAMPLES = [
  {
    "id": "ec-463-40",
    "family": "elliptic",
    "title": "The four-spoke star",
    "label": "5 vertices",
    "field": 463,
    "ell": 3,
    "traces": [
      40
    ],
    "summary": "The curve with j = 329 has four rational kernels of order three. Each quotient lies on the floor and has just one way back up.",
    "image": "graphs/factors/star.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        300,
        195,
        0
      ],
      [
        300.0,
        67.0,
        1
      ],
      [
        476.0,
        195.0,
        1
      ],
      [
        300.0,
        323.0,
        1
      ],
      [
        124.0,
        195.0,
        1
      ]
    ],
    "nodeLabels": [
      "j = 329",
      "j = 94",
      "j = 138",
      "j = 235",
      "j = 442"
    ],
    "nodeDetails": [
      "y² = x³ + 3x + 69",
      "y² = x³ + x + 436",
      "y² = x³ + x + 55",
      "y² = x³ + 3x + 413",
      "y² = x³ + 3x + 14"
    ],
    "edges": [
      [
        0,
        1,
        1
      ],
      [
        0,
        2,
        1
      ],
      [
        0,
        3,
        1
      ],
      [
        0,
        4,
        1
      ],
      [
        1,
        0,
        1
      ],
      [
        2,
        0,
        1
      ],
      [
        3,
        0,
        1
      ],
      [
        4,
        0,
        1
      ]
    ],
    "legendTitle": "Volcano depth",
    "layerNames": [
      "Crater",
      "Depth 1"
    ],
    "layerColors": [
      "#086677",
      "#b46a0d"
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "The four-spoke star. Each circle contains the j-invariant of an elliptic curve over the field with 463 elements. Edges show rational degree-three isogenies."
  },
  {
    "id": "ec-463-32",
    "family": "elliptic",
    "title": "A triangular crater",
    "label": "9 vertices",
    "field": 463,
    "ell": 3,
    "traces": [
      32
    ],
    "summary": "The three crater curves form a cycle. From each one, two horizontal isogenies stay on the crater and two descending isogenies lead to the floor.",
    "image": "graphs/factors/triangle.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        300.0,
        114.0,
        0
      ],
      [
        399.59,
        235.5,
        0
      ],
      [
        200.41,
        235.5,
        0
      ],
      [
        169.51,
        319.59,
        1
      ],
      [
        520.78,
        211.1,
        1
      ],
      [
        209.7,
        54.31,
        1
      ],
      [
        430.49,
        319.59,
        1
      ],
      [
        390.3,
        54.31,
        1
      ],
      [
        79.22,
        211.1,
        1
      ]
    ],
    "nodeLabels": [
      "j = 286",
      "j = 381",
      "j = 455",
      "j = 6",
      "j = 127",
      "j = 141",
      "j = 153",
      "j = 293",
      "j = 316"
    ],
    "nodeDetails": [
      "y² = x³ + x + 127",
      "y² = x³ + x + 37",
      "y² = x³ + 3x + 398",
      "y² = x³ + 3x + 79",
      "y² = x³ + 3x + 404",
      "y² = x³ + 3x + 147",
      "y² = x³ + x + 342",
      "y² = x³ + x + 421",
      "y² = x³ + x + 179"
    ],
    "edges": [
      [
        0,
        1,
        1
      ],
      [
        0,
        2,
        1
      ],
      [
        0,
        5,
        1
      ],
      [
        0,
        7,
        1
      ],
      [
        1,
        0,
        1
      ],
      [
        1,
        2,
        1
      ],
      [
        1,
        4,
        1
      ],
      [
        1,
        6,
        1
      ],
      [
        2,
        0,
        1
      ],
      [
        2,
        1,
        1
      ],
      [
        2,
        3,
        1
      ],
      [
        2,
        8,
        1
      ],
      [
        3,
        2,
        1
      ],
      [
        4,
        1,
        1
      ],
      [
        5,
        0,
        1
      ],
      [
        6,
        1,
        1
      ],
      [
        7,
        0,
        1
      ],
      [
        8,
        2,
        1
      ]
    ],
    "legendTitle": "Volcano depth",
    "layerNames": [
      "Crater",
      "Depth 1"
    ],
    "layerColors": [
      "#086677",
      "#b46a0d"
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "A triangular crater. Each circle contains the j-invariant of an elliptic curve over the field with 463 elements. Edges show rational degree-three isogenies."
  },
  {
    "id": "ec-271-2",
    "family": "elliptic",
    "title": "A ramified crater",
    "label": "8 vertices",
    "field": 271,
    "ell": 3,
    "traces": [
      2
    ],
    "summary": "A single horizontal isogeny joins the two crater curves in each direction. Each also has three descending isogenies.",
    "image": "graphs/factors/pair.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        220,
        195,
        0
      ],
      [
        380,
        195,
        0
      ],
      [
        85,
        89,
        1
      ],
      [
        85,
        195,
        1
      ],
      [
        85,
        301,
        1
      ],
      [
        515,
        89,
        1
      ],
      [
        515,
        195,
        1
      ],
      [
        515,
        301,
        1
      ]
    ],
    "nodeLabels": [
      "j = 93",
      "j = 178",
      "j = 52",
      "j = 53",
      "j = 121",
      "j = 156",
      "j = 188",
      "j = 195"
    ],
    "nodeDetails": [
      "y² = x³ + x + 48",
      "y² = x³ + 3x + 83",
      "y² = x³ + x + 21",
      "y² = x³ + 3x + 61",
      "y² = x³ + 3x + 139",
      "y² = x³ + 3x + 176",
      "y² = x³ + x + 270",
      "y² = x³ + 3x + 173"
    ],
    "edges": [
      [
        0,
        1,
        1
      ],
      [
        0,
        2,
        1
      ],
      [
        0,
        3,
        1
      ],
      [
        0,
        4,
        1
      ],
      [
        1,
        0,
        1
      ],
      [
        1,
        5,
        1
      ],
      [
        1,
        6,
        1
      ],
      [
        1,
        7,
        1
      ],
      [
        2,
        0,
        1
      ],
      [
        3,
        0,
        1
      ],
      [
        4,
        0,
        1
      ],
      [
        5,
        1,
        1
      ],
      [
        6,
        1,
        1
      ],
      [
        7,
        1,
        1
      ]
    ],
    "legendTitle": "Volcano depth",
    "layerNames": [
      "Crater",
      "Depth 1"
    ],
    "layerColors": [
      "#086677",
      "#b46a0d"
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "A ramified crater. Each circle contains the j-invariant of an elliptic curve over the field with 271 elements. Edges show rational degree-three isogenies."
  },
  {
    "id": "ec-463-31",
    "family": "elliptic",
    "title": "Two loops and two levels",
    "label": "9 vertices",
    "field": 463,
    "ell": 3,
    "traces": [
      31
    ],
    "summary": "At j = 105, two different kernels give a quotient isomorphic to the original curve. The other two kernels start branches, each ending in three floor curves.",
    "image": "graphs/factors/double-loop.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        300,
        89,
        0
      ],
      [
        164,
        201,
        1
      ],
      [
        436,
        201,
        1
      ],
      [
        83,
        299,
        2
      ],
      [
        355,
        299,
        2
      ],
      [
        436,
        329,
        2
      ],
      [
        517,
        299,
        2
      ],
      [
        164,
        329,
        2
      ],
      [
        245,
        299,
        2
      ]
    ],
    "nodeLabels": [
      "j = 105",
      "j = 101",
      "j = 343",
      "j = 37",
      "j = 156",
      "j = 288",
      "j = 360",
      "j = 373",
      "j = 420"
    ],
    "nodeDetails": [
      "y² = x³ + 3x + 96",
      "y² = x³ + 3x + 249",
      "y² = x³ + 3x + 410",
      "y² = x³ + 3x + 56",
      "y² = x³ + x + 364",
      "y² = x³ + x + 434",
      "y² = x³ + 3x + 331",
      "y² = x³ + x + 129",
      "y² = x³ + 3x + 273"
    ],
    "edges": [
      [
        0,
        0,
        2
      ],
      [
        0,
        1,
        1
      ],
      [
        0,
        2,
        1
      ],
      [
        1,
        0,
        1
      ],
      [
        1,
        3,
        1
      ],
      [
        1,
        7,
        1
      ],
      [
        1,
        8,
        1
      ],
      [
        2,
        0,
        1
      ],
      [
        2,
        4,
        1
      ],
      [
        2,
        5,
        1
      ],
      [
        2,
        6,
        1
      ],
      [
        3,
        1,
        1
      ],
      [
        4,
        2,
        1
      ],
      [
        5,
        2,
        1
      ],
      [
        6,
        2,
        1
      ],
      [
        7,
        1,
        1
      ],
      [
        8,
        1,
        1
      ]
    ],
    "legendTitle": "Volcano depth",
    "layerNames": [
      "Crater",
      "Depth 1",
      "Depth 2"
    ],
    "layerColors": [
      "#086677",
      "#b46a0d",
      "#b04b72"
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "Two loops and two levels. Each circle contains the j-invariant of an elliptic curve over the field with 463 elements. Edges show rational degree-three isogenies."
  },
  {
    "id": "ec-59-3",
    "family": "elliptic",
    "title": "A depth-zero pentagon",
    "label": "5 vertices",
    "field": 59,
    "ell": 3,
    "traces": [
      3
    ],
    "summary": "Both rational isogenies from each curve stay on the crater. Following one direction around the cycle visits all five j-invariants.",
    "image": "graphs/factors/pentagon.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        300.0,
        63.0,
        0
      ],
      [
        449.32,
        154.21,
        0
      ],
      [
        392.28,
        301.79,
        0
      ],
      [
        207.72,
        301.79,
        0
      ],
      [
        150.68,
        154.21,
        0
      ]
    ],
    "nodeLabels": [
      "j = 4",
      "j = 6",
      "j = 26",
      "j = 9",
      "j = 18"
    ],
    "nodeDetails": [
      "y² = x³ + 2x + 10",
      "y² = x³ + x + 58",
      "y² = x³ + 2x + 15",
      "y² = x³ + 2x + 35",
      "y² = x³ + x + 54"
    ],
    "edges": [
      [
        0,
        1,
        1
      ],
      [
        0,
        4,
        1
      ],
      [
        1,
        0,
        1
      ],
      [
        1,
        2,
        1
      ],
      [
        2,
        1,
        1
      ],
      [
        2,
        3,
        1
      ],
      [
        3,
        2,
        1
      ],
      [
        3,
        4,
        1
      ],
      [
        4,
        0,
        1
      ],
      [
        4,
        3,
        1
      ]
    ],
    "legendTitle": "Volcano depth",
    "layerNames": [
      "Crater"
    ],
    "layerColors": [
      "#086677"
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "A depth-zero pentagon. Each circle contains the j-invariant of an elliptic curve over the field with 59 elements. Edges show rational degree-three isogenies."
  },
  {
    "id": "ec-463-22",
    "family": "elliptic",
    "title": "A six-vertex crater",
    "label": "18 vertices",
    "field": 463,
    "ell": 3,
    "traces": [
      22
    ],
    "summary": "Six crater curves form a cycle, with two floor curves hanging from each one. Taking a step from the floor always returns to its parent.",
    "image": "graphs/factors/hexagon.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        300.0,
        114.0,
        0
      ],
      [
        399.59,
        154.5,
        0
      ],
      [
        399.59,
        235.5,
        0
      ],
      [
        300.0,
        276.0,
        0
      ],
      [
        200.41,
        235.5,
        0
      ],
      [
        200.41,
        154.5,
        0
      ],
      [
        135.02,
        298.05,
        1
      ],
      [
        511.13,
        242.59,
        1
      ],
      [
        88.87,
        147.41,
        1
      ],
      [
        88.87,
        242.59,
        1
      ],
      [
        464.98,
        91.95,
        1
      ],
      [
        135.02,
        91.95,
        1
      ],
      [
        464.98,
        298.05,
        1
      ],
      [
        346.16,
        345.63,
        1
      ],
      [
        253.84,
        345.63,
        1
      ],
      [
        511.13,
        147.41,
        1
      ],
      [
        253.84,
        44.37,
        1
      ],
      [
        346.16,
        44.37,
        1
      ]
    ],
    "nodeLabels": [
      "j = 84",
      "j = 86",
      "j = 358",
      "j = 352",
      "j = 393",
      "j = 149",
      "j = 13",
      "j = 59",
      "j = 73",
      "j = 90",
      "j = 92",
      "j = 236",
      "j = 269",
      "j = 282",
      "j = 303",
      "j = 335",
      "j = 443",
      "j = 458"
    ],
    "nodeDetails": [
      "y² = x³ + 3x + 259",
      "y² = x³ + 3x + 462",
      "y² = x³ + 3x + 6",
      "y² = x³ + x + 451",
      "y² = x³ + x + 448",
      "y² = x³ + 3x + 355",
      "y² = x³ + x + 51",
      "y² = x³ + 3x + 11",
      "y² = x³ + 3x + 364",
      "y² = x³ + x + 325",
      "y² = x³ + x + 329",
      "y² = x³ + 3x + 148",
      "y² = x³ + x + 131",
      "y² = x³ + x + 453",
      "y² = x³ + 3x + 409",
      "y² = x³ + x + 362",
      "y² = x³ + 3x + 222",
      "y² = x³ + 3x + 77"
    ],
    "edges": [
      [
        0,
        1,
        1
      ],
      [
        0,
        5,
        1
      ],
      [
        0,
        16,
        1
      ],
      [
        0,
        17,
        1
      ],
      [
        1,
        0,
        1
      ],
      [
        1,
        2,
        1
      ],
      [
        1,
        10,
        1
      ],
      [
        1,
        15,
        1
      ],
      [
        2,
        1,
        1
      ],
      [
        2,
        3,
        1
      ],
      [
        2,
        7,
        1
      ],
      [
        2,
        12,
        1
      ],
      [
        3,
        2,
        1
      ],
      [
        3,
        4,
        1
      ],
      [
        3,
        13,
        1
      ],
      [
        3,
        14,
        1
      ],
      [
        4,
        3,
        1
      ],
      [
        4,
        5,
        1
      ],
      [
        4,
        6,
        1
      ],
      [
        4,
        9,
        1
      ],
      [
        5,
        0,
        1
      ],
      [
        5,
        4,
        1
      ],
      [
        5,
        8,
        1
      ],
      [
        5,
        11,
        1
      ],
      [
        6,
        4,
        1
      ],
      [
        7,
        2,
        1
      ],
      [
        8,
        5,
        1
      ],
      [
        9,
        4,
        1
      ],
      [
        10,
        1,
        1
      ],
      [
        11,
        5,
        1
      ],
      [
        12,
        2,
        1
      ],
      [
        13,
        3,
        1
      ],
      [
        14,
        3,
        1
      ],
      [
        15,
        1,
        1
      ],
      [
        16,
        0,
        1
      ],
      [
        17,
        0,
        1
      ]
    ],
    "legendTitle": "Volcano depth",
    "layerNames": [
      "Crater",
      "Depth 1"
    ],
    "layerColors": [
      "#086677",
      "#b46a0d"
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "A six-vertex crater. Each circle contains the j-invariant of an elliptic curve over the field with 463 elements. Edges show rational degree-three isogenies."
  }
];
