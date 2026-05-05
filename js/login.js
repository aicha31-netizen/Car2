(function () {
  const form = document.getElementById("loginForm");
  const identifier = document.getElementById("loginIdentifier");
  const password = document.getElementById("loginPassword");
  const message = document.getElementById("loginMessage");
  function tr(key, fallback) {
    if (!window.I18NApp) return fallback || key;
    const value = window.I18NApp.t(key);
    return value === key ? (fallback || key) : value;
  }

  function setMessage(text, isError) {
    message.textContent = text || "";
    message.classList.toggle("auth-error", Boolean(isError));
    message.classList.toggle("auth-success", !isError && Boolean(text));
  }

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    setMessage("", false);

    const idValue = String(identifier.value || "").trim();
    const pwdValue = String(password.value || "");

    if (!idValue || !pwdValue) {
      setMessage(tr("pleaseFillAllFields", "Please fill in all fields."), true);
      return;
    }

    const user = window.Store.findUserByIdentifier(idValue);
    if (!user) {
      setMessage(tr("userNotFoundRegister", "User not found. Please register first."), true);
      return;
    }

    if (String(user.password || "") !== pwdValue) {
      setMessage(tr("wrongPasswordTryAgain", "Wrong password. Please try again."), true);
      return;
    }

    window.Store.setUserSession(user);
    setMessage(tr("loginSuccessRedirect", "Login successful. Redirecting..."), false);
    setTimeout(function () {
      window.location.href = "./index.html";
    }, 700);
  });
})();
