(function () {
  const flow = window.Store.getFlow();
  const db = window.Store.getDb();
  const meta = document.getElementById("flowMeta");
  const wrap = document.getElementById("agencyCards");
  const searchInput = document.getElementById("agencySearchInput");
  const wilayaFilter = document.getElementById("wilayaFilter");
  const advantageFilter = document.getElementById("advantageFilter");
  const queryFromFlow = (flow.searchQuery || "").trim();
  const selectedFlowWilaya = String(flow.wilaya || "").trim();
  function tr(key, fallback) {
    if (!window.I18NApp) return fallback || key;
    const value = window.I18NApp.t(key);
    return value === key ? (fallback || key) : value;
  }
  if (searchInput) searchInput.value = queryFromFlow;
  if (meta) {
    meta.textContent = flow.wilaya
      ? `${flow.wilaya} | ${flow.pickup || "-"} -> ${flow.returnDate || "-"}`
      : tr("browseAgencies", "Browse and filter rental agencies");
  }

  const wilayas = (window.APP_DATA && window.APP_DATA.wilayas ? window.APP_DATA.wilayas : [])
    .map((w) => String(w).trim())
    .filter(Boolean);
  if (wilayaFilter) {
    wilayaFilter.innerHTML = `<option value="">${tr("allWilayas", "All Wilayas")}</option>${wilayas.map((w) => `<option value="${w}">${w}</option>`).join("")}`;
    if (selectedFlowWilaya) wilayaFilter.value = selectedFlowWilaya;
  }

  function avg(list) {
    if (!list || !list.length) return "0.0";
    return (list.reduce((a, b) => a + b.score, 0) / list.length).toFixed(1);
  }

  function prettifyAdvantage(key) {
    const map = {
      insurance: "Insurance",
      price: "Best Price",
      delivery: "Delivery",
      luxury: "Luxury Cars",
      economy: "Economy Cars",
      airport: "Airport Pickup",
      business: "Business Plans",
      chauffeur: "Chauffeur",
      family: "Family Friendly"
    };
    return tr(`adv${String(key).charAt(0).toUpperCase()}${String(key).slice(1)}`, map[key] || key);
  }

  function render() {
    const query = ((searchInput && searchInput.value) || "").trim().toLowerCase();
    const wilaya = ((wilayaFilter && wilayaFilter.value) || selectedFlowWilaya || "").trim().toLowerCase();
    const advantage = ((advantageFilter && advantageFilter.value) || "").trim().toLowerCase();
    const agencies = db.agencies.filter((a) => {
      const haystack = `${a.name} ${a.wilaya}`.toLowerCase();
      const queryMatch = !query || haystack.includes(query);
      const wilayaMatch = !wilaya || String(a.wilaya || "").trim().toLowerCase() === wilaya;
      const advMatch = !advantage || ((a.advantages || []).map((x) => String(x).toLowerCase()).includes(advantage));
      return queryMatch && wilayaMatch && advMatch;
    });
    if (!agencies.length) {
      wrap.innerHTML = `<div class="empty-state">${tr("noResultsTryAgain", "No results found. Try another search.")}</div>`;
      return;
    }
    wrap.innerHTML = agencies.map((a) => {
      const ratings = (db.ratings.agencies[a.id] || []);
      const adv = (a.advantages || []).slice(0, 4).map((v) => `<span class="adv-tag">${prettifyAdvantage(v)}</span>`).join("");
      return `<article class="car-card agency-card" data-open="${a.id}"><div class="car-body">
        <h3 class="car-title">${a.name}</h3>
        <p class="muted">${a.description || ""}</p>
        <p><strong>${tr("wilayaLabel", "Wilaya")}:</strong> ${a.wilaya}</p>
        <div class="adv-tags">${adv}</div>
        <p>${tr("rating", "Rating")}: ${avg(ratings)} (${ratings.length})</p>
        <div class="inline">
          <a class="btn btn-primary" href="./agency.html?id=${a.id}">${tr("viewAgency", "View Agency")}</a>
          <button class="btn" type="button" data-cars="${a.id}">${tr("seeCars", "See Cars")}</button>
        </div>
      </div></article>`;
    }).join("");
  }
  render();
  if (searchInput) {
    searchInput.addEventListener("input", render);
  }
  if (wilayaFilter) wilayaFilter.addEventListener("change", render);
  if (advantageFilter) advantageFilter.addEventListener("change", render);

  wrap.addEventListener("click", (e) => {
    const carBtn = e.target.closest("[data-cars]");
    if (carBtn) {
      const carsId = carBtn.getAttribute("data-cars");
      if (!carsId) return;
      window.Store.setFlow({ ...flow, agencyId: carsId, searchQuery: (searchInput && searchInput.value) || "" });
      window.location.href = "./cars.html";
      return;
    }
    const card = e.target.closest("[data-open]");
    if (!card) return;
    if (e.target.closest("a,button")) return;
    const id = card.getAttribute("data-open");
    if (!id) return;
    window.location.href = `./agency.html?id=${id}`;
  });

  if (window.I18NApp) document.addEventListener("languageChanged", render);
})();
