(() => {
  const topics = document.querySelector(".index");
  const links = [...topics.querySelectorAll("a")];
  const shelves = [...document.querySelectorAll("[data-shelf]")];

  function showTopic() {
    const target = document.getElementById(location.hash.slice(1));
    // A graph selection made in Everything has a shareable graph URL, but
    // this history entry keeps the full archive visible for reload and Back.
    const inOverview = location.hash === "#graph-heading" && history.state?.archiveOverview;
    const selected = !inOverview && target?.closest("[data-shelf]");
    for (const shelf of shelves) shelf.hidden = Boolean(selected && shelf !== selected);
    const hash = selected ? "#" + selected.dataset.shelf : "#archive";
    for (const link of links) {
      if (link.hash === hash) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    if (target?.id === "field-atlas") target.open = true;
  }

  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href]");
    if (!link) return;
    const topic = links.includes(link);
    const sameGraphLink = history.state?.archiveOverview && link.href === location.href && link.hash === "#graph-heading";
    if (!topic && !sameGraphLink) return;
    event.preventDefault();
    if (location.hash !== link.hash || sameGraphLink) history.pushState(null, "", link.hash);
    showTopic();
    if (!topic) document.getElementById("graph-heading").scrollIntoView();
  });
  window.addEventListener("hashchange", showTopic);
  window.addEventListener("popstate", showTopic);
  showTopic();
})();
