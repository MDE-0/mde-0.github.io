/* Cartesian components of ordinary abelian surfaces in the supplied research.
 * The two elliptic factors have distinct CM fields and distinct Frobenius traces modulo ell.
 * Their Frobenius polynomials are coprime modulo ell: every rational kernel line lies in one factor.
 * Product coordinates index the ordered pair of elliptic curves. Diagonal edge weights add.
 * The degree-3 calculations use figures/generate.py from abvar-isog-inverse.
 * The degree-5 calculations enumerate Frobenius-stable lines and aggregate their Vélu quotients.
 * Each directed product was compared to gallery/generators/volcanoes.py, including loop weights.
 */
window.ISOGENY_PRODUCT_EXAMPLES = [
  {
    "id": "prod-square",
    "title": "A square from two edges",
    "family": "product",
    "field": 463,
    "ell": 3,
    "traces": [
      1,
      2
    ],
    "label": "4 vertices",
    "summary": "Each elliptic factor has just one neighbour. Change the first factor and then the second: the two possible orders reach the same opposite corner.",
    "image": "graphs/products/square.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        167.0,
        100.0,
        0
      ],
      [
        167.0,
        300.0,
        0
      ],
      [
        460.0,
        100.0,
        0
      ],
      [
        460.0,
        300.0,
        0
      ]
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
        2,
        0,
        1
      ],
      [
        2,
        3,
        1
      ],
      [
        3,
        1,
        1
      ],
      [
        3,
        2,
        1
      ]
    ],
    "nodeLabels": [
      "(14, 62)",
      "(14, 267)",
      "(188, 62)",
      "(188, 267)"
    ],
    "productCoordinates": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        0
      ],
      [
        1,
        1
      ]
    ],
    "factors": [
      {
        "title": "First elliptic factor",
        "field": 463,
        "ell": 3,
        "traces": [
          1
        ],
        "trace": 1,
        "image": "graphs/products/f463-t1-l3-1.svg",
        "nodes": [
          [
            51,
            78,
            0
          ],
          [
            189,
            78,
            0
          ]
        ],
        "edges": [
          [
            0,
            1,
            1
          ],
          [
            1,
            0,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 14",
          "j = 188"
        ],
        "nodeDetails": [
          "y² = x³ + 3x + 209",
          "y² = x³ + x + 77"
        ]
      },
      {
        "title": "Second elliptic factor",
        "field": 463,
        "ell": 3,
        "traces": [
          2
        ],
        "trace": 2,
        "image": "graphs/products/f463-t2-l3-2.svg",
        "nodes": [
          [
            51,
            78,
            0
          ],
          [
            189,
            78,
            0
          ]
        ],
        "edges": [
          [
            0,
            1,
            1
          ],
          [
            1,
            0,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 62",
          "j = 267"
        ],
        "nodeDetails": [
          "y² = x³ + 3x + 86",
          "y² = x³ + x + 249"
        ]
      }
    ],
    "legendTitle": "",
    "layerNames": [
      ""
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "A square from two edges. Solid teal lines change the first elliptic curve. Dashed plum lines change the second."
  },
  {
    "id": "prod-prism",
    "title": "A triangular prism",
    "family": "product",
    "field": 41,
    "ell": 5,
    "traces": [
      2,
      5
    ],
    "label": "6 vertices",
    "summary": "The second factor travels around a triangle. The first switches between two copies of that triangle, joining corresponding corners to form the prism.",
    "image": "graphs/products/prism.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        132,
        102,
        0
      ],
      [
        92,
        275,
        0
      ],
      [
        260,
        292,
        0
      ],
      [
        323,
        57,
        0
      ],
      [
        283,
        230,
        0
      ],
      [
        451,
        247,
        0
      ]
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
        5,
        1
      ],
      [
        3,
        0,
        1
      ],
      [
        3,
        4,
        1
      ],
      [
        3,
        5,
        1
      ],
      [
        4,
        1,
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
        5,
        2,
        1
      ],
      [
        5,
        3,
        1
      ],
      [
        5,
        4,
        1
      ]
    ],
    "nodeLabels": [
      "(9, 26)",
      "(9, 31)",
      "(9, 2)",
      "(20, 26)",
      "(20, 31)",
      "(20, 2)"
    ],
    "productCoordinates": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        0
      ],
      [
        1,
        1
      ],
      [
        1,
        2
      ]
    ],
    "factors": [
      {
        "title": "First elliptic factor",
        "field": 41,
        "ell": 5,
        "traces": [
          2
        ],
        "trace": 2,
        "image": "graphs/products/f41-t2-l5-1.svg",
        "nodes": [
          [
            51,
            78,
            0
          ],
          [
            189,
            78,
            0
          ]
        ],
        "edges": [
          [
            0,
            1,
            1
          ],
          [
            1,
            0,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 9",
          "j = 20"
        ],
        "nodeDetails": [
          "y² = x³ + x + 2",
          "y² = x³ + x + 19"
        ]
      },
      {
        "title": "Second elliptic factor",
        "field": 41,
        "ell": 5,
        "traces": [
          5
        ],
        "trace": 5,
        "image": "graphs/products/f41-t5-l5-2.svg",
        "nodes": [
          [
            120.0,
            22.0,
            0
          ],
          [
            184.95,
            106.0,
            0
          ],
          [
            55.05,
            106.0,
            0
          ]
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
            0,
            1
          ],
          [
            2,
            1,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 26",
          "j = 31",
          "j = 2"
        ],
        "nodeDetails": [
          "y² = x³ + 2x + 6",
          "y² = x³ + 3x + 16",
          "y² = x³ + 6x + 8"
        ]
      }
    ],
    "legendTitle": "",
    "layerNames": [
      ""
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "A triangular prism. Solid teal lines change the first elliptic curve. Dashed plum lines change the second."
  },
  {
    "id": "prod-cube",
    "title": "A cube from two squares",
    "family": "product",
    "field": 59,
    "ell": 5,
    "traces": [
      1,
      10
    ],
    "label": "8 vertices",
    "summary": "Follow the second factor around either square face. A step in the first factor takes you to the corresponding corner of the opposite face.",
    "image": "graphs/products/cube.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        155,
        119,
        0
      ],
      [
        338,
        119,
        0
      ],
      [
        338,
        302,
        0
      ],
      [
        155,
        302,
        0
      ],
      [
        265,
        61,
        0
      ],
      [
        448,
        61,
        0
      ],
      [
        448,
        244,
        0
      ],
      [
        265,
        244,
        0
      ]
    ],
    "edges": [
      [
        0,
        1,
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
        2,
        1
      ],
      [
        1,
        5,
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
        6,
        1
      ],
      [
        3,
        0,
        1
      ],
      [
        3,
        2,
        1
      ],
      [
        3,
        7,
        1
      ],
      [
        4,
        0,
        1
      ],
      [
        4,
        5,
        1
      ],
      [
        4,
        7,
        1
      ],
      [
        5,
        1,
        1
      ],
      [
        5,
        4,
        1
      ],
      [
        5,
        6,
        1
      ],
      [
        6,
        2,
        1
      ],
      [
        6,
        5,
        1
      ],
      [
        6,
        7,
        1
      ],
      [
        7,
        3,
        1
      ],
      [
        7,
        4,
        1
      ],
      [
        7,
        6,
        1
      ]
    ],
    "nodeLabels": [
      "(45, 5)",
      "(45, 12)",
      "(45, 8)",
      "(45, 1)",
      "(29, 5)",
      "(29, 12)",
      "(29, 8)",
      "(29, 1)"
    ],
    "productCoordinates": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        1,
        0
      ],
      [
        1,
        1
      ],
      [
        1,
        2
      ],
      [
        1,
        3
      ]
    ],
    "factors": [
      {
        "title": "First elliptic factor",
        "field": 59,
        "ell": 5,
        "traces": [
          1
        ],
        "trace": 1,
        "image": "graphs/products/f59-t1-l5-1.svg",
        "nodes": [
          [
            51,
            78,
            0
          ],
          [
            189,
            78,
            0
          ]
        ],
        "edges": [
          [
            0,
            1,
            1
          ],
          [
            1,
            0,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 45",
          "j = 29"
        ],
        "nodeDetails": [
          "y² = x³ + 2x + 23",
          "y² = x³ + 2x + 34"
        ]
      },
      {
        "title": "Second elliptic factor",
        "field": 59,
        "ell": 5,
        "traces": [
          10
        ],
        "trace": 10,
        "image": "graphs/products/f59-t10-l5-2.svg",
        "nodes": [
          [
            66.97,
            38.4,
            0
          ],
          [
            173.03,
            38.4,
            0
          ],
          [
            173.03,
            117.6,
            0
          ],
          [
            66.97,
            117.6,
            0
          ]
        ],
        "edges": [
          [
            0,
            1,
            1
          ],
          [
            0,
            3,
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
            0,
            1
          ],
          [
            3,
            2,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 5",
          "j = 12",
          "j = 8",
          "j = 1"
        ],
        "nodeDetails": [
          "y² = x³ + x + 10",
          "y² = x³ + x + 14",
          "y² = x³ + 2x + 27",
          "y² = x³ + x + 23"
        ]
      }
    ],
    "legendTitle": "",
    "layerNames": [
      ""
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "A cube from two squares. Solid teal lines change the first elliptic curve. Dashed plum lines change the second."
  },
  {
    "id": "prod-ladder",
    "title": "A ladder with loops",
    "family": "product",
    "field": 67,
    "ell": 3,
    "traces": [
      13,
      2
    ],
    "label": "6 vertices",
    "summary": "Two descending isogenies leave the crater of the first factor, and two horizontal kernels return to it. The second factor joins the two copies of this three-vertex graph.",
    "image": "graphs/products/ladder.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        324.5,
        100.0,
        0
      ],
      [
        324.5,
        300.0,
        0
      ],
      [
        120.0,
        100.0,
        0
      ],
      [
        120.0,
        300.0,
        0
      ],
      [
        529.0,
        100.0,
        0
      ],
      [
        529.0,
        300.0,
        0
      ]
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
        1,
        2
      ],
      [
        1,
        3,
        1
      ],
      [
        1,
        5,
        1
      ],
      [
        2,
        0,
        1
      ],
      [
        2,
        3,
        1
      ],
      [
        3,
        1,
        1
      ],
      [
        3,
        2,
        1
      ],
      [
        4,
        0,
        1
      ],
      [
        4,
        5,
        1
      ],
      [
        5,
        1,
        1
      ],
      [
        5,
        4,
        1
      ]
    ],
    "nodeLabels": [
      "(62, 6)",
      "(62, 30)",
      "(21, 6)",
      "(21, 30)",
      "(48, 6)",
      "(48, 30)"
    ],
    "productCoordinates": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        0
      ],
      [
        1,
        1
      ],
      [
        2,
        0
      ],
      [
        2,
        1
      ]
    ],
    "factors": [
      {
        "title": "First elliptic factor",
        "field": 67,
        "ell": 3,
        "traces": [
          13
        ],
        "trace": 13,
        "image": "graphs/products/f67-t13-l3-1.svg",
        "nodes": [
          [
            120,
            85,
            0
          ],
          [
            48,
            85,
            1
          ],
          [
            192,
            85,
            1
          ]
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
            2,
            0,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 62",
          "j = 21",
          "j = 48"
        ],
        "nodeDetails": [
          "y² = x³ + x + 6",
          "y² = x³ + x + 49",
          "y² = x³ + 2x + 46"
        ]
      },
      {
        "title": "Second elliptic factor",
        "field": 67,
        "ell": 3,
        "traces": [
          2
        ],
        "trace": 2,
        "image": "graphs/products/f67-t2-l3-2.svg",
        "nodes": [
          [
            51,
            78,
            0
          ],
          [
            189,
            78,
            0
          ]
        ],
        "edges": [
          [
            0,
            1,
            1
          ],
          [
            1,
            0,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 6",
          "j = 30"
        ],
        "nodeDetails": [
          "y² = x³ + 2x + 5",
          "y² = x³ + x + 23"
        ]
      }
    ],
    "legendTitle": "",
    "layerNames": [
      ""
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "A ladder with loops. Solid teal lines change the first elliptic curve. Dashed plum lines change the second."
  },
  {
    "id": "prod-crossed-loops",
    "title": "Four loops at the centre",
    "family": "product",
    "field": 67,
    "ell": 3,
    "traces": [
      13,
      14
    ],
    "label": "9 vertices",
    "summary": "At the centre, two kernels in the first factor and two in the second return to the same product. At a corner, each factor has just one ascending isogeny.",
    "image": "graphs/products/crossed-loops.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        324.5,
        198.5,
        0
      ],
      [
        324.5,
        82.0,
        0
      ],
      [
        324.5,
        315.0,
        0
      ],
      [
        120.0,
        198.5,
        0
      ],
      [
        120.0,
        82.0,
        0
      ],
      [
        120.0,
        315.0,
        0
      ],
      [
        529.0,
        198.5,
        0
      ],
      [
        529.0,
        82.0,
        0
      ],
      [
        529.0,
        315.0,
        0
      ]
    ],
    "edges": [
      [
        0,
        0,
        4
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
        0,
        3,
        1
      ],
      [
        0,
        6,
        1
      ],
      [
        1,
        0,
        1
      ],
      [
        1,
        1,
        2
      ],
      [
        1,
        4,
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
        2,
        2,
        2
      ],
      [
        2,
        5,
        1
      ],
      [
        2,
        8,
        1
      ],
      [
        3,
        0,
        1
      ],
      [
        3,
        3,
        2
      ],
      [
        3,
        4,
        1
      ],
      [
        3,
        5,
        1
      ],
      [
        4,
        1,
        1
      ],
      [
        4,
        3,
        1
      ],
      [
        5,
        2,
        1
      ],
      [
        5,
        3,
        1
      ],
      [
        6,
        0,
        1
      ],
      [
        6,
        6,
        2
      ],
      [
        6,
        7,
        1
      ],
      [
        6,
        8,
        1
      ],
      [
        7,
        1,
        1
      ],
      [
        7,
        6,
        1
      ],
      [
        8,
        2,
        1
      ],
      [
        8,
        6,
        1
      ]
    ],
    "nodeLabels": [
      "(62, 27)",
      "(62, 17)",
      "(62, 38)",
      "(21, 27)",
      "(21, 17)",
      "(21, 38)",
      "(48, 27)",
      "(48, 17)",
      "(48, 38)"
    ],
    "productCoordinates": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        0
      ],
      [
        1,
        1
      ],
      [
        1,
        2
      ],
      [
        2,
        0
      ],
      [
        2,
        1
      ],
      [
        2,
        2
      ]
    ],
    "factors": [
      {
        "title": "First elliptic factor",
        "field": 67,
        "ell": 3,
        "traces": [
          13
        ],
        "trace": 13,
        "image": "graphs/products/f67-t13-l3-1.svg",
        "nodes": [
          [
            120,
            85,
            0
          ],
          [
            48,
            85,
            1
          ],
          [
            192,
            85,
            1
          ]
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
            2,
            0,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 62",
          "j = 21",
          "j = 48"
        ],
        "nodeDetails": [
          "y² = x³ + x + 6",
          "y² = x³ + x + 49",
          "y² = x³ + 2x + 46"
        ]
      },
      {
        "title": "Second elliptic factor",
        "field": 67,
        "ell": 3,
        "traces": [
          14
        ],
        "trace": 14,
        "image": "graphs/products/f67-t14-l3-2.svg",
        "nodes": [
          [
            120,
            85,
            0
          ],
          [
            48,
            85,
            1
          ],
          [
            192,
            85,
            1
          ]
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
            2,
            0,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 27",
          "j = 17",
          "j = 38"
        ],
        "nodeDetails": [
          "y² = x³ + x + 11",
          "y² = x³ + 2x + 40",
          "y² = x³ + x + 42"
        ]
      }
    ],
    "legendTitle": "",
    "layerNames": [
      ""
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "Four loops at the centre. Solid teal lines change the first elliptic curve. Dashed plum lines change the second."
  },
  {
    "id": "prod-star-path",
    "title": "Three copies of a star",
    "family": "product",
    "field": 67,
    "ell": 3,
    "traces": [
      4,
      -13
    ],
    "label": "15 vertices",
    "summary": "Each row contains the four-spoke star of the first factor. The middle row carries the second factor’s pair of loops. These fifteen products form the unglued comparison for the 615-vertex example.",
    "image": "graphs/products/star-path.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        324.5,
        198.5,
        0
      ],
      [
        324.5,
        82.0,
        0
      ],
      [
        324.5,
        315.0,
        0
      ],
      [
        120.0,
        198.5,
        0
      ],
      [
        120.0,
        82.0,
        0
      ],
      [
        120.0,
        315.0,
        0
      ],
      [
        222.25,
        198.5,
        0
      ],
      [
        222.25,
        82.0,
        0
      ],
      [
        222.25,
        315.0,
        0
      ],
      [
        426.75,
        198.5,
        0
      ],
      [
        426.75,
        82.0,
        0
      ],
      [
        426.75,
        315.0,
        0
      ],
      [
        529.0,
        198.5,
        0
      ],
      [
        529.0,
        82.0,
        0
      ],
      [
        529.0,
        315.0,
        0
      ]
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
        0,
        3,
        1
      ],
      [
        0,
        6,
        1
      ],
      [
        0,
        9,
        1
      ],
      [
        0,
        12,
        1
      ],
      [
        1,
        0,
        1
      ],
      [
        1,
        4,
        1
      ],
      [
        1,
        7,
        1
      ],
      [
        1,
        10,
        1
      ],
      [
        1,
        13,
        1
      ],
      [
        2,
        0,
        1
      ],
      [
        2,
        5,
        1
      ],
      [
        2,
        8,
        1
      ],
      [
        2,
        11,
        1
      ],
      [
        2,
        14,
        1
      ],
      [
        3,
        0,
        1
      ],
      [
        3,
        3,
        2
      ],
      [
        3,
        4,
        1
      ],
      [
        3,
        5,
        1
      ],
      [
        4,
        1,
        1
      ],
      [
        4,
        3,
        1
      ],
      [
        5,
        2,
        1
      ],
      [
        5,
        3,
        1
      ],
      [
        6,
        0,
        1
      ],
      [
        6,
        6,
        2
      ],
      [
        6,
        7,
        1
      ],
      [
        6,
        8,
        1
      ],
      [
        7,
        1,
        1
      ],
      [
        7,
        6,
        1
      ],
      [
        8,
        2,
        1
      ],
      [
        8,
        6,
        1
      ],
      [
        9,
        0,
        1
      ],
      [
        9,
        9,
        2
      ],
      [
        9,
        10,
        1
      ],
      [
        9,
        11,
        1
      ],
      [
        10,
        1,
        1
      ],
      [
        10,
        9,
        1
      ],
      [
        11,
        2,
        1
      ],
      [
        11,
        9,
        1
      ],
      [
        12,
        0,
        1
      ],
      [
        12,
        12,
        2
      ],
      [
        12,
        13,
        1
      ],
      [
        12,
        14,
        1
      ],
      [
        13,
        1,
        1
      ],
      [
        13,
        12,
        1
      ],
      [
        14,
        2,
        1
      ],
      [
        14,
        12,
        1
      ]
    ],
    "nodeLabels": [
      "(42, 62)",
      "(42, 21)",
      "(42, 48)",
      "(33, 62)",
      "(33, 21)",
      "(33, 48)",
      "(35, 62)",
      "(35, 21)",
      "(35, 48)",
      "(51, 62)",
      "(51, 21)",
      "(51, 48)",
      "(57, 62)",
      "(57, 21)",
      "(57, 48)"
    ],
    "productCoordinates": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        0
      ],
      [
        1,
        1
      ],
      [
        1,
        2
      ],
      [
        2,
        0
      ],
      [
        2,
        1
      ],
      [
        2,
        2
      ],
      [
        3,
        0
      ],
      [
        3,
        1
      ],
      [
        3,
        2
      ],
      [
        4,
        0
      ],
      [
        4,
        1
      ],
      [
        4,
        2
      ]
    ],
    "factors": [
      {
        "title": "First elliptic factor",
        "field": 67,
        "ell": 3,
        "traces": [
          4
        ],
        "trace": 4,
        "image": "graphs/products/f67-t4-l3-1.svg",
        "nodes": [
          [
            120,
            78,
            0
          ],
          [
            120.0,
            27.0,
            1
          ],
          [
            203.0,
            78.0,
            1
          ],
          [
            120.0,
            129.0,
            1
          ],
          [
            37.0,
            78.0,
            1
          ]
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
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 42",
          "j = 33",
          "j = 35",
          "j = 51",
          "j = 57"
        ],
        "nodeDetails": [
          "y² = x³ + 2x + 55",
          "y² = x³ + x + 65",
          "y² = x³ + x + 46",
          "y² = x³ + 2x + 39",
          "y² = x³ + 2x + 8"
        ]
      },
      {
        "title": "Second elliptic factor",
        "field": 67,
        "ell": 3,
        "traces": [
          -13
        ],
        "trace": -13,
        "image": "graphs/products/f67-t-13-l3-2.svg",
        "nodes": [
          [
            120,
            85,
            0
          ],
          [
            48,
            85,
            1
          ],
          [
            192,
            85,
            1
          ]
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
            2,
            0,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 62",
          "j = 21",
          "j = 48"
        ],
        "nodeDetails": [
          "y² = x³ + x + 61",
          "y² = x³ + x + 18",
          "y² = x³ + 2x + 21"
        ]
      }
    ],
    "legendTitle": "",
    "layerNames": [
      ""
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "Three copies of a star. Solid teal lines change the first elliptic curve. Dashed plum lines change the second."
  },
  {
    "id": "prod-two-triangles",
    "title": "Two copies of a volcano",
    "family": "product",
    "field": 463,
    "ell": 3,
    "traces": [
      1,
      32
    ],
    "label": "18 vertices",
    "summary": "Each column is the nine-vertex volcano with a triangular crater. The horizontal edges identify matching second-factor curves across the two copies.",
    "image": "graphs/products/two-triangles.svg",
    "viewBox": [
      0,
      0,
      600,
      390
    ],
    "nodes": [
      [
        167.0,
        111.38,
        0
      ],
      [
        167.0,
        211.5,
        0
      ],
      [
        167.0,
        311.62,
        0
      ],
      [
        167.0,
        78.0,
        0
      ],
      [
        167.0,
        144.75,
        0
      ],
      [
        167.0,
        178.12,
        0
      ],
      [
        167.0,
        244.88,
        0
      ],
      [
        167.0,
        278.25,
        0
      ],
      [
        167.0,
        345.0,
        0
      ],
      [
        460.0,
        111.38,
        0
      ],
      [
        460.0,
        211.5,
        0
      ],
      [
        460.0,
        311.62,
        0
      ],
      [
        460.0,
        78.0,
        0
      ],
      [
        460.0,
        144.75,
        0
      ],
      [
        460.0,
        178.12,
        0
      ],
      [
        460.0,
        244.88,
        0
      ],
      [
        460.0,
        278.25,
        0
      ],
      [
        460.0,
        345.0,
        0
      ]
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
        0,
        9,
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
        10,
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
        7,
        1
      ],
      [
        2,
        8,
        1
      ],
      [
        2,
        11,
        1
      ],
      [
        3,
        0,
        1
      ],
      [
        3,
        12,
        1
      ],
      [
        4,
        0,
        1
      ],
      [
        4,
        13,
        1
      ],
      [
        5,
        1,
        1
      ],
      [
        5,
        14,
        1
      ],
      [
        6,
        1,
        1
      ],
      [
        6,
        15,
        1
      ],
      [
        7,
        2,
        1
      ],
      [
        7,
        16,
        1
      ],
      [
        8,
        2,
        1
      ],
      [
        8,
        17,
        1
      ],
      [
        9,
        0,
        1
      ],
      [
        9,
        10,
        1
      ],
      [
        9,
        11,
        1
      ],
      [
        9,
        12,
        1
      ],
      [
        9,
        13,
        1
      ],
      [
        10,
        1,
        1
      ],
      [
        10,
        9,
        1
      ],
      [
        10,
        11,
        1
      ],
      [
        10,
        14,
        1
      ],
      [
        10,
        15,
        1
      ],
      [
        11,
        2,
        1
      ],
      [
        11,
        9,
        1
      ],
      [
        11,
        10,
        1
      ],
      [
        11,
        16,
        1
      ],
      [
        11,
        17,
        1
      ],
      [
        12,
        3,
        1
      ],
      [
        12,
        9,
        1
      ],
      [
        13,
        4,
        1
      ],
      [
        13,
        9,
        1
      ],
      [
        14,
        5,
        1
      ],
      [
        14,
        10,
        1
      ],
      [
        15,
        6,
        1
      ],
      [
        15,
        10,
        1
      ],
      [
        16,
        7,
        1
      ],
      [
        16,
        11,
        1
      ],
      [
        17,
        8,
        1
      ],
      [
        17,
        11,
        1
      ]
    ],
    "nodeLabels": [
      "(14, 286)",
      "(14, 381)",
      "(14, 455)",
      "(14, 141)",
      "(14, 293)",
      "(14, 127)",
      "(14, 153)",
      "(14, 6)",
      "(14, 316)",
      "(188, 286)",
      "(188, 381)",
      "(188, 455)",
      "(188, 141)",
      "(188, 293)",
      "(188, 127)",
      "(188, 153)",
      "(188, 6)",
      "(188, 316)"
    ],
    "productCoordinates": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        1,
        0
      ],
      [
        1,
        1
      ],
      [
        1,
        2
      ],
      [
        1,
        3
      ],
      [
        1,
        4
      ],
      [
        1,
        5
      ],
      [
        1,
        6
      ],
      [
        1,
        7
      ],
      [
        1,
        8
      ]
    ],
    "factors": [
      {
        "title": "First elliptic factor",
        "field": 463,
        "ell": 3,
        "traces": [
          1
        ],
        "trace": 1,
        "image": "graphs/products/f463-t1-l3-1.svg",
        "nodes": [
          [
            51,
            78,
            0
          ],
          [
            189,
            78,
            0
          ]
        ],
        "edges": [
          [
            0,
            1,
            1
          ],
          [
            1,
            0,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 14",
          "j = 188"
        ],
        "nodeDetails": [
          "y² = x³ + 3x + 209",
          "y² = x³ + x + 77"
        ]
      },
      {
        "title": "Second elliptic factor",
        "field": 463,
        "ell": 3,
        "traces": [
          32
        ],
        "trace": 32,
        "image": "graphs/products/f463-t32-l3-2.svg",
        "nodes": [
          [
            120.0,
            54.0,
            0
          ],
          [
            151.18,
            90.0,
            0
          ],
          [
            88.82,
            90.0,
            0
          ],
          [
            75.96,
            22.76,
            1
          ],
          [
            164.04,
            22.76,
            1
          ],
          [
            216.87,
            81.24,
            1
          ],
          [
            172.83,
            130.0,
            1
          ],
          [
            67.17,
            130.0,
            1
          ],
          [
            23.13,
            81.24,
            1
          ]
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
            2,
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
            7,
            1
          ],
          [
            2,
            8,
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
            2,
            1
          ],
          [
            8,
            2,
            1
          ]
        ],
        "viewBox": [
          0,
          0,
          240,
          156
        ],
        "nodeLabels": [
          "j = 286",
          "j = 381",
          "j = 455",
          "j = 141",
          "j = 293",
          "j = 127",
          "j = 153",
          "j = 6",
          "j = 316"
        ],
        "nodeDetails": [
          "y² = x³ + x + 127",
          "y² = x³ + x + 37",
          "y² = x³ + 3x + 398",
          "y² = x³ + 3x + 147",
          "y² = x³ + x + 421",
          "y² = x³ + 3x + 404",
          "y² = x³ + x + 342",
          "y² = x³ + 3x + 79",
          "y² = x³ + x + 179"
        ]
      }
    ],
    "legendTitle": "",
    "layerNames": [
      ""
    ],
    "figureLinkLabel": "Open diagram",
    "imageAlt": "Two copies of a volcano. Solid teal lines change the first elliptic curve. Dashed plum lines change the second."
  }
];
