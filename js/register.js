(function () {
  const registerForm = document.getElementById("registerForm");
  const otpForm = document.getElementById("otpForm");
  const fullName = document.getElementById("regFullName");
  const email = document.getElementById("regEmail");
  const phone = document.getElementById("regPhone");
  const password = document.getElementById("regPassword");
  const otpCode = document.getElementById("otpCode");
  const message = document.getElementById("registerMessage");
  const otpSessionKey = "qr_signup_otp_v1";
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

  function setStep(step) {
    registerForm.classList.toggle("hidden", step !== "register");
    otpForm.classList.toggle("hidden", step !== "otp");
  }

  function saveOtpSession(payload) {
    sessionStorage.setItem(otpSessionKey, JSON.stringify(payload));
  }

  function getOtpSession() {
    const raw = sessionStorage.getItem(otpSessionKey);
    return raw ? JSON.parse(raw) : null;
  }

  function clearOtpSession() {
    sessionStorage.removeItem(otpSessionKey);
  }

  setStep("register");
  setMessage("", false);

  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    setMessage("", false);

    const payload = {
      fullName: String(fullName.value || "").trim(),
      email: String(email.value || "").trim().toLowerCase(),
      phone: String(phone.value || "").trim(),
      password: String(password.value || "")
    };

    if (!payload.fullName || !payload.email || !payload.phone || !payload.password) {
      setMessage(tr("pleaseFillAllFields", "Please fill in all fields."), true);
      return;
    }

    if (payload.password.length < 6) {
      setMessage(tr("passwordMinLength", "Password must contain at least 6 characters."), true);
      return;
    }

    if (window.Store.findUserByIdentifier(payload.email) || window.Store.findUserByIdentifier(payload.phone)) {
      setMessage(tr("accountExists", "Account already exists with this email or phone."), true);
      return;
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    saveOtpSession({ payload: payload, otp: otp, createdAt: Date.now() });
    setStep("otp");
    setMessage(`${tr("verificationCodeSent", "Verification code sent. Demo OTP")}: ${otp}`, false);
    otpCode.focus();
  });

  otpForm.addEventListener("submit", function (e) {
    e.preventDefault();
    setMessage("", false);

    const otpSession = getOtpSession();
    if (!otpSession) {
      setStep("register");
      setMessage(tr("verificationExpired", "Verification expired. Please register again."), true);
      return;
    }

    const entered = String(otpCode.value || "").trim();
    if (!entered) {
      setMessage(tr("enterVerificationCode", "Please enter the verification code."), true);
      return;
    }

    if (entered !== String(otpSession.otp)) {
      setMessage(tr("invalidVerificationCode", "Invalid verification code."), true);
      return;
    }

    const result = window.Store.createUser(otpSession.payload);
    if (!result.ok) {
      setStep("register");
      if (result.error === "duplicate_user") {
        setMessage(tr("accountExistsSignIn", "This account already exists. Please sign in."), true);
      } else {
        setMessage(tr("couldNotCreateAccount", "Could not create account. Please try again."), true);
      }
      clearOtpSession();
      return;
    }

    window.Store.setUserSession(result.user);
    clearOtpSession();
    setMessage(tr("registrationSuccess", "Registration successful. You are now logged in."), false);
    setTimeout(function () {
      window.location.href = "./index.html";
    }, 800);
  });
})();
