(function () {
  const flow = window.Store.getFlow();
  if (!flow.agencyId) window.location.href = "./agencies.html";
  const db = window.Store.getDb();
  const agency = db.agencies.find((a) => a.id === flow.agencyId);
  const list = document.getElementById("carsList");
  const carsHeading = document.getElementById("carsHeading");
  const carSearchInput = document.getElementById("carSearchInput");
  const priceFilter = document.getElementById("priceFilterPill");
  const seatFilter = document.getElementById("seatFilterPill");
  const engineFilter = document.getElementById("engineFilterPill");
  const bagFilter = document.getElementById("bagFilterPill");
  const mileageFilter = document.getElementById("mileageFilterPill");
  const transmissionFilter = document.getElementById("transmissionFilterPill");
  const chauffeurFilter = document.getElementById("chauffeurFilterPill");
  function tr(key, fallback) {
    if (!window.I18NApp) return fallback || key;
    const value = window.I18NApp.t(key);
    return value === key ? (fallback || key) : value;
  }

  if (!agency) {
    window.location.href = "./agencies.html";
    return;
  }
  if (carsHeading) carsHeading.textContent = `${agency.name} - ${tr("carsLabel", "Cars")}`;
  if (carSearchInput) carSearchInput.value = (flow.carSearchQuery || "").trim();

  function avg(listR) {
    if (!listR.length) return "0.0";
    return (listR.reduce((a, b) => a + b.score, 0) / listR.length).toFixed(1);
  }

  function render() {
    const query = ((carSearchInput && carSearchInput.value) || "").trim().toLowerCase();
    const p = Number(priceFilter.value || 0);
    const s = Number(seatFilter.value || 0);
    const e = engineFilter.value;
    const b = bagFilter.value;
    const m = Number(mileageFilter.value || 0);
    const t = transmissionFilter.value;
    const ch = chauffeurFilter.value;
    const cars = agency.cars.filter((c) => {
      const engine = c.engine || (c.transmission === "Automatic" ? "1.6L" : "1.2L");
      const bagSize = c.bagSize || (c.seats >= 5 ? "medium" : "small");
      const mileage = c.mileage || (c.pricePerDay > 9000 ? 30000 : 45000);
      const chauffeur = Boolean(c.chauffeur);
      const searchMatch = !query || [
        c.name,
        agency.name,
        c.transmission,
        engine,
        bagSize,
        chauffeur ? "with driver" : "no driver"
      ].join(" ").toLowerCase().includes(query);
      return (p ? c.pricePerDay <= p : true)
        && (s ? c.seats >= s : true)
        && (e ? engine === e : true)
        && (b ? bagSize === b : true)
        && (m ? mileage <= m : true)
        && (t ? c.transmission === t : true)
        && (ch ? (ch === "yes" ? chauffeur : !chauffeur) : true)
        && searchMatch;
    });
    if (!cars.length) {
      list.innerHTML = `<div class="empty-state">${tr("noResultsAdjustFilters", "No results found. Try adjusting your filters.")}</div>`;
      return;
    }
    list.innerHTML = cars.map((c) => {
      const ratings = db.ratings.cars[c.id] || [];
      const engine = c.engine || (c.transmission === "Automatic" ? "1.6L" : "1.2L");
      const bagSize = c.bagSize || (c.seats >= 5 ? "medium" : "small");
      const mileage = c.mileage || (c.pricePerDay > 9000 ? 30000 : 45000);
      const chauffeur = c.chauffeur ? tr("withDriver", "With Driver") : tr("noDriver", "No Driver");
      return `<article class="car-card"><img class="car-media" src="${c.image}" alt="${c.name}"><div class="car-body">
        <h3 class="car-title">${c.name}</h3><p class="muted">${agency.name} · ${agency.wilaya}</p><p class="price">${c.pricePerDay} DZD/day</p>
        <div class="meta"><span>${c.seats} ${tr("seats", "Seats")}</span><span>${engine}</span><span>${bagSize}</span><span>${mileage.toLocaleString()} km</span><span>${c.transmission}</span><span>${chauffeur}</span></div>
        <p class="muted">${tr("rating", "Rating")}: ${avg(ratings)} (${ratings.length} ${tr("reviews", "reviews")})</p><p>${c.available ? tr("available", "Available") : tr("unavailable", "Unavailable")}</p>
        <button class="btn btn-primary" ${!c.available ? "disabled" : ""} data-car="${c.id}">${tr("selectCar", "Select Car")}</button>
      </div></article>`;
    }).join("");
  }
  render();
  [priceFilter, seatFilter, engineFilter, bagFilter, mileageFilter, transmissionFilter, chauffeurFilter].forEach((node) => {
    node.addEventListener("change", render);
  });
  if (carSearchInput) carSearchInput.addEventListener("input", render);
  list.addEventListener("click", (e) => {
    const id = e.target.getAttribute("data-car");
    if (!id) return;
    window.Store.setFlow({ ...flow, carId: id, carSearchQuery: (carSearchInput && carSearchInput.value) || "" });
    window.location.href = "./booking.html";
  });
  
  if (window.I18NApp) document.addEventListener("languageChanged", render);
})();
