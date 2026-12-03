const validEmail = "dimsky@gmail.com";
const validPassword = "12345";

const form = document.getElementById("loginForm");
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popup-title");
const popupMessage = document.getElementById("popup-message");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (email === validEmail && password === validPassword) {
    popupTitle.textContent = "Login Berhasil ";
    popupMessage.textContent = "Selamat datang kembali di DIMM JONG UN!";
    popup.classList.add("active");

    setTimeout(() => {
      window.location.href = "../index.html";
    }, 1500);
  } else {
    popupTitle.textContent = "Login Gagal";
    popupMessage.textContent = "Email atau kata sandi salah. Silakan coba lagi.";
    popup.classList.add("active");
  }
});

function closePopup() {
  popup.classList.remove("active");
}
