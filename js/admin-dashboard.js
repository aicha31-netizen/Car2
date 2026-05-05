(function () {
  if (!window.Store.isAdminAuth()) {
    window.location.href = "./admin-login.html";
    return;
  }
  const db = window.Store.getDb();
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    document.getElementById(`tab-${b.dataset.tab}`).classList.add("active");
  }));

  document.getElementById("logoutAdmin").addEventListener("click", () => {
    window.Store.setAdminAuth(false);
    window.location.href = "./admin-login.html";
  });

  function save() { window.Store.saveDb(db); renderAll(); }
  function carRows() {
    const rows = [];
    db.agencies.forEach((a) => a.cars.forEach((c) => rows.push({ ...c, agencyName: a.name, agencyId: a.id, wilaya: a.wilaya })));
    return rows;
  }
  function avg(arr) { return arr.length ? (arr.reduce((x, y) => x + y.score, 0) / arr.length).toFixed(1) : "0.0"; }

  function renderCars() {
    const wrap = document.getElementById("carsAdmin");
    wrap.innerHTML = `<div class="grid three"><input id="newCarName" placeholder="Car name"><input id="newCarPrice" placeholder="Price/day" type="number"><input id="newCarImage" placeholder="Image URL"></div>
    <div class="grid two"><select id="newCarAgency">${db.agencies.map((a) => `<option value="${a.id}">${a.name}</option>`).join("")}</select><button class="btn btn-primary" id="addCarBtn">Add Car</button></div>
    <div class="table-wrap"><table><thead><tr><th>Name</th><th>Agency</th><th>Wilaya</th><th>Price</th><th>Actions</th></tr></thead><tbody>
    ${carRows().map((c) => `<tr><td>${c.name}</td><td>${c.agencyName}</td><td>${c.wilaya}</td><td>${c.pricePerDay}</td><td><button class="btn" data-delcar="${c.id}" data-ag="${c.agencyId}">Delete</button></td></tr>`).join("")}
    </tbody></table></div>`;
    document.getElementById("addCarBtn").onclick = () => {
      const ag = db.agencies.find((a) => a.id === document.getElementById("newCarAgency").value);
      ag.cars.push({
        id: `c-${Date.now()}`,
        name: document.getElementById("newCarName").value,
        seats: 5, transmission: "Manual", available: true,
        pricePerDay: Number(document.getElementById("newCarPrice").value || 0),
        insurancePrice: 1500,
        image: document.getElementById("newCarImage").value || "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80"
      });
      save();
    };
    wrap.querySelectorAll("[data-delcar]").forEach((btn) => btn.onclick = () => {
      const ag = db.agencies.find((a) => a.id === btn.dataset.ag);
      ag.cars = ag.cars.filter((c) => c.id !== btn.dataset.delcar);
      save();
    });
  }

  function renderAgencies() {
    const wrap = document.getElementById("agenciesAdmin");
    wrap.innerHTML = `<div class="grid three"><input id="newAgencyName" placeholder="Agency name"><input id="newAgencyPhone" placeholder="Phone"><select id="newAgencyWilaya">${window.APP_DATA.wilayas.map((w) => `<option>${w}</option>`).join("")}</select></div>
    <div class="grid two"><input id="newAgencyEmail" placeholder="Email"><button class="btn btn-primary" id="addAgencyBtn">Add Agency</button></div>
    <div class="table-wrap"><table><thead><tr><th>Name</th><th>Wilaya</th><th>Contact</th><th>Actions</th></tr></thead><tbody>
    ${db.agencies.map((a) => `<tr><td>${a.name}</td><td>${a.wilaya}</td><td>${a.phone} | ${a.email}</td><td><button class="btn" data-delagency="${a.id}">Delete</button></td></tr>`).join("")}
    </tbody></table></div>`;
    document.getElementById("addAgencyBtn").onclick = () => {
      db.agencies.push({
        id: `ag-${Date.now()}`,
        name: document.getElementById("newAgencyName").value,
        wilaya: document.getElementById("newAgencyWilaya").value,
        phone: document.getElementById("newAgencyPhone").value,
        email: document.getElementById("newAgencyEmail").value,
        description: "New agency profile",
        cars: []
      });
      save();
    };
    wrap.querySelectorAll("[data-delagency]").forEach((btn) => btn.onclick = () => {
      db.agencies = db.agencies.filter((a) => a.id !== btn.dataset.delagency);
      save();
    });
  }

  function renderInsurance() {
    const wrap = document.getElementById("insuranceAdmin");
    wrap.innerHTML = `<div class="inline"><input id="newIns" placeholder="Insurance company"><button class="btn btn-primary" id="addInsBtn">Add</button></div>
    <ul>${db.insuranceCompanies.map((i, idx) => `<li>${i} <button class="btn" data-deli="${idx}">Delete</button></li>`).join("")}</ul>`;
    document.getElementById("addInsBtn").onclick = () => { db.insuranceCompanies.push(document.getElementById("newIns").value); save(); };
    wrap.querySelectorAll("[data-deli]").forEach((b) => b.onclick = () => { db.insuranceCompanies.splice(Number(b.dataset.deli), 1); save(); });
  }

  function renderBookings() {
    document.getElementById("bookingsAdmin").innerHTML = `<div class="table-wrap"><table><thead><tr><th>ID</th><th>Email</th><th>Total</th><th>Status</th><th>Action</th></tr></thead><tbody>
    ${db.bookings.map((b) => `<tr><td>${b.id}</td><td>${b.email}</td><td>${b.total}</td><td><span class="badge status-${b.status}">${b.status}</span></td><td>
    <button class="btn" data-status="${b.id}:pending">Pending</button><button class="btn" data-status="${b.id}:confirmed">Confirm</button><button class="btn" data-status="${b.id}:cancelled">Cancel</button></td></tr>`).join("")}
    </tbody></table></div>`;
    document.querySelectorAll("[data-status]").forEach((b) => b.onclick = () => {
      const [id, st] = b.dataset.status.split(":");
      const bk = db.bookings.find((x) => x.id === id); bk.status = st; save();
    });
  }
  function renderComplaints() {
    document.getElementById("complaintsAdmin").innerHTML = `<div class="table-wrap"><table><thead><tr><th>ID</th><th>Email</th><th>Booking</th><th>Replacement</th><th>Message</th></tr></thead><tbody>
    ${db.complaints.map((c) => `<tr><td>${c.id}</td><td>${c.email}</td><td>${c.bookingId || "-"}</td><td>${c.replacementRequested ? "Yes" : "No"}</td><td>${c.message}</td></tr>`).join("")}
    </tbody></table></div>`;
  }
  function renderRatings() {
    const agencyRows = db.agencies.map((a) => `<tr><td>${a.name}</td><td>${avg(db.ratings.agencies[a.id] || [])}</td><td>${(db.ratings.agencies[a.id] || []).length}</td></tr>`).join("");
    const allCars = carRows().map((c) => `<tr><td>${c.name}</td><td>${avg(db.ratings.cars[c.id] || [])}</td><td>${(db.ratings.cars[c.id] || []).length}</td></tr>`).join("");
    document.getElementById("ratingsAdmin").innerHTML = `<h4>Agency Ratings</h4><div class="table-wrap"><table><thead><tr><th>Agency</th><th>Avg</th><th>Reviews</th></tr></thead><tbody>${agencyRows}</tbody></table></div>
    <h4>Car Ratings</h4><div class="table-wrap"><table><thead><tr><th>Car</th><th>Avg</th><th>Reviews</th></tr></thead><tbody>${allCars}</tbody></table></div>`;
  }
  function renderContacts() {
    document.getElementById("contactsAdmin").innerHTML = `<div class="grid three"><input id="ownerName" value="${db.owner.name}"><input id="ownerEmail" value="${db.owner.email}"><input id="ownerPhone" value="${db.owner.phone}"></div>
    <button class="btn btn-primary" id="saveOwnerBtn">Save Owner Contact</button>
    <h4>All Contacts</h4><ul>${db.contacts.map((c) => `<li>${c.email}: ${c.message}</li>`).join("")}</ul>`;
    document.getElementById("saveOwnerBtn").onclick = () => {
      db.owner.name = document.getElementById("ownerName").value;
      db.owner.email = document.getElementById("ownerEmail").value;
      db.owner.phone = document.getElementById("ownerPhone").value;
      save();
    };
  }

  function renderAll() { renderCars(); renderAgencies(); renderInsurance(); renderBookings(); renderComplaints(); renderRatings(); renderContacts(); }
  renderAll();
  if (window.I18NApp) document.addEventListener("languageChanged", renderAll);
})();
