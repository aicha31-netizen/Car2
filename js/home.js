(function () {
  const form = document.getElementById("homeFlowForm");
  const wilaya = document.getElementById("wilayaSelect");
  const pickup = document.getElementById("pickupDate");
  const ret = document.getElementById("returnDate");
  const ownerFooter = document.getElementById("ownerFooter");
  const formFeedback = document.getElementById("formFeedback");
  const wilayaError = document.getElementById("wilayaError");
  const pickupError = document.getElementById("pickupError");
  const returnError = document.getElementById("returnError");
  const navLinks = document.querySelectorAll("[data-nav-link]");

  const db = window.Store.getDb();
  const flow = window.Store.getFlow();

  wilaya.innerHTML = `<option value="">Select Wilaya</option>${window.APP_DATA.wilayas.map((w) => `<option value="${w}">${w}</option>`).join("")}`;
  if (flow.wilaya) wilaya.value = flow.wilaya;
  if (flow.pickup) pickup.value = flow.pickup;
  if (flow.returnDate) ret.value = flow.returnDate;
  ownerFooter.textContent = `${db.owner.name} | ${db.owner.email} | ${db.owner.phone}`;
  const rentTabBtn = document.getElementById("rentTabBtn");
  const insuranceTabBtn = document.getElementById("insuranceTabBtn");
  if (rentTabBtn) rentTabBtn.addEventListener("click", () => window.location.href = "./cars.html");
  if (insuranceTabBtn) insuranceTabBtn.addEventListener("click", () => window.location.href = "./contact.html");

  function setFeedback(message) {
    if (!formFeedback) return;
    formFeedback.textContent = message || "";
  }

  function tr(key, fallback) {
    if (!window.I18NApp) return fallback || key;
    const value = window.I18NApp.t(key);
    return value === key ? (fallback || key) : value;
  }

  function setFieldError(field, el, message) {
    if (el) el.textContent = message || "";
    if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function clearFieldErrors() {
    setFieldError(wilaya, wilayaError, "");
    setFieldError(pickup, pickupError, "");
    setFieldError(ret, returnError, "");
  }

  function validateFlowInputs() {
    clearFieldErrors();
    const pickupTime = new Date(pickup.value).getTime();
    const returnTime = new Date(ret.value).getTime();
    let isValid = true;

    if (!wilaya.value) {
      setFieldError(wilaya, wilayaError, tr("errorSelectWilaya", "Please select a wilaya."));
      isValid = false;
    }
    if (!pickup.value) {
      setFieldError(pickup, pickupError, tr("errorPickupRequired", "Please choose pickup date and time."));
      isValid = false;
    }
    if (!ret.value) {
      setFieldError(ret, returnError, tr("errorReturnRequired", "Please choose return date and time."));
      isValid = false;
    }

    if (!isValid) {
      setFeedback(tr("errorRequiredFields", "Please fill in all required fields."));
      return false;
    }

    if (Number.isNaN(pickupTime) || Number.isNaN(returnTime)) {
      setFieldError(pickup, pickupError, tr("errorInvalidPickup", "Invalid pickup date/time."));
      setFieldError(ret, returnError, tr("errorInvalidReturn", "Invalid return date/time."));
      setFeedback(tr("errorInvalidDates", "Please enter valid pickup and return date/time values."));
      return false;
    }

    if (returnTime <= pickupTime) {
      setFieldError(ret, returnError, tr("errorReturnAfterPickup", "Return date/time must be after pickup date/time."));
      setFeedback(tr("errorReturnAfterPickup", "Return date/time must be after pickup date/time."));
      return false;
    }

    setFeedback("");
    return true;
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href") || "";
      if (!href.startsWith("#")) return;
      event.preventDefault();
      const section = document.querySelector(href);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateFlowInputs()) return;
    window.Store.setFlow({ ...flow, wilaya: wilaya.value, pickup: pickup.value, returnDate: ret.value });
    window.location.href = "./agencies.html";
  });

  [wilaya, pickup, ret].forEach((field) => {
    field.addEventListener("change", validateFlowInputs);
  });

  if (window.I18NApp) {
    document.addEventListener("languageChanged", () => {
      wilaya.innerHTML = `<option value="">${window.I18NApp.t("selectWilaya")}</option>${window.APP_DATA.wilayas.map((w) => `<option value="${w}">${w}</option>`).join("")}`;
      if (flow.wilaya) wilaya.value = flow.wilaya;
      validateFlowInputs();
    });
  }
  const adminBtn = document.getElementById("adminBtn");
const isAdmin = localStorage.getItem("isAdmin");

if (adminBtn) {
  if (isAdmin === "true") {
    adminBtn.style.display = "inline-block";
  } else {
    adminBtn.style.display = "none";
  }
}
})();
