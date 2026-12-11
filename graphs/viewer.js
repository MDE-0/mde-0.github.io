(() => {
  "use strict";

  const host = document.getElementById("graph-explorer");
  const originals = window.ISOGENY_GRAPHS ?? [];
  const families = [
    { name: "Glued surfaces", kind: "glued", graphs: [...originals, ...(window.ISOGENY_GLUED_EXAMPLES ?? [])] },
    { name: "Elliptic curves", kind: "elliptic", graphs: window.ISOGENY_FACTOR_EXAMPLES ?? [] },
    { name: "Elliptic powers", kind: "power", graphs: window.ISOGENY_POWER_EXAMPLES ?? [] }
  ].filter(family => family.graphs.length);
  if (!host) return;
  if (!families.length) {
    host.innerHTML = '<figure class="graph-fallback"><img src="graphs/glued-f67-615.svg" alt="A degree-three isogeny component with 615 vertices."><figcaption><a href="graphs/glued-f67-615.svg">Open the original figure</a></figcaption></figure>';
    return;
  }

  const colours = ["#086677", "#b46a0d", "#b04b72", "#6952a5", "#3681ba"];
  const number = new Intl.NumberFormat("en-AU");
  const limit = (value, low, high) => Math.min(high, Math.max(low, value));
  const familyButtons = [];

  host.innerHTML = `
    <figure class="ig-figure">
      <span class="ig-announcement ig-sr" role="status"></span>
      <div class="ig-frame">
        <div class="ig-families" role="group" aria-label="Graph families"></div>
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
        <div class="ig-stage-wrap">
          <div class="ig-stage" tabindex="0" role="group" aria-label="Explore the isogeny graph" aria-describedby="ig-help">
            <img class="ig-art" draggable="false" alt="">
            <canvas class="ig-overlay" aria-hidden="true"></canvas>
          </div>
          <span id="ig-help" class="ig-sr">Select a vertex to inspect its outgoing kernels. Press Enter to inspect the vertex nearest the centre. When zoomed in, drag or use the arrow keys to pan. Press Escape to clear the selection.</span>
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
  let family, graph, frame, outgoing;
  let width = 1, height = 1, scale = 1;
  let cx = 0, cy = 0, zoom = 1, selected = null, hover = null, pointer = null;
  let queued = false;

  function screenPoint(index) {
    const [x, y] = graph.nodes[index];
    return [(x - cx) * scale + width / 2, (y - cy) * scale + height / 2];
  }

  function nearest(x, y, radius = Infinity) {
    let minSquared = radius * radius;
    let found = null;
    const worldX = cx + (x - width / 2) / scale;
    const worldY = cy + (y - height / 2) / scale;
    graph.nodes.forEach(([nx, ny], index) => {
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

  function arrow(x, y, tx, ty, loop) {
    pen.strokeStyle = "#086677";
    pen.fillStyle = "#086677";
    pen.lineWidth = 1.7;
    pen.beginPath();
    if (loop) {
      pen.arc(x, y - 8, 7, 0, 2 * Math.PI);
      pen.stroke();
      return;
    }
    const distance = Math.hypot(tx - x, ty - y);
    if (distance < 1) return;
    const ux = (tx - x) / distance, uy = (ty - y) / distance;
    pen.moveTo(x, y);
    pen.lineTo(tx, ty);
    pen.stroke();
    if (distance < 17) return;
    const headX = tx - 5 * ux, headY = ty - 5 * uy;
    pen.beginPath();
    pen.moveTo(headX, headY);
    pen.lineTo(headX - 6 * ux - 3 * uy, headY - 6 * uy + 3 * ux);
    pen.lineTo(headX - 6 * ux + 3 * uy, headY - 6 * uy - 3 * ux);
    pen.closePath();
    pen.fill();
  }

  function draw() {
    queued = false;
    if (!graph) return;
    const [vx, vy] = graph.viewBox;
    const ratio = Math.min((width - 18) / frame.width, (height - 18) / frame.height);
    scale = Math.max(.01, ratio * zoom);
    const offsetX = (vx - cx) * scale + width / 2;
    const offsetY = (vy - cy) * scale + height / 2;
    art.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
    stage.dataset.zoomed = String(zoom > 1);
    stage.dataset.selected = String(selected !== null);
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
    if (selected !== null) {
      const [x, y] = screenPoint(selected);
      for (const [target] of outgoing[selected]) {
        const [tx, ty] = screenPoint(target);
        arrow(x, y, tx, ty, target === selected);
      }
      for (const [target] of outgoing[selected]) {
        const [tx, ty] = screenPoint(target);
        mark(tx, ty, 4, layerColour(graph.nodes[target][2]));
      }
      mark(x, y, 6, "#163b42");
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

  function clearSelection() {
    selected = null;
    hover = null;
    panel.hidden = true;
    inspector.setAttribute("aria-expanded", "false");
    schedule();
  }

  function inspect(index, focusInput = false) {
    if (index === null || !graph.nodes[index]) return;
    selected = index;
    hover = null;
    const [x, y, depth] = graph.nodes[index];
    const [sx, sy] = screenPoint(index);
    if (sx < 16 || sx > width - 16 || sy < 16 || sy > height - 16) {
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
    const total = targets.reduce((sum, [, weight]) => sum + weight, 0);
    get("kernels").textContent = `${total} outgoing kernel${total === 1 ? "" : "s"} to ${targets.length} target${targets.length === 1 ? "" : "s"}.`;
    const neighbours = get("neighbours");
    neighbours.replaceChildren();
    for (const [target, weight] of targets) {
      const self = index === target;
      const chip = document.createElement(self ? "span" : "button");
      chip.className = self ? "ig-target ig-loop" : "ig-target";
      chip.textContent = self ? `${label(target)} (loop)` : label(target);
      const multiplicity = document.createElement("small");
      multiplicity.textContent = `×${weight}`;
      chip.append(multiplicity);
      if (!self) {
        chip.type = "button";
        chip.setAttribute("aria-label", `Visit vertex ${label(target)}, ${weight} kernel${weight === 1 ? "" : "s"}`);
        chip.addEventListener("click", event => inspect(target, event.detail === 0));
      }
      neighbours.append(chip);
    }
    if (focusInput) vertexControl.focus({ preventScroll: true });
    schedule();
  }

  function loadGraph(index, userSelected) {
    graph = family.graphs[index];
    family.index = index;
    exampleSelect.selectedIndex = index;
    previous.disabled = index === 0;
    next.disabled = index === family.graphs.length - 1;
    if (userSelected && ["https:", "http:"].includes(window.location.protocol)) {
      const url = new URL(window.location.href);
      url.searchParams.set("graph", graph.id);
      url.hash = "graph-heading";
      const archiveOverview = document.querySelector('.index a[aria-current="true"]')?.hash === "#archive";
      window.history.replaceState({ ...window.history.state, archiveOverview }, "", url);
    }
    const [vx, vy, vw, vh] = graph.viewBox;
    art.style.width = `${vw}px`;
    art.style.height = `${vh}px`;
    art.alt = graph.imageAlt ?? `${graph.title}. Degree-${graph.ell} isogenies over the field with ${graph.field} elements.`;
    art.src = graph.image;
    get("original").href = graph.image;
    get("original").textContent = graph.figureLinkLabel ?? "Original figure";
    frame = { x: vx, y: vy, width: vw, height: vh };
    if (graph.fitToNodes ?? (originals.includes(graph) && graph.nodes.length > 10)) {
      const xs = graph.nodes.map(node => node[0]), ys = graph.nodes.map(node => node[1]);
      const x = Math.min(...xs) - 10, y = Math.min(...ys) - 10;
      frame = { x, y, width: Math.max(...xs) - x + 10, height: Math.max(...ys) - y + 10 };
    }
    outgoing = graph.nodes.map(() => []);
    let kernels = 0;
    for (const [source, target, weight] of graph.edges) {
      outgoing[source].push([target, weight]);
      kernels += weight;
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
    const count = graph.nodes.length;
    get("counts").textContent = `${number.format(count)} ${count === 1 ? "vertex" : "vertices"} · ${number.format(kernels)} rational kernel${kernels === 1 ? "" : "s"}`;
    get("summary").textContent = graph.summary;
    if (userSelected) get("announcement").textContent = `${graph.title}. Example ${index + 1} of ${family.graphs.length} in ${family.name}.`;
    clearSelection();
    fit();
  }

  function chooseFamily(chosen, userSelected) {
    family = chosen;
    exampleSelect.replaceChildren();
    family.graphs.forEach(g => exampleSelect.add(new Option(g.title, g.id)));
    familyButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(families[i] === family)));
    loadGraph(family.index, userSelected);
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
    const id = new URLSearchParams(window.location.search).get("graph");
    const chosen = families.find(f => f.graphs.some(g => g.id === id)) ?? families[0];
    const index = Math.max(0, chosen.graphs.findIndex(g => g.id === id));
    if (graph === chosen.graphs[index]) return;
    chosen.index = index;
    chooseFamily(chosen, false);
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
