(function () {
  const db = window.Store.getDb();
  const id = new URLSearchParams(window.location.search).get("id");
  const agency = db.agencies.find((a) => a.id === id);
  const details = document.getElementById("agencyDetails");
  const carsList = document.getElementById("agencyCarsList");
  const stars = document.getElementById("agencyStars");
  const btn = document.getElementById("submitAgencyRating");
  const comment = document.getElementById("agencyComment");
  let score = 0;
  function tr(key, fallback) {
    if (!window.I18NApp) return fallback || key;
    const value = window.I18NApp.t(key);
    return value === key ? (fallback || key) : value;
  }
  if (!agency) {
    details.textContent = tr("agencyNotFound", "Agency not found.");
    btn.disabled = true;
    return;
  }
  function render() {
    const ratings = db.ratings.agencies[agency.id] || [];
    const avg = ratings.length ? (ratings.reduce((a, b) => a + b.score, 0) / ratings.length).toFixed(1) : "0.0";
    details.innerHTML = `<h2>${agency.name}</h2>
      <p>${agency.description}</p>
      <p><strong>${tr("wilayaLabel", "Wilaya")}:</strong> ${agency.wilaya}</p>
      <p><strong>${tr("contact", "Contact")}:</strong> ${agency.phone} | ${agency.email}</p>
      <p><strong>${tr("advantages", "Advantages")}:</strong> ${(agency.advantages || []).join(", ") || "-"}</p>
      <p><strong>${tr("services", "Services")}:</strong></p>
      <ul>${(agency.services || []).map((item) => `<li>${item}</li>`).join("")}</ul>
      <p><strong>${tr("conditions", "Conditions")}:</strong></p>
      <ul>${(agency.conditions || []).map((item) => `<li>${item}</li>`).join("")}</ul>
      <p><strong>${tr("avgRating", "Average rating")}:</strong> ${avg} (${ratings.length})</p>`;
    if (carsList) {
      const cars = agency.cars || [];
      if (!cars.length) {
        carsList.innerHTML = `<div class="empty-state">${tr("noCarsAgency", "No cars available for this agency.")}</div>`;
      } else {
        carsList.innerHTML = cars.map((c) => `<article class="car-card"><img class="car-media" src="${c.image}" alt="${c.name}"><div class="car-body">
          <h4 class="car-title">${c.name}</h4>
          <p class="price">${c.pricePerDay} DZD/day</p>
          <p class="muted">${c.seats} ${tr("seats", "seats")} · ${c.transmission}</p>
          <p>${c.available ? tr("available", "Available") : tr("unavailable", "Unavailable")}</p>
        </div></article>`).join("");
      }
    }
  }
  
  render();
  if (window.I18NApp) document.addEventListener("languageChanged", render);
  stars.innerHTML = [1, 2, 3, 4, 5].map((n) => `<button class="star" data-s="${n}">★</button>`).join("");
  stars.onclick = (e) => {
    const s = Number(e.target.getAttribute("data-s"));
    if (!s) return;
    score = s;
    [...stars.children].forEach((st, i) => st.classList.toggle("active", i < s));
  };
  btn.onclick = () => {
    if (!score) return;
    db.ratings.agencies[agency.id] = db.ratings.agencies[agency.id] || [];
    db.ratings.agencies[agency.id].push({ score, comment: comment.value, ts: Date.now() });
    window.Store.saveDb(db);
    window.location.reload();
  };
})();
