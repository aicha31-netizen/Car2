const form = document.getElementById("adminLoginForm");
const msg = document.getElementById("adminLoginMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("adminUser").value;
  const password = document.getElementById("adminPass").value;

  if (username === "admin" && password === "1234") {

    localStorage.setItem("isAdmin", "true");
    window.location.href = "admin.html";

  } else {
    msg.textContent = "Wrong username or password";
    msg.style.color = "red";
  }
});