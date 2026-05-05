(function () {
  const flow = window.Store.getFlow();
  if (!flow.carId) window.location.href = "./cars.html";
  const db = window.Store.getDb();
  const agency = db.agencies.find((a) => a.id === flow.agencyId);
  const car = agency.cars.find((c) => c.id === flow.carId);
  const form = document.getElementById("bookingPageForm");
  const email = document.getElementById("userEmail");
  const insurance = document.getElementById("insuranceCheck");
  const partner = document.getElementById("insurancePartner");
  const summary = document.getElementById("bookingSummary");

  partner.innerHTML = db.insuranceCompanies.map((i) => `<option value="${i}">${i}</option>`).join("");
  function daysBetween(start, end) {
    return Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / (1000 * 60 * 60 * 24));
  }
  function total() {
    const days = daysBetween(flow.pickup, flow.returnDate);
    return days * car.pricePerDay + (insurance.checked ? car.insurancePrice : 0);
  }
  function render() {
    const days = daysBetween(flow.pickup, flow.returnDate);
    summary.innerHTML = `<p>${agency.name}</p><p>${car.name}</p><p>${days} days</p><p><strong>${total()} DZD</strong></p>`;
  }
  render();
  insurance.addEventListener("change", render);
  if (window.I18NApp) document.addEventListener("languageChanged", render);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const days = daysBetween(flow.pickup, flow.returnDate);
    const booking = {
      id: `BKG-${Date.now()}`,
      agencyId: agency.id,
      carId: car.id,
      email: email.value,
      pickup: flow.pickup,
      returnDate: flow.returnDate,
      insurance: insurance.checked,
      insurancePartner: partner.value,
      total: total(),
      status: "pending"
    };
    db.bookings.unshift(booking);
    window.Store.saveDb(db);
    window.Store.setFlow({ ...flow, bookingId: booking.id, email: email.value });
    window.location.href = "./confirmation.html";
  });
})();
