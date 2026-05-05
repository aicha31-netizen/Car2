(function () {
  const db = window.Store.getDb();
  document.getElementById("ownerContact").textContent = `${db.owner.name} | ${db.owner.email} | ${db.owner.phone}`;
  const form = document.getElementById("complaintForm");
  const done = document.getElementById("complaintDone");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const item = {
      id: `CMP-${Date.now()}`,
      email: document.getElementById("complaintEmail").value,
      bookingId: document.getElementById("complaintBookingId").value || "",
      message: document.getElementById("complaintMessage").value,
      replacementRequested: document.getElementById("replacementRequest").checked,
      ts: Date.now()
    };
    db.complaints.unshift(item);
    db.contacts.unshift({ email: item.email, message: item.message, ts: item.ts });
    window.Store.saveDb(db);
    form.reset();
    done.textContent = window.I18NApp ? window.I18NApp.t("complaintSubmitted") : "Complaint submitted successfully.";
  });
})();
