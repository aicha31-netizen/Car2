(function () {
  const db = window.Store.getDb();
  const stars = document.getElementById("appStars");
  const submit = document.getElementById("submitAppRating");
  const comment = document.getElementById("appComment");
  const meta = document.getElementById("appRatingMeta");
  let score = 0;
  function tr(key, fallback) {
    if (!window.I18NApp) return fallback || key;
    const value = window.I18NApp.t(key);
    return value === key ? (fallback || key) : value;
  }
  stars.innerHTML = [1, 2, 3, 4, 5].map((n) => `<button class="star" data-s="${n}">★</button>`).join("");

  function refreshMeta() {
    const arr = db.ratings.app;
    const avg = arr.length ? (arr.reduce((a, b) => a + b.score, 0) / arr.length).toFixed(1) : "0.0";
    meta.textContent = `${tr("avgAppRating", "Average app rating")}: ${avg} (${arr.length} ${tr("reviews", "reviews")})`;
  }
  refreshMeta();

  stars.addEventListener("click", (e) => {
    const s = Number(e.target.getAttribute("data-s"));
    if (!s) return;
    score = s;
    [...stars.children].forEach((st, i) => st.classList.toggle("active", i < s));
  });
  submit.addEventListener("click", () => {
    if (!score) return;
    db.ratings.app.unshift({ score, comment: comment.value, ts: Date.now() });
    window.Store.saveDb(db);
    comment.value = "";
    score = 0;
    [...stars.children].forEach((st) => st.classList.remove("active"));
    refreshMeta();
  });
})();
