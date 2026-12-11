(() => {
  "use strict";

  const disclosure = document.getElementById("field-atlas");
  const host = document.getElementById("atlas-explorer");
  if (!disclosure || !host) return;

  const dataUrl = new URL("atlas-data.js", document.currentScript.src).href;
  const svgNS = "http://www.w3.org/2000/svg";
  const mapColours = ["#6872b6", "#0e948b", "#c86e21"];
  const edgeColours = ["#197f88", "#b86b2e"];
  const format = new Intl.NumberFormat("en-AU");
  let started = false;

  function svgElement(name, attributes) {
    const element = document.createElementNS(svgNS, name);
    for (const [key, value] of Object.entries(attributes)) {
      element.setAttribute(key, value);
    }
    return element;
  }

  function pointBounds(points) {
    const xs = points.map(point => point[0]);
    const ys = points.map(point => point[1]);
    return { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) };
  }

  // Vertex i * n + j represents the product of factor vertices i and j.
  function productEdges(first, second) {
    const directions = [[], []];
    for (const [s, t, w] of first.edges) {
      for (let j = 0; j < second.size; j++) {
        directions[0].push([s * second.size + j, t * second.size + j, w]);
      }
    }
    for (const [s, t, w] of second.edges) {
      for (let i = 0; i < first.size; i++) {
        directions[1].push([i * second.size + s, i * second.size + t, w]);
      }
    }
    return directions;
  }

  function makeComponent([t1, t2, kernels, xy], factors) {
    const points = [];
    for (let j = 0; j < xy.length; j += 2) {
      points.push([xy[j] / 100, xy[j + 1] / 100]);
    }
    const first = factors[t1], second = factors[t2];
    return {
      t1, t2, kernels, points, first, second,
      category: Number(first.depth > 0) + Number(second.depth > 0),
      bounds: pointBounds(points),
      edges: productEdges(first, second),
    };
  }

  function dotPath(points) {
    return points.map(([x, y]) => `M${x} ${y}h.001`).join("");
  }

  function linePath(points, edges) {
    return edges.filter(([s, t]) => s !== t)
      .map(([s, t]) => `M${points[s].join(" ")}L${points[t].join(" ")}`).join("");
  }

  function option(value) {
    const choice = document.createElement("option");
    choice.value = value;
    choice.textContent = value;
    return choice;
  }

  function mount(data) {
    host.innerHTML = `
      <p class="fa-intro">Select a component on the map or by its two Frobenius traces. Each dot represents an abelian surface. The elliptic factors have distinct CM fields and their positive traces differ modulo 3.</p>
      <div class="fa-choices">
        <label>First trace <select class="fa-first"></select></label>
        <label>Second trace <select class="fa-second"></select></label>
      </div>
      <figure class="fa-map-figure">
        <svg class="fa-map" viewBox="32 133 840 463" role="img" aria-label="Field atlas of 532 product components over the field of 463 elements"></svg>
        <figcaption class="fa-key"><span>Factors with positive depth</span>
          <span><i style="--fa-dot:#6872b6"></i>0</span>
          <span><i style="--fa-dot:#0e948b"></i>1</span>
          <span><i style="--fa-dot:#c86e21"></i>2</span>
        </figcaption>
      </figure>
      <div class="fa-detail">
        <svg class="fa-closeup" viewBox="0 0 320 208" role="img"></svg>
        <div class="fa-reading">
          <h3 class="fa-title"></h3>
          <p class="fa-totals" aria-live="polite" aria-atomic="true"></p>
          <div class="fa-filter" role="group" aria-label="Show isogenies by factor">
            <button type="button" class="fa-both">Both factors</button>
            <button type="button" class="fa-one"></button>
            <button type="button" class="fa-two"></button>
          </div>
          <p class="fa-caption"></p>
        </div>
      </div>
      <p class="fa-credit">Field atlas inspired by <a href="https://mkor.je/files/austms-2026.pdf#page=32">Max Kortge’s AustMS presentation</a>.</p>`;

    const get = name => host.querySelector(".fa-" + name);
    const map = get("map");
    const closeup = get("closeup");
    const firstSelect = get("first"), secondSelect = get("second");
    const filters = [get("both"), get("one"), get("two")];
    const items = data.components.map(row => makeComponent(row, data.factors));
    let selected;
    let filter = 0;

    const paths = mapColours.map(() => ({ lines: [], dots: [] }));
    for (const item of items) {
      const group = paths[item.category];
      group.lines.push(linePath(item.points, item.edges.flat()));
      group.dots.push(dotPath(item.points));
    }
    paths.forEach((paths, index) => {
      map.append(svgElement("path", { d: paths.lines.join(""), fill: "none", stroke: mapColours[index], "stroke-width": .64, opacity: .72 }));
      map.append(svgElement("path", { d: paths.dots.join(""), fill: "none", stroke: mapColours[index], "stroke-width": 1.9, "stroke-linecap": "round" }));
    });
    const outline = svgElement("rect", { fill: "none", stroke: "#173c44", "stroke-width": 1.8, rx: 3 });
    map.append(outline);

    for (const trace of new Set(items.map(row => row.t1))) firstSelect.append(option(trace));

    function drawDetail() {
      const { t1, t2, kernels, points, bounds, edges } = selected;
      // Preserve the source packing in the overview. Eight components contain a
      // coincident pair of vertices; separate these in the enlargement.
      const width = bounds.right - bounds.left, height = bounds.bottom - bounds.top;
      const scale = Math.min(286 / Math.max(width, .001), 171 / Math.max(height, .001));
      const positions = points.map(([x, y]) => [
        160 + (x - (bounds.left + bounds.right) / 2) * scale,
        104 + (y - (bounds.top + bounds.bottom) / 2) * scale,
      ]);
      const seen = new Map();
      let separated = false;
      points.forEach(([x, y], index) => {
        const key = x + "," + y;
        if (seen.has(key)) {
          positions[seen.get(key)][0] -= 4;
          positions[index][0] += 4;
          separated = true;
        } else seen.set(key, index);
      });
      const radius = points.length > 80 ? 1.8 : points.length > 16 ? 2.7 : 3.8;
      closeup.replaceChildren();
      closeup.setAttribute("aria-label", `Degree-three isogenies in the product with traces ${t1} and ${t2}. ${points.length} vertices.`);
      let visibleKernels = 0;
      edges.forEach((arrows, direction) => {
        if (filter && direction !== filter - 1) return;
        for (const [s, t, w] of arrows) {
          const [x, y] = positions[s];
          visibleKernels += (s === t ? 1 : 2) * w;
          let d;
          if (s === t) {
            const sign = direction ? 1 : -1;
            const loop = radius + 3.5;
            d = `M${x} ${y}c${sign * loop * 2} ${-loop * 2.4} ${sign * loop * 2.5} ${loop} 0 0`;
          } else d = `M${x} ${y}L${positions[t].join(" ")}`;
          const edge = svgElement("path", { d, fill: "none", stroke: edgeColours[direction], "stroke-width": points.length > 80 ? .72 : 1.48, "stroke-linecap": "round" });
          const title = svgElement("title", {});
          title.textContent = s === t
            ? `Vertex ${s}: ${w} loop${w === 1 ? "" : "s"} from the trace-${direction ? t2 : t1} factor`
            : `Vertices ${s} and ${t}: ${w} kernel${w === 1 ? "" : "s"} in each direction`;
          edge.append(title);
          closeup.append(edge);
        }
      });
      closeup.append(svgElement("path", { d: dotPath(positions), fill: "none", stroke: "#253d49", "stroke-width": radius * 2, "stroke-linecap": "round", "pointer-events": "none" }));
      get("title").textContent = `Traces ${t1} and ${t2}`;
      get("totals").textContent = filter
        ? `${format.format(points.length)} surfaces · ${format.format(visibleKernels)} of ${format.format(kernels)} rational kernels`
        : `${format.format(points.length)} surfaces · ${format.format(kernels)} rational kernels`;
      get("caption").textContent = (filter
        ? `Only the trace-${filter === 1 ? t1 : t2} factor moves. Each line can be followed in either direction.`
        : "Each isogeny changes one factor of the product. Select a trace to see its moves.") +
        (separated ? " Two overlapping vertices are separated in this view." : "");
      filters.forEach((button, index) => button.setAttribute("aria-pressed", String(index === filter)));
    }

    function select(item) {
      selected = item;
      filter = 0;
      const { t1, t2, bounds } = item;
      firstSelect.value = t1;
      const subset = items.filter(row => row.t1 === t1);
      secondSelect.replaceChildren(...subset.map(row => option(row.t2)));
      secondSelect.value = t2;
      outline.setAttribute("x", bounds.left - 3.8);
      outline.setAttribute("y", bounds.top - 3.8);
      outline.setAttribute("width", bounds.right - bounds.left + 7.6);
      outline.setAttribute("height", bounds.bottom - bounds.top + 7.6);
      filters[1].textContent = `Trace ${t1}`;
      filters[2].textContent = `Trace ${t2}`;
      drawDetail();
    }

    function changePair() {
      const subset = items.filter(row => row.t1 === Number(firstSelect.value));
      select(subset.find(row => row.t2 === Number(secondSelect.value)) || subset[0]);
    }
    firstSelect.addEventListener("change", changePair);
    secondSelect.addEventListener("change", changePair);
    filters.forEach((button, index) => button.addEventListener("click", () => {
      filter = index;
      drawDetail();
    }));

    map.addEventListener("click", event => {
      const transform = map.getScreenCTM();
      if (!transform) return;
      const local = new DOMPoint(event.clientX, event.clientY).matrixTransform(transform.inverse());
      let best = null;
      let bestDistance = (15 / Math.max(.01, transform.a)) ** 2;
      for (const item of items) {
        for (const [x, y] of item.points) {
          const distance = (x - local.x) ** 2 + (y - local.y) ** 2;
          if (distance < bestDistance) {
            best = item;
            bestDistance = distance;
          }
        }
      }
      if (best) select(best);
    });
    select(items.find(row => row.t1 === 13 && row.t2 === 14) || items[0]);
  }

  function load() {
    if (!disclosure.open || started) return;
    started = true;
    if (window.ISOGENY_FIELD_ATLAS) {
      mount(window.ISOGENY_FIELD_ATLAS);
      return;
    }
    host.setAttribute("aria-busy", "true");
    host.textContent = "Loading field atlas…";
    const script = document.createElement("script");
    script.src = dataUrl;
    script.onload = () => {
      host.removeAttribute("aria-busy");
      mount(window.ISOGENY_FIELD_ATLAS);
    };
    script.onerror = () => {
      host.removeAttribute("aria-busy");
      host.textContent = "The atlas data could not be loaded. Close and reopen to retry.";
      script.remove();
      started = false;
    };
    document.head.append(script);
  }
  disclosure.addEventListener("toggle", load);
  load();
})();
