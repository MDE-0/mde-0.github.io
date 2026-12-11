(() => {
  "use strict";

  const host = document.getElementById("graph-explorer");
  const originals = window.ISOGENY_GRAPHS ?? [];
  const families = [
    { name: "Glued surfaces", kind: "glued", graphs: [...originals, ...(window.ISOGENY_GLUED_EXAMPLES ?? [])] },
    { name: "Elliptic curves", kind: "elliptic", graphs: window.ISOGENY_FACTOR_EXAMPLES ?? [] },
    { name: "Cartesian products", kind: "product", graphs: window.ISOGENY_PRODUCT_EXAMPLES ?? [] },
    { name: "Elliptic powers", kind: "power", graphs: [...(window.ISOGENY_POWER_EXAMPLES ?? []), ...(window.ISOGENY_SLIDE_EXAMPLES ?? [])] }
  ].filter(family => family.graphs.length);
  if (!host) return;
  if (!families.length) {
    host.innerHTML = '<figure class="graph-fallback"><img src="graphs/glued-f67-615.svg" alt="A degree-three isogeny component with 615 vertices."><figcaption><a href="graphs/glued-f67-615.svg">Open the original figure</a></figcaption></figure>';
    return;
  }

  const colours = ["#086677", "#b46a0d", "#b04b72", "#6952a5", "#3681ba"];
  const factorNames = ["First factor", "Second factor"];
  const defaultFactorColours = ["#087083", "#93456b"];
  const number = new Intl.NumberFormat("en-AU");
  const limit = (value, low, high) => Math.min(high, Math.max(low, value));
  const familyButtons = [];

  host.innerHTML = `
    <figure class="ig-figure">
      <span class="ig-announcement ig-sr" role="status"></span>
      <div class="ig-frame">
        <div class="ig-families" role="group" aria-label="Graph families"></div>
        <aside class="ig-power-note" hidden aria-labelledby="ig-power-title">
          <h3 id="ig-power-title">Why these graphs differ</h3>
          <p>In the threefold example over 𝔽₄₁, the elliptic curve has trace 12 and 3 splits in its endomorphism field. The resulting cycle has just two vertices and 26 rational kernels in each direction. Max Kortge’s <a href="https://mkor.je/files/austms-2026.pdf#page=47">slide 14</a> shows surfaces geometrically isogenous to E² at the ramified prime 2. Dashes on the slide mark isogenies that require a field extension. <a href="https://mkor.je/files/austms-2026.pdf#page=48">Slide 15</a> adds a principal polarisation and uses (2,2)-isogenies.</p>
          <p class="ig-power-pair" hidden><a href="?graph=kortge-f41-slide14#graph-heading">Kortge’s 22-vertex component</a> and the <a href="?graph=power-f1681-ramified#graph-heading">weighted example over 𝔽₄₁²</a> have the same pattern of neighbours once you forget edge directions and kernel multiplicities.</p>
        </aside>
        <div class="ig-toolbar">
          <div class="ig-picker">
            <label for="ig-example">Example</label>
            <select class="ig-example" id="ig-example"></select>
          </div>
          <div class="ig-stepper" role="group" aria-label="Browse examples in this family">
            <button type="button" class="ig-prev" aria-label="Previous example">Previous</button>
            <button type="button" class="ig-next" aria-label="Next example">Next</button>
          </div>
        </div>
        <div class="ig-product" hidden>
          <div class="ig-factors"></div>
          <p class="ig-product-guide"><strong>Product graph</strong> Select a vertex to see its two coordinates above.</p>
        </div>
        <div class="ig-drawings" hidden>
          <div class="ig-drawing-row">
            <div class="ig-drawing-options" role="group" aria-label="Product drawing"></div>
            <label class="ig-copy-label">Highlight a copy <select class="ig-copy"></select></label>
          </div>
          <p class="ig-drawing-description"></p>
        </div>
        <div class="ig-stage-wrap">
          <div class="ig-stage" tabindex="0" role="group" aria-label="Explore the isogeny graph" aria-describedby="ig-help">
            <img class="ig-art" draggable="false" alt="">
            <canvas class="ig-overlay" aria-hidden="true"></canvas>
          </div>
          <span id="ig-help" class="ig-sr"><span class="ig-help-selection"></span> Press Enter to inspect the vertex nearest the centre. When zoomed in, drag or use the arrow keys to pan. Press Escape to clear the selection.</span>
          <div class="ig-controls" role="group" aria-label="Graph view">
            <button type="button" class="ig-minus" aria-label="Zoom out" title="Zoom out">−</button>
            <button type="button" class="ig-plus" aria-label="Zoom in" title="Zoom in">+</button>
            <button type="button" class="ig-fit" title="Fit the complete graph">Fit</button>
          </div>
        </div>
        <div class="ig-footer">
          <div class="ig-legend"></div>
          <button type="button" class="ig-inspect" aria-expanded="false" aria-controls="ig-vertex-panel">Inspect a vertex</button>
        </div>
        <div class="ig-panel" id="ig-vertex-panel" hidden>
          <div class="ig-vertex-head">
            <div class="ig-strip">
              <label class="ig-vertex-title" for="ig-vertex-id">Vertex</label>
              <input class="ig-id" id="ig-vertex-id" type="number" min="0" step="1" inputmode="numeric">
              <select class="ig-named-vertex" id="ig-named-vertex" hidden></select>
              <span class="ig-depth"></span>
            </div>
            <button type="button" class="ig-clear">Clear</button>
          </div>
          <p class="ig-node-detail" hidden></p>
          <p class="ig-kernels" aria-live="polite"></p>
          <div class="ig-neighbours" role="group" aria-label="Follow an outgoing isogeny"></div>
        </div>
      </div>
      <figcaption class="ig-caption">
        <div class="ig-caption-head"><p class="ig-parameters"></p><a class="ig-original">Open figure</a></div>
        <p class="ig-counts"></p>
        <p class="ig-summary"></p>
        <p class="ig-explanation" hidden></p>
        <p class="ig-credit" hidden></p>
      </figcaption>
    </figure>`;

  const get = name => host.querySelector(".ig-" + name);
  const stage = get("stage");
  const art = get("art");
  const canvas = get("overlay");
  const pen = canvas.getContext("2d");
  const vertexInput = get("id");
  const namedVertex = get("named-vertex");
  const exampleSelect = get("example");
  const previous = get("prev");
  const next = get("next");
  const panel = get("panel");
  const inspector = get("inspect");
  const minus = get("minus");
  const plus = get("plus");
  let family, graph, drawing, frame, outgoing;
  let factorColours = defaultFactorColours;
  const copySelect = get("copy");
  let factorViews = [];
  let width = 1, height = 1, scale = 1;
  let cx = 0, cy = 0, zoom = 1, selected = null, hover = null, pointer = null;
  let queued = false;

  function screenPoint(index) {
    const [x, y] = drawing.nodes[index];
    return [(x - cx) * scale + width / 2, (y - cy) * scale + height / 2];
  }

  function nearest(x, y, radius = Infinity) {
    let minSquared = radius * radius;
    let found = null;
    const worldX = cx + (x - width / 2) / scale;
    const worldY = cy + (y - height / 2) / scale;
    drawing.nodes.forEach(([nx, ny], index) => {
      const squared = ((nx - worldX) ** 2 + (ny - worldY) ** 2) * scale * scale;
      if (squared < minSquared) {
        minSquared = squared;
        found = index;
      }
    });
    return found;
  }

  function mark(x, y, radius, colour) {
    pen.beginPath();
    pen.arc(x, y, radius, 0, 2 * Math.PI);
    pen.fillStyle = colour;
    pen.fill();
    pen.strokeStyle = "#fff";
    pen.lineWidth = 1.4;
    pen.stroke();
  }

  function drawEdge(x, y, tx, ty, loop, axis, style) {
    const incidence = graph.edgeMode === "incidence";
    const dashed = style === "dashed" || factorDashed(axis);
    pen.strokeStyle = factorColours[axis] ?? (family.kind === "product" || incidence ? "#474a44" : "#086677");
    pen.fillStyle = pen.strokeStyle;
    pen.lineWidth = 1.7;
    pen.beginPath();
    if (loop) {
      if (dashed) pen.setLineDash([4, 2]);
      pen.arc(x, y + (dashed ? 8 : -8), 7, 0, 2 * Math.PI);
      pen.stroke();
      if (dashed) pen.setLineDash([]);
      return;
    }
    const distance = Math.hypot(tx - x, ty - y);
    if (distance < 1) return;
    const ux = (tx - x) / distance, uy = (ty - y) / distance;
    pen.moveTo(x, y);
    pen.lineTo(tx, ty);
    if (dashed) pen.setLineDash([5, 3]);
    pen.stroke();
    if (dashed) pen.setLineDash([]);
    if (distance < 17 || incidence) return;
    const headX = tx - 5 * ux, headY = ty - 5 * uy;
    pen.beginPath();
    pen.moveTo(headX, headY);
    pen.lineTo(headX - 6 * ux - 3 * uy, headY - 6 * uy + 3 * ux);
    pen.lineTo(headX - 6 * ux + 3 * uy, headY - 6 * uy - 3 * ux);
    pen.closePath();
    pen.fill();
  }

  function drawCopy() {
    const axis = drawing.fixedFactor;
    const fixed = Number(copySelect.value);
    const colour = factorColours[1 - axis];
    const inCopy = index => graph.productCoordinates[index][axis] === fixed;
    pen.strokeStyle = colour;
    pen.lineWidth = 2.5;
    if (factorDashed(1 - axis)) pen.setLineDash([5, 3]);
    pen.beginPath();
    for (const [source, target] of graph.edges) {
      if (source > target || !inCopy(source) || !inCopy(target)) continue;
      const [x, y] = screenPoint(source);
      if (source === target) {
        if (!graph.factors[1-axis].edges.some(([a, b]) => a === b && a === graph.productCoordinates[source][1-axis])) continue;
        pen.moveTo(x + 7, y - 8);
        pen.arc(x, y - 8, 7, 0, 2 * Math.PI);
      } else {
        const [tx, ty] = screenPoint(target);
        pen.moveTo(x, y);
        pen.lineTo(tx, ty);
      }
    }
    pen.stroke();
    pen.setLineDash([]);
    graph.productCoordinates.forEach((_, index) => {
      if (inCopy(index)) mark(...screenPoint(index), 4.4, colour);
    });
  }

  function draw() {
    queued = false;
    if (!graph) return;
    const [vx, vy] = drawing.viewBox;
    const ratio = Math.min((width - 18) / frame.width, (height - 18) / frame.height);
    scale = Math.max(.01, ratio * zoom);
    const offsetX = (vx - cx) * scale + width / 2;
    const offsetY = (vy - cy) * scale + height / 2;
    art.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
    stage.dataset.zoomed = String(zoom > 1);
    stage.dataset.selected = String(selected !== null);
    stage.dataset.copy = String(Boolean(graph.drawings && copySelect.value !== ""));
    minus.disabled = zoom <= 1;
    plus.disabled = zoom >= 12;
    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
    if (!pen) return;
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    pen.clearRect(0, 0, width, height);
    if (graph.drawings && copySelect.value !== "") drawCopy();
    if (selected !== null) {
      const [x, y] = screenPoint(selected);
      for (const [target, , style] of outgoing[selected]) {
        const [tx, ty] = screenPoint(target);
        drawEdge(x, y, tx, ty, target === selected, movingFactor(selected, target), style);
      }
      for (const [target] of outgoing[selected]) {
        const [tx, ty] = screenPoint(target);
        mark(tx, ty, 4, layerColour(graph.nodes[target][2]));
      }
      mark(x, y, 6, graph.drawings ? "#98590a" : "#163b42");
    }
    if (hover !== null && hover !== selected) {
      const [x, y] = screenPoint(hover);
      pen.beginPath();
      pen.arc(x, y, 7, 0, Math.PI * 2);
      pen.strokeStyle = "#174d55";
      pen.lineWidth = 1.6;
      pen.stroke();
    }
  }

  function schedule() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(draw);
    }
  }

  function fit() {
    zoom = 1;
    cx = frame.x + frame.width / 2;
    cy = frame.y + frame.height / 2;
    schedule();
  }

  function clampCentre() {
    cx = limit(cx, frame.x, frame.x + frame.width);
    cy = limit(cy, frame.y, frame.y + frame.height);
  }

  function magnify(factor, anchorX = width / 2, anchorY = height / 2) {
    const next = limit(zoom * factor, 1, 12);
    if (next === 1) return fit();
    const ratio = next / zoom;
    cx += (anchorX - width / 2) * (1 - 1 / ratio) / scale;
    cy += (anchorY - height / 2) * (1 - 1 / ratio) / scale;
    zoom = next;
    clampCentre();
    schedule();
  }

  function label(index) {
    return graph.nodeLabels?.[index] ?? String(index);
  }

  function layerColour(depth) {
    return graph.layerColors?.[depth] ?? colours[depth] ?? colours[0];
  }

  function layerDescription(depth) {
    if (graph.layerNames) return graph.layerNames[depth] ?? "";
    if (family.kind === "elliptic") return depth ? `Depth ${depth}` : "Crater";
    if (family.kind === "glued") return depth ? `Distance ${depth} from core` : "Product core";
    return "";
  }

  function movingFactor(source, target) {
    if (!graph.productCoordinates || source === target) return;
    const start = graph.productCoordinates[source], end = graph.productCoordinates[target];
    return start[0] !== end[0] ? 0 : 1;
  }

  function factorDashed(axis) {
    return graph.factorDashes?.[axis] ?? (axis === 1);
  }

  function makeSvg(name, attributes) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    return element;
  }

  function mountFactors() {
    const section = get("product"), row = get("factors");
    row.replaceChildren();
    factorViews = [];
    section.hidden = !graph.productCoordinates;
    if (section.hidden) return;
    graph.factors.forEach((factor, axis) => {
      const figure = document.createElement("figure");
      figure.className = "ig-factor";
      figure.style.setProperty("--factor-colour", factorColours[axis]);
      figure.style.setProperty("--factor-line", factorDashed(axis) ? "dashed" : "solid");
      const caption = document.createElement("figcaption");
      const name = document.createElement("span"), title = document.createElement("span");
      name.className = "ig-factor-name";
      name.textContent = factor.title;
      title.className = "ig-factor-title";
      title.textContent = `Trace ${String(factor.trace).replace("-", "−")}`;
      caption.append(name, title);

      const [x, y, w, h] = factor.viewBox;
      const diagram = makeSvg("svg", {
        viewBox: factor.viewBox.join(" "), role: "img",
        "aria-label": factor.imageAlt ?? `${factor.title}, ${factor.nodes.length} vertices`
      });
      const image = makeSvg("image", {x, y, width: w, height: h, href: factor.image});
      const ring = makeSvg("g", {visibility: "hidden", fill: "none"});
      const radius = Math.min(w, h) * .105;
      for (const [stroke, thickness] of [["white", 5], [factorColours[axis], 2.5]]) {
        ring.append(makeSvg("circle", {r: radius, stroke, "stroke-width": thickness, "vector-effect": "non-scaling-stroke"}));
      }
      diagram.append(image, ring);
      const coordinate = document.createElement("p");
      coordinate.className = "ig-coordinate";
      figure.append(caption, diagram, coordinate);
      row.append(figure);
      factorViews.push({factor, ring, coordinate});
    });
  }

  function projectSelection(index) {
    factorViews.forEach(({factor, ring, coordinate}, axis) => {
      ring.setAttribute("visibility", index === null ? "hidden" : "visible");
      coordinate.textContent = "";
      if (index === null) return;
      const vertex = graph.productCoordinates[index][axis], [x, y] = factor.nodes[vertex];
      ring.setAttribute("transform", `translate(${x},${y})`);
      coordinate.textContent = factor.nodeLabels[vertex];
    });
  }

  function clearSelection() {
    selected = null;
    copySelect.value = "";
    hover = null;
    panel.hidden = true;
    inspector.setAttribute("aria-expanded", "false");
    projectSelection(null);
    schedule();
  }

  function inspect(index, focusInput = false, keepView = false) {
    if (index === null || !graph.nodes[index]) return;
    selected = index;
    hover = null;
    projectSelection(index);
    if (graph.drawings && copySelect.value !== "") copySelect.value = String(graph.productCoordinates[index][drawing.fixedFactor]);
    const [x, y] = drawing.nodes[index], depth = graph.nodes[index][2];
    const [sx, sy] = screenPoint(index);
    if (!keepView && (sx < 16 || sx > width - 16 || sy < 16 || sy > height - 16)) {
      cx = x;
      cy = y;
    }
    panel.hidden = false;
    inspector.setAttribute("aria-expanded", "true");
    const vertexControl = namedVertex.hidden ? vertexInput : namedVertex;
    vertexControl.value = index;
    get("depth").textContent = layerDescription(depth);
    const detail = get("node-detail");
    detail.textContent = graph.nodeDetails?.[index] ?? "";
    detail.hidden = !detail.textContent;
    const targets = outgoing[index];
    const incidence = graph.edgeMode === "incidence";
    if (incidence) {
      const dashed = targets.filter(([, , style]) => style === "dashed").length;
      get("kernels").textContent = `${targets.length} displayed connection${targets.length === 1 ? "" : "s"} (${targets.length - dashed} solid, ${dashed} dashed).`;
    } else {
      const total = targets.reduce((sum, [, weight]) => sum + weight, 0);
      const kernelType = graph.productCoordinates ? "coordinate kernel" : "kernel";
      get("kernels").textContent = `${total} outgoing ${kernelType}${total === 1 ? "" : "s"} to ${targets.length} target${targets.length === 1 ? "" : "s"}.`;
    }
    const neighbours = get("neighbours");
    neighbours.replaceChildren();
    for (const [target, weight, style] of targets) {
      const self = index === target;
      const chip = document.createElement(self ? "span" : "button");
      chip.className = self ? "ig-target ig-loop" : "ig-target";
      const axis = movingFactor(index, target);
      if (axis !== undefined) {
        chip.dataset.axis = axis;
        chip.style.setProperty("--factor-colour", factorColours[axis]);
        chip.style.setProperty("--factor-line", factorDashed(axis) ? "dashed" : "solid");
      }
      chip.textContent = self ? `${label(target)} (loop)` : label(target);
      const multiplicity = document.createElement("small");
      multiplicity.textContent = incidence ? style : `×${weight}`;
      chip.append(multiplicity);
      if (self && graph.productCoordinates) {
        const parts = [];
        graph.factors.forEach((factor, axis) => {
          const coordinate = graph.productCoordinates[index][axis];
          const loop = factor.edges.find(([from, to]) => from === coordinate && to === coordinate);
          if (loop) parts.push(`${factorNames[axis].toLowerCase()} ×${loop[2]}`);
        });
        if (parts.length) multiplicity.textContent += ` (${parts.join(", ")})`;
      }
      if (!self) {
        chip.type = "button";
        const change = axis === undefined ? "" : `, changing the ${factorNames[axis].toLowerCase()}`;
        const relation = incidence ? `${style} connection` : `${weight} kernel${weight === 1 ? "" : "s"}${change}`;
        chip.setAttribute("aria-label", `Visit ${label(target)}, ${relation}`);
        chip.addEventListener("click", event => inspect(target, event.detail === 0));
      }
      neighbours.append(chip);
    }
    if (focusInput) vertexControl.focus({ preventScroll: true });
    schedule();
  }

  function updateGraphUrl() {
    if (!["https:", "http:"].includes(window.location.protocol)) return;
    const url = new URL(window.location.href);
    url.searchParams.set("graph", graph.id);
    if (graph.drawings && drawing !== graph.drawings[0]) url.searchParams.set("drawing", drawing.id);
    else url.searchParams.delete("drawing");
    url.hash = "graph-heading";
    const archiveOverview = document.querySelector('.index a[aria-current="true"]')?.hash === "#archive";
    window.history.replaceState({ ...window.history.state, archiveOverview }, "", url);
  }

  function showDrawing(chosen, keepView = false) {
    const previousZoom = zoom;
    const highlightCopy = keepView && selected !== null && copySelect.value !== "";
    drawing = chosen;
    const [vx, vy, vw, vh] = drawing.viewBox;
    art.style.width = `${vw}px`;
    art.style.height = `${vh}px`;
    art.alt = drawing.imageAlt ?? graph.imageAlt ?? `${graph.title}. Degree-${graph.ell} isogenies over the field with ${graph.field} elements.`;
    art.src = drawing.image;
    get("original").href = drawing.image;
    frame = { x: vx, y: vy, width: vw, height: vh };
    if (graph.fitToNodes ?? (originals.includes(graph) && graph.nodes.length > 10)) {
      const xs = drawing.nodes.map(node => node[0]), ys = drawing.nodes.map(node => node[1]);
      const x = Math.min(...xs) - 10, y = Math.min(...ys) - 10;
      frame = { x, y, width: Math.max(...xs) - x + 10, height: Math.max(...ys) - y + 10 };
    }
    hover = null;
    fit();
    if (keepView && previousZoom > 1) {
      zoom = previousZoom;
      if (selected !== null) [cx, cy] = drawing.nodes[selected];
    }
    if (!graph.drawings) return;
    const buttons = get("drawing-options").children;
    graph.drawings.forEach((entry, i) => buttons[i].setAttribute("aria-pressed", String(entry === chosen)));
    get("drawing-description").textContent = drawing.description;
    copySelect.replaceChildren(new Option("All copies", ""));
    const axis = drawing.fixedFactor;
    graph.factors[axis].nodeLabels.forEach((label, i) => {
      copySelect.add(new Option(`${axis === 0 ? "j₁" : "j₂"} = ${label.replace(/^j\s*=\s*/i, "")}`, String(i)));
    });
    copySelect.value = highlightCopy ? String(graph.productCoordinates[selected][axis]) : "";
  }

  function mountDrawings(requested) {
    get("drawings").hidden = !graph.drawings;
    get("product-guide").hidden = Boolean(graph.drawings);
    stage.dataset.multiview = String(Boolean(graph.drawings));
    const options = get("drawing-options");
    options.replaceChildren();
    for (const entry of graph.drawings ?? []) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = entry.label;
      button.addEventListener("click", () => {
        if (entry === drawing) return;
        showDrawing(entry, true);
        updateGraphUrl();
        get("announcement").textContent = entry.label + (selected === null ? "." : `. Selected surface ${label(selected)}.`);
      });
      options.append(button);
    }
    showDrawing(graph.drawings?.find(entry => entry.id === requested) ?? graph.drawings?.[0] ?? graph);
  }

  function loadGraph(index, userSelected, requestedDrawing) {
    graph = family.graphs[index];
    family.index = index;
    exampleSelect.selectedIndex = index;
    previous.disabled = index === 0;
    next.disabled = index === family.graphs.length - 1;
    factorColours = graph.factorColours ?? defaultFactorColours;
    mountFactors();
    clearSelection();
    mountDrawings(requestedDrawing);
    if (userSelected) updateGraphUrl();
    const incidence = graph.edgeMode === "incidence";
    get("help-selection").textContent = incidence ? "Select a vertex to inspect the connections drawn on the slide." : "Select a vertex to inspect its outgoing kernels.";
    get("neighbours").setAttribute("aria-label", incidence ? "Follow a displayed connection" : "Follow an outgoing isogeny");
    get("original").textContent = graph.figureLinkLabel ?? "Original figure";
    outgoing = graph.nodes.map(() => []);
    let kernels = 0;
    for (const [source, target, weight, style] of graph.edges) {
      outgoing[source].push([target, weight, style]);
      if (incidence && source !== target) outgoing[target].push([source, weight, style]);
      if (!incidence) kernels += weight;
    }
    vertexInput.max = graph.nodes.length - 1;
    namedVertex.replaceChildren();
    const hasNames = Boolean(graph.nodeLabels && graph.nodes.length <= 100);
    namedVertex.hidden = !hasNames;
    vertexInput.hidden = hasNames;
    get("vertex-title").htmlFor = hasNames ? namedVertex.id : vertexInput.id;
    if (hasNames) {
      graph.nodes.forEach((_, i) => namedVertex.add(new Option(label(i), String(i))));
    }
    const legend = get("legend");
    const legendLabel = document.createElement("span");
    legendLabel.className = "ig-legend-title";
    legendLabel.textContent = graph.legendTitle ?? (family.kind === "glued" ? "Distance to core" : "Depth");
    legend.hidden = !legendLabel.textContent;
    legend.replaceChildren(legendLabel);
    const depths = [...new Set(graph.nodes.map(node => node[2]))].sort((a, b) => a - b);
    for (const depth of depths) {
      const item = document.createElement("span");
      item.className = "ig-legend-item";
      const dot = document.createElement("i");
      dot.style.setProperty("--dot", layerColour(depth));
      item.append(dot, String(depth));
      legend.append(item);
    }
    const params = get("parameters");
    if (graph.scopeLabel) {
      params.textContent = graph.scopeLabel;
    } else {
      const field = document.createElement("span");
      field.setAttribute("aria-label", `Field with ${graph.field} elements`);
      const sub = document.createElement("sub");
      sub.textContent = graph.field;
      field.append("𝔽", sub);
      params.replaceChildren(field);
      params.append(` · Degree ${graph.ell}`);
      if (family.kind === "power" && graph.dimension) params.append(` · Dimension ${graph.dimension}`);
      if (graph.traces?.length) {
        const traceLabel = graph.traceLabel ?? (family.kind === "power" ? "Trace of E" : graph.traces.length === 1 ? "Trace" : "Traces");
        const traces = graph.traces.map(t => String(t).replace("-", "−")).join(", ");
        params.append(` · ${traceLabel} ${traces}`);
      }
    }
    const count = graph.nodes.length;
    const kernelType = graph.productCoordinates ? "rational coordinate kernel" : "rational kernel";
    get("counts").textContent = graph.relationshipLabel ?? (incidence ? `${number.format(count)} displayed vertices` :
      `${number.format(count)} ${count === 1 ? "vertex" : "vertices"} · ${number.format(kernels)} ${kernelType}${kernels === 1 ? "" : "s"}`);
    get("summary").textContent = graph.summary;
    const explanation = get("explanation");
    explanation.textContent = graph.explanation ?? "";
    explanation.hidden = !explanation.textContent;
    const credit = get("credit");
    credit.replaceChildren();
    const sources = [graph.credit, graph.methodLink].filter(Boolean);
    credit.hidden = sources.length === 0;
    sources.forEach((source, index) => {
      if (index > 0) credit.append(" · ");
      const link = document.createElement("a");
      link.textContent = source.label;
      link.href = source.url;
      credit.append(link);
    });
    if (userSelected) get("announcement").textContent = `${graph.title}. Example ${index + 1} of ${family.graphs.length} in ${family.name}.`;
    if (graph.initialVertex !== undefined) inspect(graph.initialVertex, false, true);
  }

  function chooseFamily(chosen, userSelected, requestedDrawing) {
    family = chosen;
    get("power-note").hidden = family.kind !== "power";
    get("power-pair").hidden = family.kind !== "power" ||
      !["kortge-f41-slide14", "power-f1681-ramified"].every(id => family.graphs.some(record => record.id === id));
    exampleSelect.replaceChildren();
    family.graphs.forEach(g => exampleSelect.add(new Option(g.title, g.id)));
    familyButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(families[i] === family)));
    loadGraph(family.index, userSelected, requestedDrawing);
  }

  for (const entry of families) {
    entry.index = 0;
    const button = document.createElement("button");
    button.className = "ig-family";
    button.type = "button";
    button.textContent = entry.name;
    const quantity = document.createElement("span");
    quantity.className = "ig-quantity";
    quantity.textContent = entry.graphs.length;
    button.append(quantity);
    button.setAttribute("aria-label", `${entry.name}, ${entry.graphs.length} examples`);
    button.addEventListener("click", () => chooseFamily(entry, true));
    get("families").append(button);
    familyButtons.push(button);
  }
  exampleSelect.addEventListener("change", () => loadGraph(exampleSelect.selectedIndex, true));
  copySelect.addEventListener("change", () => {
    if (copySelect.value === "") return schedule();
    const axis = drawing.fixedFactor;
    const other = graph.productCoordinates[selected ?? graph.initialVertex ?? 0][1 - axis];
    const index = graph.productCoordinates.findIndex(pair => pair[axis] === Number(copySelect.value) && pair[1 - axis] === other);
    inspect(index);
  });
  previous.addEventListener("click", () => loadGraph(family.index - 1, true));
  next.addEventListener("click", () => loadGraph(family.index + 1, true));
  namedVertex.addEventListener("change", () => inspect(namedVertex.selectedIndex));

  function resize() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    schedule();
  }
  resize();
  function restoreGraph() {
    const search = new URLSearchParams(window.location.search);
    const id = search.get("graph") ?? "prod-f463-star-volcano";
    const chosen = families.find(f => f.graphs.some(g => g.id === id)) ?? families[0];
    const index = Math.max(0, chosen.graphs.findIndex(g => g.id === id));
    const requested = search.get("drawing");
    if (graph === chosen.graphs[index]) {
      const target = graph.drawings?.find(entry => entry.id === requested) ?? graph.drawings?.[0];
      if (target && drawing !== target) showDrawing(target, true);
      return;
    }
    chosen.index = index;
    chooseFamily(chosen, false, requested);
  }
  restoreGraph();
  window.addEventListener("popstate", restoreGraph);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
  else window.addEventListener("resize", resize);
  art.addEventListener("load", schedule);

  minus.addEventListener("click", () => magnify(1 / 1.6));
  plus.addEventListener("click", () => {
    const anchor = selected === null ? [] : screenPoint(selected);
    magnify(1.6, ...anchor);
  });
  get("fit").addEventListener("click", fit);
  inspector.addEventListener("click", () => inspect(selected ?? 0, true));
  get("clear").addEventListener("click", () => {
    clearSelection();
    inspector.focus({ preventScroll: true });
  });
  function chooseId() {
    if (vertexInput.value !== "" && vertexInput.validity.valid) inspect(vertexInput.valueAsNumber);
    else vertexInput.value = selected;
  }
  vertexInput.addEventListener("change", chooseId);
  vertexInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      chooseId();
    }
  });
  function localPoint(event) {
    const rect = stage.getBoundingClientRect();
    return [event.clientX - rect.left, event.clientY - rect.top];
  }
  stage.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    const [x, y] = localPoint(event);
    pointer = { id: event.pointerId, x, y, cx, cy, moved: false };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointermove", event => {
    if (!event.isPrimary) return;
    const [x, y] = localPoint(event);
    if (pointer?.id === event.pointerId) {
      const dx = x - pointer.x, dy = y - pointer.y;
      if (Math.hypot(dx, dy) > 5) pointer.moved = true;
      if (pointer.moved && zoom > 1) {
        cx = pointer.cx - dx / scale;
        cy = pointer.cy - dy / scale;
        clampCentre();
        stage.dataset.dragging = "true";
      }
      hover = null;
    } else if (event.pointerType !== "touch") {
      hover = nearest(x, y, 11);
    }
    schedule();
  });
  function release() {
    pointer = null;
    stage.dataset.dragging = "false";
  }
  stage.addEventListener("pointerup", event => {
    if (pointer?.id !== event.pointerId) return;
    if (!pointer.moved) {
      const [x, y] = localPoint(event);
      const index = nearest(x, y, event.pointerType === "touch" ? 22 : 12);
      if (index === null) clearSelection();
      else inspect(index);
    }
    release();
  });
  stage.addEventListener("pointercancel", release);
  stage.addEventListener("lostpointercapture", release);
  stage.addEventListener("pointerleave", () => { hover = null; schedule(); });
  stage.addEventListener("wheel", event => {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    magnify(Math.exp(-limit(event.deltaY, -100, 100) * .008), ...localPoint(event));
  }, { passive: false });
  stage.addEventListener("keydown", event => {
    const pan = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (pan[event.key] && zoom > 1) {
      event.preventDefault();
      const [dx, dy] = pan[event.key];
      cx += dx * width * .12 / scale;
      cy += dy * height * .12 / scale;
      clampCentre();
      schedule();
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      inspect(nearest(width / 2, height / 2), true);
    } else if (event.key === "Escape") clearSelection();
  });
})();
