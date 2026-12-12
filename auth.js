// ==========================================================
// RasaKita - Autentikasi, navbar, dan penjaga halaman
// ==========================================================

(function () {
  "use strict";

  const halamanIni = (location.pathname.split("/").pop() || "index.html") + location.search;

  function linkMasuk() {
    return "login.html?next=" + encodeURIComponent(halamanIni);
  }

  function urlAman(tujuan, cadangan) {
    if (tujuan && /^[a-zA-Z0-9._-]+\.html(\?.*)?$/.test(tujuan)) return tujuan;
    return cadangan;
  }

  function halamanPeran(user) {
    return user.peran === "penjual" ? "dashboard.html" : "index.html";
  }

  // ------------------------- Navbar -------------------------
  function pasangNav() {
    const wadah = document.getElementById("navAkun");
    if (!wadah) return;

    const user = RK.userAktif();

    if (!user) {
      wadah.innerHTML = '<a href="' + linkMasuk() + '" class="link nav-masuk">Masuk</a>';
      return;
    }

    const nama = RK.esc(user.nama);
    let isi =
      '<span class="nav-user">' + nama +
        "<em>" + (user.peran === "penjual" ? "Penjual" : "Pembeli") + "</em>" +
      "</span>";

    if (user.peran === "penjual") {
      isi += '<a href="dashboard.html" class="link">Dashboard</a>';
    } else {
      const jumlah = RK.jumlahKeranjang();
      isi +=
        '<a href="checkout.html" class="link nav-keranjang">Keranjang' +
          (jumlah ? '<span class="badge-keranjang">' + jumlah + "</span>" : "") +
        "</a>" +
        '<a href="pesanan.html" class="link">Pesanan</a>';
    }

    isi += '<button type="button" class="link nav-keluar" data-keluar>Keluar</button>';
    wadah.innerHTML = isi;

    const tombolKeluar = wadah.querySelector("[data-keluar]");
    if (tombolKeluar) {
      tombolKeluar.addEventListener("click", function () {
        RK.keluar();
        location.href = "index.html";
      });
    }
  }

  RK.pasangNav = pasangNav;

  // ------------------------- Penjaga halaman -------------------------
  function jagaHalaman() {
    const butuh = document.body.getAttribute("data-peran");
    if (!butuh) return true;

    const user = RK.userAktif();

    if (!user) {
      const next = encodeURIComponent(halamanIni);
      location.replace("login.html?next=" + next);
      return false;
    }

    if (user.peran !== butuh) {
      location.replace(halamanPeran(user));
      return false;
    }

    return true;
  }

  // ------------------------- Halaman login -------------------------
  function pasangLogin() {
    const formLogin = document.getElementById("formLogin");
    const formDaftar = document.getElementById("formDaftar");
    if (!formLogin && !formDaftar) return;

    const tabs = document.querySelectorAll(".auth-tab");
    const pesanLogin = document.getElementById("pesanLogin");
    const pesanDaftar = document.getElementById("pesanDaftar");

    function tampilPesan(el, teks, jenis) {
      if (!el) return;
      el.textContent = teks || "";
      el.className = "auth-pesan" + (teks ? " tampil" : "") + (jenis ? " " + jenis : "");
    }

    function pilihTab(nama) {
      const judul = document.getElementById("judulAuth");
      if (judul) judul.textContent = nama === "daftar" ? "Buat akun RasaKita" : "Masuk ke RasaKita";
      tabs.forEach(function (tab) {
        tab.classList.toggle("aktif", tab.getAttribute("data-tab") === nama);
      });
      if (formLogin) formLogin.classList.toggle("sembunyi", nama !== "masuk");
      if (formDaftar) formDaftar.classList.toggle("sembunyi", nama !== "daftar");
      tampilPesan(pesanLogin, "");
      tampilPesan(pesanDaftar, "");
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        pilihTab(tab.getAttribute("data-tab"));
      });
    });

    const nextParam = new URLSearchParams(location.search).get("next");

    if (formLogin) {
      formLogin.addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        try {
          const user = RK.masuk(email, password);
          const tujuan = urlAman(nextParam, halamanPeran(user));
          tampilPesan(pesanLogin, "Berhasil masuk. Mengalihkan...", "sukses");
          location.href = tujuan;
        } catch (err) {
          tampilPesan(pesanLogin, err.message, "gagal");
        }
      });
    }

    if (formDaftar) {
      formDaftar.addEventListener("submit", function (e) {
        e.preventDefault();
        const nama = document.getElementById("daftarNama").value;
        const email = document.getElementById("daftarEmail").value;
        const password = document.getElementById("daftarPassword").value;
        const peranInput = formDaftar.querySelector('input[name="peran"]:checked');
        const peran = peranInput ? peranInput.value : "pembeli";

        try {
          const user = RK.daftar({ nama: nama, email: email, password: password, peran: peran });
          tampilPesan(pesanDaftar, "Akun dibuat. Mengalihkan...", "sukses");
          const tujuan = urlAman(nextParam, halamanPeran(user));
          location.href = tujuan;
        } catch (err) {
          tampilPesan(pesanDaftar, err.message, "gagal");
        }
      });
    }

    document.querySelectorAll("[data-demo]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const peran = btn.getAttribute("data-demo");
        const email = peran === "penjual" ? "penjual@rasakita.id" : "pembeli@rasakita.id";
        pilihTab("masuk");
        document.getElementById("loginEmail").value = email;
        document.getElementById("loginPassword").value = "123456";
      });
    });

    const sudahMasuk = RK.userAktif();
    if (sudahMasuk) {
      tampilPesan(pesanLogin, "Anda sudah masuk sebagai " + sudahMasuk.nama + ".", "sukses");
    }
  }

  if (!jagaHalaman()) return;

  pasangNav();
  pasangLogin();
})();
