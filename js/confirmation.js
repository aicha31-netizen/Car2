(function () {
  const flow = window.Store.getFlow();
  const db = window.Store.getDb();
  const box = document.getElementById("confirmDetails");
  const popup = document.getElementById("postBookingRating");
  const stars = document.getElementById("bookingStars");
  const submit = document.getElementById("submitBookingRating");
  const comment = document.getElementById("bookingComment");
  let score = 0;

  const booking = db.bookings.find((b) => b.id === flow.bookingId);
  function render() {
    if (!booking) {
      box.innerHTML = "<p>No booking found.</p>";
      return;
    }
    const agency = db.agencies.find((a) => a.id === booking.agencyId);
    const car = agency.cars.find((c) => c.id === booking.carId);
    box.innerHTML = `<p><strong>Booking ID:</strong> ${booking.id}</p>
    <p><strong>Email confirmation sent to:</strong> ${booking.email} (simulated)</p>
    <p><strong>Agency:</strong> ${agency.name}</p><p><strong>Car:</strong> ${car.name}</p><p><strong>Total:</strong> ${booking.total} DZD</p>`;
  }
  render();
  if (window.I18NApp) document.addEventListener("languageChanged", render);

  stars.innerHTML = [1, 2, 3, 4, 5].map((n) => `<button class="star" data-s="${n}">★</button>`).join("");
  stars.addEventListener("click", (e) => {
    const s = Number(e.target.getAttribute("data-s"));
    if (!s) return;
    score = s;
    [...stars.children].forEach((st, i) => st.classList.toggle("active", i < s));
  });
  popup.classList.add("show");

  submit.addEventListener("click", () => {
    if (!score) return;
    db.ratings.cars[car.id] = db.ratings.cars[car.id] || [];
    db.ratings.cars[car.id].push({ score, comment: comment.value, bookingId: booking.id, ts: Date.now() });
    db.ratings.agencies[agency.id] = db.ratings.agencies[agency.id] || [];
    db.ratings.agencies[agency.id].push({ score, comment: comment.value, bookingId: booking.id, ts: Date.now() });
    window.Store.saveDb(db);
    popup.classList.remove("show");
  });
})();
