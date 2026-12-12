// ==========================================================
// RasaKita - Logika halaman publik (render menu, keranjang, popup)
// ==========================================================

(function () {
  "use strict";

  // Render daftar menu dari data toko
  RK.renderTerlaris(document.getElementById("gridTerlaris"));
  RK.renderMenu(document.getElementById("gridMenu"));
  RK.pasangInfoToko();

  // ------------------------- Notifikasi ringan -------------------------
  let wadahNotif = null;

  function notif(teks, jenis) {
    if (!wadahNotif) {
      wadahNotif = document.createElement("div");
      wadahNotif.className = "notif";
      document.body.appendChild(wadahNotif);
    }
    wadahNotif.textContent = teks;
    wadahNotif.className = "notif tampil" + (jenis ? " " + jenis : "");
    clearTimeout(wadahNotif._timer);
    wadahNotif._timer = setTimeout(function () {
      wadahNotif.className = "notif";
    }, 2600);
  }

  window.notifRasaKita = notif;

  // ------------------------- Tambah ke keranjang -------------------------
  function tambahKeKeranjang(id, nama) {
    const user = RK.userAktif();

    if (!user) {
      notif("Masuk dulu untuk memesan.", "gagal");
      setTimeout(function () {
        location.href = "login.html?next=" + encodeURIComponent("menu.html");
      }, 700);
      return false;
    }

    if (user.peran !== "pembeli") {
      notif("Akun penjual tidak bisa memesan. Masuk sebagai pembeli.", "gagal");
      return false;
    }

    try {
      RK.tambahKeranjang(id);
      RK.pasangNav();
      notif((nama || "Menu") + " masuk keranjang.", "sukses");
      return true;
    } catch (err) {
      notif(err.message, "gagal");
      return false;
    }
  }

  window.tambahKeKeranjang = tambahKeKeranjang;

  // ------------------------- Popup detail produk -------------------------
  const popup = document.getElementById("popupProduk");
  const popupPesan = document.getElementById("popupPesan");
  const popupKeranjang = document.getElementById("popupKeranjang");
  const popupNama = document.getElementById("popupNama");

  function idPopup() {
    return popup ? popup.getAttribute("data-id") : "";
  }

  if (popupPesan) {
    popupPesan.addEventListener("click", function () {
      const id = idPopup();
      if (id) tambahKeKeranjang(id, popupNama ? popupNama.textContent : "");
      if (popup) popup.classList.add("sembunyi");
    });
  }

  if (popupKeranjang) {
    popupKeranjang.addEventListener("click", function () {
      const id = idPopup();
      const berhasil = id ? tambahKeKeranjang(id, popupNama ? popupNama.textContent : "") : false;
      if (popup) popup.classList.add("sembunyi");
      if (berhasil) location.href = "checkout.html";
    });
  }
})();
