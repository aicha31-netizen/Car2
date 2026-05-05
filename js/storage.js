(function () {
  const KEYS = {
    db: "qr_db_v1",
    flow: "qr_flow_v1",
    admin: "qr_admin_auth_v1",
    users: "qr_users_v1",
    userSession: "qr_user_session_v1"
  };

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function initDb() {
    const raw = localStorage.getItem(KEYS.db);
    if (raw) return JSON.parse(raw);
    const db = {
      agencies: clone(window.APP_DATA.agencies),
      insuranceCompanies: clone(window.APP_DATA.insurancePartners),
      bookings: [],
      complaints: [],
      contacts: [],
      ratings: { cars: {}, agencies: {}, app: [] },
      owner: clone(window.APP_DATA.owner)
    };
    localStorage.setItem(KEYS.db, JSON.stringify(db));
    return db;
  }

  function getDb() {
    const db = initDb();
    // Keep owner contact aligned with platform owner's required details.
    db.owner = clone(window.APP_DATA.owner);
    saveDb(db);
    return db;
  }

  function saveDb(db) {
    localStorage.setItem(KEYS.db, JSON.stringify(db));
  }

  function getFlow() {
    const raw = localStorage.getItem(KEYS.flow);
    return raw ? JSON.parse(raw) : {};
  }

  function setFlow(flow) {
    localStorage.setItem(KEYS.flow, JSON.stringify(flow));
  }

  function setAdminAuth(v) {
    localStorage.setItem(KEYS.admin, v ? "1" : "0");
  }

  function isAdminAuth() {
    return localStorage.getItem(KEYS.admin) === "1";
  }

  function getUsers() {
    const raw = localStorage.getItem(KEYS.users);
    return raw ? JSON.parse(raw) : [];
  }

  function saveUsers(users) {
    localStorage.setItem(KEYS.users, JSON.stringify(users || []));
  }

  function normalizeEmail(email) {
    return String(email || "").trim().toLowerCase();
  }

  function normalizePhone(phone) {
    return String(phone || "").trim();
  }

  function findUserByIdentifier(identifier) {
    const value = String(identifier || "").trim();
    if (!value) return null;
    const email = value.toLowerCase();
    return getUsers().find((u) => normalizeEmail(u.email) === email || normalizePhone(u.phone) === value) || null;
  }

  function createUser(user) {
    const users = getUsers();
    const email = normalizeEmail(user.email);
    const phone = normalizePhone(user.phone);
    if (!email || !phone) {
      return { ok: false, error: "invalid_data" };
    }
    const exists = users.some((u) => normalizeEmail(u.email) === email || normalizePhone(u.phone) === phone);
    if (exists) {
      return { ok: false, error: "duplicate_user" };
    }
    const newUser = {
      id: `u_${Date.now()}`,
      fullName: String(user.fullName || "").trim(),
      email,
      phone,
      password: String(user.password || ""),
      verified: true,
      createdAt: Date.now()
    };
    users.push(newUser);
    saveUsers(users);
    return { ok: true, user: newUser };
  }

  function setUserSession(user) {
    localStorage.setItem(KEYS.userSession, JSON.stringify({
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      at: Date.now()
    }));
  }

  function getUserSession() {
    const raw = localStorage.getItem(KEYS.userSession);
    return raw ? JSON.parse(raw) : null;
  }

  function clearUserSession() {
    localStorage.removeItem(KEYS.userSession);
  }

  window.Store = {
    KEYS,
    getDb,
    saveDb,
    getFlow,
    setFlow,
    setAdminAuth,
    isAdminAuth,
    getUsers,
    saveUsers,
    findUserByIdentifier,
    createUser,
    setUserSession,
    getUserSession,
    clearUserSession
  };
})();
