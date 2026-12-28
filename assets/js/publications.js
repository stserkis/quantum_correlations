// =========================================================
// PUBLICATIONS — the only file you need to edit to add papers.
// Both the Home page ("Selected publications") and the
// Publications page read from this list.
// =========================================================

// Names written exactly as they appear in author lists.
// These are shown in bold so group members stand out.
const GROUP_MEMBERS = [
  "S. Tserkis",
];

// Research areas — keys are used in `area` below and in URLs
// (e.g. publications.html?area=theory).
const AREAS = {
  theory: "Theory",
  applications: "Applications",
};

// type: "journal" | "conference" | "preprint" | "workshop" | "thesis"
// selected: true  -> also shown on the Home page
// area: "theory" or "applications", or both: ["theory", "applications"];
//       leave it out if none fits (the paper then shows only under "All areas")
// links: any of { article, preprint, arxiv, doi, pdf, repository, code, slides }; the first of
//        doi / article / preprint / arxiv / pdf / repository is also used for the title link
// collaboration: optional, shown before the author list, e.g. "Photonic Inc. (...)"
// Use "…" as an author to shorten a long list.
// Within a year, papers appear in the order they are listed here.
const PUBLICATIONS = [
  {
    title: "Online Scheduling for Entanglement Distillation: Learning When to Wait",
    authors: ["P. Promponas", "S. Tserkis", "L. Tassiulas"],
    venue: "arXiv:2611.28373 (2026)",
    year: 2026,
    type: "preprint",
    area: "applications",
    links: { preprint: "https://arxiv.org/abs/2611.28373" },
  },
  {
    title: "Minimum Toffoli depth for the multi-controlled Toffoli gate via teleportation",
    authors: ["S. Tserkis", "M. Umer", "E. Mastorakis", "D. G. Angelakis"],
    venue: "arXiv:2604.25861 (2026)",
    year: 2026,
    type: "preprint",
    area: "applications",
    links: { preprint: "https://arxiv.org/abs/2604.25861" },
    selected: true,
  },
  {
    title: "Distributed Quantum Computing in Silicon",
    collaboration: "Photonic Inc.",
    authors: ["F. Afzal", "…", "S. Tserkis", "…", "I. Yoneda"],
    venue: "arXiv:2406.01704 (2024)",
    year: 2024,
    type: "preprint",
    area: "applications",
    links: { preprint: "https://arxiv.org/abs/2406.01704" },
  },
  {
    title: "Quantum Algorithms for Computational Fluid Dynamics",
    authors: ["M. G. Cecile", "…", "S. Tserkis", "…", "D. Jaksch"],
    venue: "Computation 14, 307 (2026)",
    year: 2026,
    type: "journal",
    area: "applications",
    links: { article: "https://www.mdpi.com/2079-3197/14/12/307" },
  },
  {
    title: "Depth optimization of CNOT ladder circuits",
    authors: ["S. Tserkis", "M. Umer", "D. G. Angelakis"],
    venue: "Physics Letters A 599, 132286 (2026)",
    year: 2026,
    type: "journal",
    area: "applications",
    links: { article: "https://www.sciencedirect.com/science/article/pii/S0375960126009588" },
    selected: true,
  },
  {
    title: "Quantifying total correlations in quantum systems through the Pearson correlation coefficient",
    authors: ["S. Tserkis", "S. M. Assad", "P.-K. Lam", "P. Narang"],
    venue: "Physics Letters A 543, 130432 (2025)",
    year: 2025,
    type: "journal",
    area: "theory",
    links: { article: "https://www.sciencedirect.com/science/article/pii/S0375960125002129" },
  },
  {
    title: "Information back-flow in quantum non-Markovian dynamics and its connection to teleportation",
    authors: ["S. Tserkis", "K. Head-Marsden", "P. Narang"],
    venue: "Physics Letters A 553, 130649 (2025)",
    year: 2025,
    type: "journal",
    area: "theory",
    links: { article: "https://www.sciencedirect.com/science/article/abs/pii/S0375960125004293" },
  },
  {
    title: "Improving Gaussian channel simulation using non-unity gain heralded quantum teleportation",
    authors: ["B. Shajilal", "L.-O. Conlon", "A. Walsh", "S. Tserkis", "J. Zhao", "J. Janousek", "S. Assad", "P.-K. Lam"],
    venue: "Physical Review Applied 22, 054070 (2024)",
    year: 2024,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/prapplied/abstract/10.1103/PhysRevApplied.22.054070" },
  },
  {
    title: "Entanglement criterion and strengthened Bell inequalities based on the Pearson correlation",
    authors: ["S. Tserkis", "S. M. Assad", "A. Conti", "M. Z. Win"],
    venue: "Physics Letters A 519, 129635 (2024)",
    year: 2024,
    type: "journal",
    area: "theory",
    links: { article: "https://www.sciencedirect.com/science/article/pii/S0375960124003293" },
    selected: true,
  },
  {
    title: "Simulation of Open Quantum Systems via Low-Depth Convex Unitary Evolutions",
    authors: ["J. Peetz", "S. E. Smart", "S. Tserkis", "P. Narang"],
    venue: "Physical Review Research 6, 023263 (2024)",
    year: 2024,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.6.023263" },
  },
  {
    title: "Cavity-Mediated Molecular Entanglement and Generation of Non-Classical States of Light",
    authors: ["D. M. Welakuh", "S. Tserkis", "S. E. Smart", "P. Narang"],
    venue: "Journal of Physical Chemistry A 128, 709 (2024)",
    year: 2024,
    type: "journal",
    area: "theory",
    links: { article: "https://pubs.acs.org/doi/10.1021/acs.jpca.3c05779" },
  },
  {
    title: "Quantum-optimal information encoding using noisy passive linear optics",
    authors: ["A. Tanggara", "R. Nair", "S. Assad", "V. Narasimhachar", "S. Tserkis", "J. Thompson", "P.-K. Lam", "M. Gu"],
    venue: "Quantum 8, 1218 (2024)",
    year: 2024,
    type: "journal",
    area: "applications",
    links: { article: "https://quantum-journal.org/papers/q-2024-01-04-1218/" },
  },
  {
    title: "Entanglement purification on quantum networks",
    authors: ["M. Victora", "S. Tserkis", "S. Krastanov", "S. S. de la Cerda", "S. Willis", "P. Narang"],
    venue: "Physical Review Research 5, 033171 (2023)",
    year: 2023,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.5.033171" },
  },
  {
    title: "Enhancing quantum teleportation efficacy with noiseless linear amplification",
    authors: ["J. Zhao", "H. Jeng", "L. O. Conlon", "S. Tserkis", "B. Shajilal", "K. Liu", "T. C. Ralph", "S. M. Assad", "P.-K. Lam"],
    venue: "Nature Communications 14, 4745 (2023)",
    year: 2023,
    type: "journal",
    area: "applications",
    links: { article: "https://doi.org/10.1038/s41467-023-40438-z" },
  },
  {
    title: "On the equivalence between squeezing and entanglement potential for two-mode Gaussian states",
    authors: ["A. Das", "B. Li", "S. Tserkis", "P. Narang", "P.-K. Lam", "S. M. Assad"],
    venue: "Scientific Reports 13, 11722 (2023)",
    year: 2023,
    type: "journal",
    area: "theory",
    links: { article: "https://www.nature.com/articles/s41598-023-38572-1" },
  },
  {
    title: "Surpassing the repeaterless bound with a photon-number encoded measurement-device-independent quantum key distribution protocol",
    authors: ["Ö. Erkılıç", "L. O. Conlon", "B. Shajilal", "S. Kish", "S. Tserkis", "Y.-S. Kim", "P.-K. Lam", "S. M. Assad"],
    venue: "NPJ Quantum Information 9 (2023)",
    year: 2023,
    type: "journal",
    area: "applications",
    links: { article: "https://www.nature.com/articles/s41534-023-00698-5" },
  },
  {
    title: "Optimal probes for continuous variable quantum illumination",
    authors: ["M. Bradshaw", "L. O. Conlon", "S. Tserkis", "M. Gu", "P.-K. Lam", "S. M. Assad"],
    venue: "Physical Review A 103, 062413 (2021)",
    year: 2021,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.103.062413" },
  },
  {
    title: "Maximum entanglement of formation for a two-mode Gaussian state over passive operations",
    authors: ["S. Tserkis", "J. Thompson", "A. P. Lund", "T. C. Ralph", "P.-K. Lam", "M. Gu", "S. M. Assad"],
    venue: "Physical Review A 102, 052418 (2020)",
    year: 2020,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.102.052418" },
  },
  {
    title: "Multipartite Gaussian Entanglement of Formation",
    authors: ["S. Onoe", "S. Tserkis", "A. P. Lund", "T. C. Ralph"],
    venue: "Physical Review A 102, 042408 (2020)",
    year: 2020,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.102.042408" },
  },
  {
    title: "Switchable bipartite and genuine tripartite entanglement via an optoelectromechanical interface",
    authors: ["C. Jiang", "S. Tserkis", "K. Collins", "S. Onoe", "Y. Li", "L. Tian"],
    venue: "Physical Review A 101, 042320 (2020)",
    year: 2020,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.101.042320" },
  },
  {
    title: "Teleportation-based collective attacks in Gaussian quantum key distribution",
    authors: ["S. Tserkis", "N. Hosseinidehaj", "N. Walk", "T. C. Ralph"],
    venue: "Physical Review Research 2, 013208 (2020)",
    year: 2020,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.2.013208" },
  },
  {
    title: "Tight bounds for private communication over bosonic Gaussian channels based on teleportation simulation with optimal finite resources",
    authors: ["R. Laurenza", "S. Tserkis", "L. Banchi", "S. L. Braunstein", "T. C. Ralph", "S. Pirandola"],
    venue: "Physical Review A 100, 042301 (2019)",
    year: 2019,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.100.042301" },
  },
  {
    title: "Quantifying entanglement of formation for two-mode Gaussian states: Analytical expressions for upper and lower bounds and numerical estimation of its exact value",
    authors: ["S. Tserkis", "S. Onoe", "T. C. Ralph"],
    venue: "Physical Review A 99, 052337 (2019)",
    year: 2019,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.99.052337" },
  },
  {
    title: "Entanglement properties of a measurement-based entanglement distillation experiment",
    authors: ["H. Jeng", "S. Tserkis", "J. Y. Haw", "H. M. Chrzanowski", "J. Janousek", "T. C. Ralph", "P.-K. Lam", "S. M. Assad"],
    venue: "Physical Review A 99, 042304 (2019)",
    year: 2019,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.99.042304" },
  },
  {
    title: "Simulation of Gaussian channels via teleportation and error correction of Gaussian states",
    authors: ["S. Tserkis", "J. Dias", "T. C. Ralph"],
    venue: "Physical Review A 98, 052335 (2018)",
    year: 2018,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.98.052335" },
  },
  {
    title: "Quantifying entanglement in two-mode Gaussian states",
    authors: ["S. Tserkis", "T. C. Ralph"],
    venue: "Physical Review A 96, 062338 (2017)",
    year: 2017,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.96.062338" },
  },
  {
    title: "Systematic Study of Information Measures, Statistical Complexity and Atomic Structure Properties",
    authors: ["K. Ch. Chatzisavvas", "S. Tserkis", "C. P. Panos", "Ch. C. Moustakidis"],
    venue: "International Journal of Theoretical Physics 54, 1481-1491 (2015)",
    year: 2015,
    type: "journal",
    area: "theory",
    links: { article: "http://link.springer.com/article/10.1007/s10773-014-2345-9" },
  },
  {
    title: "Quantum Tunneling and Information Entropy in a Double Square Well Potential: The Ammonia Molecule",
    authors: ["S. Tserkis", "Ch. C. Moustakidis", "S. E. Massen", "C. P. Panos"],
    venue: "Physics Letters A 378, 497-504 (2014)",
    year: 2014,
    type: "journal",
    area: "theory",
    links: { article: "http://dx.doi.org/10.1016/j.physleta.2013.12.004" },
  },
  {
    title: "Entanglement theory and its applications in Gaussian quantum information",
    authors: ["S. Tserkis"],
    venue: "PhD thesis, The University of Queensland (2020). Supervised by T. C. Ralph and A. P. Lund",
    year: 2020,
    type: "thesis",
    area: ["theory", "applications"],
    links: { repository: "https://espace.library.uq.edu.au/view/UQ:2b6d70e" },
  },
];

// ---------------------------------------------------------
// Rendering (you shouldn't need to edit below this line)
// ---------------------------------------------------------

const TYPE_LABELS = {
  journal: "Journal",
  conference: "Conference",
  preprint: "Preprint",
  workshop: "Workshop",
  thesis: "Thesis",
};

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Lets a search for "Erkilic" find "Erkılıç"
function searchable(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").toLowerCase();
}

function formatAuthors(list) {
  const parts = list.map((name) => {
    const bare = name.replace(/\*$/, "");
    const html = escapeHtml(name);
    return GROUP_MEMBERS.includes(bare) ? `<strong>${html}</strong>` : html;
  });
  // Lists shortened with "…" are already abbreviated, so no "and" before the last name
  if (list.includes("…")) return parts.join(", ");
  if (parts.length <= 1) return parts.join("");
  if (parts.length === 2) return parts.join(" and ");
  return parts.slice(0, -1).join(", ") + ", and " + parts[parts.length - 1];
}

function renderPub(p, { showType = true } = {}) {
  const main = p.links && (p.links.doi || p.links.article || p.links.preprint || p.links.arxiv || p.links.pdf || p.links.repository);
  const title = main
    ? `<a class="pub-title" href="${escapeHtml(main)}" target="_blank" rel="noopener">${escapeHtml(p.title)}</a>`
    : `<span class="pub-title">${escapeHtml(p.title)}</span>`;
  const links = Object.entries(p.links || {})
    .map(([k, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${k === "doi" ? "DOI" : k === "arxiv" ? "arXiv" : k[0].toUpperCase() + k.slice(1)}</a>`)
    .join("");
  return `
    <article class="pub">
      ${title}
      <div class="pub-authors">${p.collaboration ? `${escapeHtml(p.collaboration)} (${formatAuthors(p.authors)})` : formatAuthors(p.authors)}</div>
      <div class="pub-meta">
        ${showType ? `<span class="pub-type">${TYPE_LABELS[p.type] || ""}</span>` : ""}
        <span>${escapeHtml(p.venue)}</span>
        ${p.note ? `<span class="badge">${escapeHtml(p.note)}</span>` : ""}
        ${links ? `<span class="pub-links">${links}</span>` : ""}
      </div>
    </article>`;
}

// Home page: selected publications
function renderSelected(el, max = 5) {
  const items = PUBLICATIONS.filter((p) => p.selected)
    .sort((a, b) => b.year - a.year)
    .slice(0, max);
  el.innerHTML = items.map((p) => renderPub(p, { showType: false })).join("");
}

// Publications page: filters + list grouped by year
function renderPublicationsPage(root) {
  const params = new URLSearchParams(location.search);
  const state = {
    area: AREAS[params.get("area")] ? params.get("area") : "all",
    type: "all",
    q: "",
  };

  const areaChips = root.querySelector("[data-filter='area']");
  const typeChips = root.querySelector("[data-filter='type']");
  const search = root.querySelector(".search");
  const list = root.querySelector(".pub-list-wrap");

  const usedTypes = [...new Set(PUBLICATIONS.map((p) => p.type))];

  areaChips.innerHTML =
    `<button class="chip" data-v="all">All areas</button>` +
    Object.entries(AREAS).map(([k, v]) => `<button class="chip" data-v="${k}">${v}</button>`).join("");
  typeChips.innerHTML =
    `<button class="chip" data-v="all">All types</button>` +
    usedTypes.map((t) => `<button class="chip" data-v="${t}">${TYPE_LABELS[t]}</button>`).join("");

  function sync() {
    areaChips.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === state.area));
    typeChips.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === state.type));

    const q = searchable(state.q.trim());
    const items = PUBLICATIONS.filter(
      (p) =>
        (state.area === "all" || [].concat(p.area || []).includes(state.area)) &&
        (state.type === "all" || p.type === state.type) &&
        (!q || searchable([p.title, p.venue, p.collaboration || "", p.authors.join(" ")].join(" ")).includes(q))
    ).sort((a, b) => b.year - a.year);

    if (!items.length) {
      list.innerHTML = `<p class="empty">No publications match these filters.</p>`;
      return;
    }
    let html = "";
    let year = null;
    items.forEach((p) => {
      if (p.year !== year) {
        if (year !== null) html += `</div>`;
        year = p.year;
        html += `<h2 class="year-heading">${year}</h2><div class="pub-list">`;
      }
      html += renderPub(p);
    });
    list.innerHTML = html + `</div>`;
  }

  areaChips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    state.area = b.dataset.v;
    const url = new URL(location);
    state.area === "all" ? url.searchParams.delete("area") : url.searchParams.set("area", state.area);
    history.replaceState(null, "", url);
    sync();
  });
  typeChips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    state.type = b.dataset.v; sync();
  });
  search.addEventListener("input", () => { state.q = search.value; sync(); });

  sync();
}

document.addEventListener("DOMContentLoaded", () => {
  const sel = document.querySelector("[data-selected-pubs]");
  if (sel) renderSelected(sel);
  const page = document.querySelector("[data-publications-page]");
  if (page) renderPublicationsPage(page);
});
