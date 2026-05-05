(function () {
  const state = {
    lang: "en",
    wilaya: "",
    agencyId: "",
    pickup: "",
    returnDate: "",
    priceMax: 0,
    seatMin: 0,
    cars: [],
    selectedCarId: "",
    selectedInsurance: false,
    favorites: new Set()
  };

  const el = {
    form: document.getElementById("bookingForm"),
    langSwitcher: document.getElementById("langSwitcher"),
    wilayaSelect: document.getElementById("wilayaSelect"),
    agencySelect: document.getElementById("agencySelect"),
    pickupDate: document.getElementById("pickupDate"),
    returnDate: document.getElementById("returnDate"),
    priceFilter: document.getElementById("priceFilter"),
    seatFilter: document.getElementById("seatFilter"),
    carsContainer: document.getElementById("carsContainer"),
    summaryContent: document.getElementById("summaryContent"),
    confirmBookingBtn: document.getElementById("confirmBookingBtn"),
    confirmationContainer: document.getElementById("confirmationContainer")
  };

  const fmtDzd = (n) => `${Number(n || 0).toLocaleString("fr-FR")} DZD`;
  const tr = (key) => (window.I18N[state.lang] && window.I18N[state.lang][key]) || key;

  function daysBetween(start, end) {
    const s = new Date(start).getTime();
    const e = new Date(end).getTime();
    if (!s || !e || e <= s) return 0;
    const ms = e - s;
    return Math.ceil(ms / (1000 * 60 * 60 * 24));
  }

  function getAgencyById(id) {
    return window.APP_DATA.agencies.find((a) => a.id === id) || null;
  }

  function getSelectedCar() {
    const agency = getAgencyById(state.agencyId);
    if (!agency) return null;
    return agency.cars.find((c) => c.id === state.selectedCarId) || null;
  }

  function setStep(step) {
    document.querySelectorAll(".step").forEach((item) => {
      const n = Number(item.dataset.step);
      item.classList.toggle("active", n === step);
      item.classList.toggle("done", n < step);
    });
  }

  function renderWilayas() {
    const first = `<option value="">${tr("selectWilaya")}</option>`;
    const list = window.APP_DATA.wilayas.map((w) => `<option value="${w}">${w}</option>`).join("");
    el.wilayaSelect.innerHTML = first + list;
    if (state.wilaya) el.wilayaSelect.value = state.wilaya;
  }

  function renderAgencies() {
    const filtered = window.APP_DATA.agencies.filter((a) => a.wilaya === state.wilaya);
    if (!state.wilaya) {
      el.agencySelect.disabled = true;
      el.agencySelect.innerHTML = `<option value="">${tr("selectAgency")}</option>`;
      return;
    }
    el.agencySelect.disabled = false;
    const opts = filtered.map((a) => `<option value="${a.id}">${a.name}</option>`).join("");
    el.agencySelect.innerHTML = `<option value="">${filtered.length ? tr("selectAgency") : tr("noAgency")}</option>${opts}`;
    if (state.agencyId && filtered.some((a) => a.id === state.agencyId)) {
      el.agencySelect.value = state.agencyId;
    }
  }

  function applyFilters(cars) {
    return cars.filter((car) => {
      const okPrice = state.priceMax ? car.pricePerDay <= state.priceMax : true;
      const okSeats = state.seatMin ? car.seats >= state.seatMin : true;
      return okPrice && okSeats;
    });
  }

  function renderCars() {
    const agency = getAgencyById(state.agencyId);
    if (!agency) {
      el.carsContainer.innerHTML = "";
      return;
    }
    const cars = applyFilters(agency.cars);
    state.cars = cars;

    if (!cars.length) {
      el.carsContainer.innerHTML = `<p>${tr("noCars")}</p>`;
      return;
    }

    const html = cars.map((car) => {
      const isFav = state.favorites.has(car.id);
      const isSelected = state.selectedCarId === car.id;
      return `
      <article class="car-card">
        <img class="car-media" src="${car.image}" alt="${car.name}">
        <div class="car-body">
          <div class="car-head">
            <h3 class="car-title">${car.name}</h3>
            <button type="button" class="fav-btn ${isFav ? "active" : ""}" data-fav="${car.id}" aria-label="favorite">❤</button>
          </div>
          <div class="meta">
            <span>${tr("seats")}: ${car.seats}</span>
            <span>${tr("transmission")}: ${car.transmission}</span>
            <span>${car.available ? tr("available") : tr("unavailable")}</span>
          </div>
          <p class="price">${tr("dayPrice")}: ${fmtDzd(car.pricePerDay)}</p>
          <label class="insurance-option">
            <input type="checkbox" data-insurance="${car.id}" ${isSelected && state.selectedInsurance ? "checked" : ""}>
            <span>${tr("addInsurance")} (+${fmtDzd(car.insurancePrice)})</span>
          </label>
          <button type="button" class="btn btn-primary" data-select="${car.id}" ${!car.available ? "disabled" : ""}>
            ${isSelected ? tr("selected") : tr("selectCar")}
          </button>
        </div>
      </article>`;
    }).join("");

    el.carsContainer.innerHTML = html;
  }

  function renderSummary() {
    const agency = getAgencyById(state.agencyId);
    const car = getSelectedCar();
    const days = daysBetween(state.pickup, state.returnDate);
    let total = 0;
    if (car && days > 0) {
      total = days * car.pricePerDay + (state.selectedInsurance ? car.insurancePrice : 0);
    }
    const insuranceText = state.selectedInsurance && car ? `${tr("insuranceFee")}: ${fmtDzd(car.insurancePrice)}` : "-";

    el.summaryContent.innerHTML = `
      <p><strong>${tr("wilaya")}:</strong> ${state.wilaya || "-"}</p>
      <p><strong>${tr("agency")}:</strong> ${agency ? agency.name : "-"}</p>
      <p><strong>${tr("car")}:</strong> ${car ? car.name : "-"}</p>
      <p><strong>${tr("days")}:</strong> ${days || "-"}</p>
      <p><strong>${tr("insuranceTitle")}:</strong> ${insuranceText}</p>
      <p><strong>${tr("total")}:</strong> ${total ? fmtDzd(total) : "-"}</p>
    `;
    el.confirmBookingBtn.disabled = !(car && days > 0);
  }

  function applyTranslations() {
    document.querySelectorAll("[data-key]").forEach((node) => {
      const key = node.getAttribute("data-key");
      node.textContent = tr(key);
    });
    document.querySelectorAll("[data-key-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-key-placeholder");
      node.setAttribute("placeholder", tr(key));
    });
    document.documentElement.lang = state.lang;
    document.body.classList.toggle("rtl", state.lang === "ar");
    renderWilayas();
    renderAgencies();
    renderCars();
    renderSummary();
  }

  function handleSearch(event) {
    event.preventDefault();
    state.wilaya = el.wilayaSelect.value;
    state.agencyId = el.agencySelect.value;
    state.pickup = el.pickupDate.value;
    state.returnDate = el.returnDate.value;
    state.priceMax = Number(el.priceFilter.value || 0);
    state.seatMin = Number(el.seatFilter.value || 0);

    const d = daysBetween(state.pickup, state.returnDate);
    if (!d) {
      alert(tr("chooseDates"));
      return;
    }
    if (!state.agencyId) {
      setStep(2);
      return;
    }
    setStep(3);
    renderCars();
    renderSummary();
  }

  function initEvents() {
    el.langSwitcher.addEventListener("change", (e) => {
      state.lang = e.target.value;
      applyTranslations();
    });

    el.wilayaSelect.addEventListener("change", (e) => {
      state.wilaya = e.target.value;
      state.agencyId = "";
      state.selectedCarId = "";
      state.selectedInsurance = false;
      renderAgencies();
      renderCars();
      renderSummary();
      setStep(state.wilaya ? 2 : 1);
    });

    el.agencySelect.addEventListener("change", (e) => {
      state.agencyId = e.target.value;
      state.selectedCarId = "";
      state.selectedInsurance = false;
      renderCars();
      renderSummary();
      setStep(state.agencyId ? 3 : 2);
    });

    el.form.addEventListener("submit", handleSearch);

    el.carsContainer.addEventListener("click", (e) => {
      const favId = e.target.getAttribute("data-fav");
      const selectId = e.target.getAttribute("data-select");
      if (favId) {
        if (state.favorites.has(favId)) state.favorites.delete(favId);
        else state.favorites.add(favId);
        renderCars();
        return;
      }
      if (selectId) {
        state.selectedCarId = selectId;
        const insuranceInput = document.querySelector(`input[data-insurance="${selectId}"]`);
        state.selectedInsurance = insuranceInput ? insuranceInput.checked : false;
        setStep(4);
        renderCars();
        renderSummary();
      }
    });

    el.carsContainer.addEventListener("change", (e) => {
      const carId = e.target.getAttribute("data-insurance");
      if (!carId) return;
      if (state.selectedCarId === carId) {
        state.selectedInsurance = e.target.checked;
        renderSummary();
      }
    });

    el.confirmBookingBtn.addEventListener("click", () => {
      const car = getSelectedCar();
      const agency = getAgencyById(state.agencyId);
      const days = daysBetween(state.pickup, state.returnDate);
      if (!car || !agency || !days) return;
      const total = days * car.pricePerDay + (state.selectedInsurance ? car.insurancePrice : 0);
      el.confirmationContainer.classList.remove("hidden");
      el.confirmationContainer.innerHTML = `
        <h3>${tr("bookingDone")}</h3>
        <p>${tr("bookingDetails")}</p>
        <p><strong>${tr("agency")}:</strong> ${agency.name}</p>
        <p><strong>${tr("car")}:</strong> ${car.name}</p>
        <p><strong>${tr("days")}:</strong> ${days}</p>
        <p><strong>${tr("total")}:</strong> ${fmtDzd(total)}</p>
      `;
    });
  }

  function init() {
    renderWilayas();
    renderAgencies();
    renderSummary();
    initEvents();
    applyTranslations();
  }

  init();
})();
