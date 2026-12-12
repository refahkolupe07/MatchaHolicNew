// Toggle menu mobile
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".link");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("buka");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("aktif"));
    link.classList.add("aktif");
    navMenu.classList.remove("buka");
  });
});

// Formulir kontak (belum ada backend)
const formKontak = document.getElementById("formKontak");

formKontak.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Pesan Anda terkirim. Tim RasaKita akan menghubungi Anda.");
  formKontak.reset();
});
