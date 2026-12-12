// Toggle menu mobile
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".link");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("buka");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("aktif"));
    link.classList.add("aktif");
    navMenu.classList.remove("buka");
  });
});

// Banner Carousel (Auto-Slide) - hanya di Beranda
const slides = document.getElementById("slides");
const dotsWrap = document.getElementById("dots");

if (slides && dotsWrap) {
  const totalSlide = slides.children.length;
  let index = 0;

  for (let i = 0; i < totalSlide; i++) {
    const dot = document.createElement("button");
    dot.className = i === 0 ? "dot aktif" : "dot";
    dot.setAttribute("aria-label", `Slide ${i + 1}`);
    dot.addEventListener("click", () => {
      index = i;
      updateSlide();
      resetTimer();
    });
    dotsWrap.appendChild(dot);
  }

  const dots = document.querySelectorAll(".dot");

  function updateSlide() {
    slides.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle("aktif", i === index);
    });
  }

  function nextSlide() {
    index = (index + 1) % totalSlide;
    updateSlide();
  }

  let timer = setInterval(nextSlide, 4000);

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(nextSlide, 4000);
  }
}

// Tombol pesan produk
const pesanBtns = document.querySelectorAll(".btn[data-nama]");

pesanBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (typeof tambahKeKeranjang === "function") {
      tambahKeKeranjang(btn.dataset.id, btn.dataset.nama);
    }
  });
});

// Daftar card (dipakai pagination + popup)
const semuaCard = [...document.querySelectorAll(".card")];
semuaCard.forEach((card, i) => {
  card.dataset.urutan = i;
});

// Pagination + pencarian + urutan harga - hanya di halaman menu
const gridMenu = document.getElementById("gridMenu");
const kotakHalaman = document.getElementById("pagination");
const inputCari = document.getElementById("cariMenu");
const pesanKosong = document.getElementById("pesanKosong");
const urutHarga = document.getElementById("urutHarga");
const perHalaman = 12;

let halaman = 1;
let kataCari = "";
let totalHalaman = 1;

function daftarTampil() {
  return semuaCard.filter((card) =>
    card.querySelector("h3").textContent.toLowerCase().includes(kataCari)
  );
}

function hargaAngka(card) {
  return Number(card.querySelector(".harga").textContent.replace(/\D/g, ""));
}

function urutkanCard(mode) {
  if (mode === "murah") {
    semuaCard.sort((a, b) => hargaAngka(a) - hargaAngka(b));
  } else if (mode === "mahal") {
    semuaCard.sort((a, b) => hargaAngka(b) - hargaAngka(a));
  } else {
    semuaCard.sort((a, b) => Number(a.dataset.urutan) - Number(b.dataset.urutan));
  }

  semuaCard.forEach((card) => gridMenu.appendChild(card));
}

function tampilHalaman() {
  const tampil = daftarTampil();

  totalHalaman = Math.ceil(tampil.length / perHalaman) || 1;
  if (halaman > totalHalaman) halaman = 1;

  semuaCard.forEach((card) => card.classList.add("sembunyi"));

  const mulai = (halaman - 1) * perHalaman;
  tampil.slice(mulai, mulai + perHalaman).forEach((card) => {
    card.classList.remove("sembunyi");
  });

  pesanKosong.classList.toggle("sembunyi", tampil.length > 0);
  buatTombolHalaman();
}

function buatTombolHalaman() {
  kotakHalaman.innerHTML = "";

  if (totalHalaman < 2) {
    kotakHalaman.classList.add("sembunyi");
    return;
  }

  kotakHalaman.classList.remove("sembunyi");

  for (let i = 1; i <= totalHalaman; i++) {
    const tombol = document.createElement("button");
    tombol.textContent = i;
    tombol.className = i === halaman ? "tombol-page aktif" : "tombol-page";
    tombol.addEventListener("click", () => {
      halaman = i;
      tampilHalaman();
      document.getElementById("menu").scrollIntoView();
    });
    kotakHalaman.appendChild(tombol);
  }
}

if (gridMenu && kotakHalaman && inputCari && pesanKosong) {
  inputCari.addEventListener("input", () => {
    kataCari = inputCari.value.toLowerCase();
    halaman = 1;
    tampilHalaman();
  });

  if (urutHarga) {
    urutHarga.addEventListener("change", () => {
      urutkanCard(urutHarga.value);
      halaman = 1;
      tampilHalaman();
    });
  }

  tampilHalaman();
}

// Detail produk (popup)
const popupProduk = document.getElementById("popupProduk");

if (popupProduk) {
  const tombolTutup = document.getElementById("tutupPopup");
  const popupFoto = document.getElementById("popupFoto");
  const popupNama = document.getElementById("popupNama");
  const popupDeskripsi = document.getElementById("popupDeskripsi");

  function bukaDetail(card) {
    const foto = card.querySelector(".foto");

    popupFoto.src = foto.src;
    popupFoto.alt = foto.alt;
    popupNama.textContent = card.querySelector("h3").textContent;
    popupDeskripsi.textContent = card.querySelector("p").textContent;
    popupProduk.dataset.id = card.dataset.id || "";

    popupProduk.classList.remove("sembunyi");
  }

  function tutupDetail() {
    popupProduk.classList.add("sembunyi");
  }

  semuaCard.forEach((card) => {
    card.addEventListener("click", () => bukaDetail(card));
  });

  tombolTutup.addEventListener("click", tutupDetail);

  popupProduk.addEventListener("click", (e) => {
    if (e.target === popupProduk) tutupDetail();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") tutupDetail();
  });
}
