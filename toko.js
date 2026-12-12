// ==========================================================
// RasaKita - Dashboard penjual (profil, menu, pesanan)
// ==========================================================

(function () {
  "use strict";

  const panelProfil = document.getElementById("panelProfil");
  if (!panelProfil) return;

  const user = RK.userAktif();
  if (!user || user.peran !== "penjual") return;

  const esc = RK.esc;

  function pesan(el, teks, jenis) {
    if (!el) return;
    el.textContent = teks || "";
    el.className = "auth-pesan" + (teks ? " tampil" : "") + (jenis ? " " + jenis : "");
  }

  function notif(teks, jenis) {
    if (typeof window.notifRasaKita === "function") window.notifRasaKita(teks, jenis);
  }

  // ------------------------- Tab dashboard -------------------------
  const tabs = document.querySelectorAll(".das-tab");
  const panel = {
    profil: document.getElementById("panelProfil"),
    menu: document.getElementById("panelMenu"),
    pesanan: document.getElementById("panelPesanan"),
  };

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const nama = tab.getAttribute("data-panel");
      tabs.forEach(function (t) {
        t.classList.toggle("aktif", t === tab);
      });
      Object.keys(panel).forEach(function (k) {
        if (panel[k]) panel[k].classList.toggle("sembunyi", k !== nama);
      });
    });
  });

  // ------------------------- Statistik -------------------------
  const statMenu = document.getElementById("statMenu");
  const statPesananBaru = document.getElementById("statPesananBaru");
  const statPendapatan = document.getElementById("statPendapatan");

  function renderStat() {
    const pesanan = RK.getPesanan();
    const baru = pesanan.filter(function (p) { return p.status === "baru"; }).length;
    const pendapatan = pesanan
      .filter(function (p) { return p.status !== "dibatalkan"; })
      .reduce(function (n, p) { return n + p.total; }, 0);

    if (statMenu) statMenu.textContent = RK.getMenu().length;
    if (statPesananBaru) statPesananBaru.textContent = baru;
    if (statPendapatan) statPendapatan.textContent = RK.rupiah(pendapatan);
  }

  // ------------------------- Profil toko -------------------------
  const formProfil = document.getElementById("formProfil");
  const profilPesan = document.getElementById("profilPesan");

  function isiProfil() {
    const toko = RK.getToko();
    document.getElementById("profilNama").value = toko.nama;
    document.getElementById("profilWa").value = toko.wa;
    document.getElementById("profilJam").value = toko.jam;
    document.getElementById("profilAlamat").value = toko.alamat;
    document.getElementById("profilDeskripsi").value = toko.deskripsi;
  }

  formProfil.addEventListener("submit", function (e) {
    e.preventDefault();
    try {
      RK.simpanToko({
        nama: document.getElementById("profilNama").value,
        wa: document.getElementById("profilWa").value,
        jam: document.getElementById("profilJam").value,
        alamat: document.getElementById("profilAlamat").value,
        deskripsi: document.getElementById("profilDeskripsi").value,
      });
      RK.pasangInfoToko();
      pesan(profilPesan, "Profil toko tersimpan.", "sukses");
      notif("Profil toko diperbarui.", "sukses");
    } catch (err) {
      pesan(profilPesan, err.message, "gagal");
    }
  });

  // ------------------------- Kelola menu -------------------------
  const formMenu = document.getElementById("formMenu");
  const daftarMenuAdmin = document.getElementById("daftarMenuAdmin");
  const menuPesan = document.getElementById("menuPesan");
  const pratinjau = document.getElementById("pratinjauGambar");
  const inputGambar = document.getElementById("menuGambar");
  const tombolSimpanMenu = document.getElementById("tombolSimpanMenu");
  const batalEdit = document.getElementById("batalEdit");
  const inputId = document.getElementById("menuId");
  const inputNama = document.getElementById("menuNama");
  const inputHarga = document.getElementById("menuHarga");
  const inputDeskripsi = document.getElementById("menuDeskripsi");

  let gambarSaatIni = "";

  function itemHTML(item) {
    return (
      '<div class="menu-admin-item">' +
        '<img class="menu-admin-foto" src="' + esc(item.gambar) + '" alt="' + esc(item.nama) + '">' +
        '<div class="menu-admin-info">' +
          "<h3>" + esc(item.nama) + "</h3>" +
          '<span class="harga">' + RK.rupiah(item.harga) + "</span>" +
          "<p>" + esc(item.deskripsi) + "</p>" +
        "</div>" +
        '<div class="aksi-baris">' +
          '<button class="tombol-kecil" type="button" data-edit="' + esc(item.id) + '">Edit</button>' +
          '<button class="tombol-kecil bahaya" type="button" data-hapus="' + esc(item.id) + '">Hapus</button>' +
        "</div>" +
      "</div>"
    );
  }

  function renderMenuAdmin() {
    daftarMenuAdmin.innerHTML = RK.getMenu().map(itemHTML).join("");
    renderStat();
  }

  function resetForm() {
    formMenu.reset();
    inputId.value = "";
    gambarSaatIni = "";
    pratinjau.removeAttribute("src");
    tombolSimpanMenu.textContent = "Tambah Menu";
    batalEdit.classList.add("sembunyi");
    pesan(menuPesan, "");
  }

  function mulaiEdit(id) {
    const item = RK.getMenuItem(id);
    if (!item) return;

    inputId.value = item.id;
    inputNama.value = item.nama;
    inputHarga.value = item.harga;
    inputDeskripsi.value = item.deskripsi;
    gambarSaatIni = item.gambar;
    pratinjau.src = item.gambar;
    tombolSimpanMenu.textContent = "Simpan Perubahan";
    batalEdit.classList.remove("sembunyi");
    pesan(menuPesan, "");

    formMenu.scrollIntoView({ behavior: "smooth", block: "center" });
    inputNama.focus();
  }

  daftarMenuAdmin.addEventListener("click", function (e) {
    const tombolEdit = e.target.closest("[data-edit]");
    const tombolHapus = e.target.closest("[data-hapus]");

    if (tombolEdit) {
      mulaiEdit(tombolEdit.getAttribute("data-edit"));
      return;
    }

    if (tombolHapus) {
      const id = tombolHapus.getAttribute("data-hapus");
      const item = RK.getMenuItem(id);
      if (!item) return;
      if (!confirm("Hapus menu " + item.nama + "?")) return;
      RK.hapusMenu(id);
      if (inputId.value === id) resetForm();
      renderMenuAdmin();
      notif("Menu " + item.nama + " dihapus.", "sukses");
    }
  });

  inputGambar.addEventListener("change", function () {
    const file = inputGambar.files && inputGambar.files[0];
    if (!file) return;
    bacaGambar(file).then(function (dataUrl) {
      pratinjau.src = dataUrl;
    }).catch(function () {
      pesan(menuPesan, "Gambar tidak bisa dibaca.", "gagal");
    });
  });

  function bacaGambar(file) {
    return new Promise(function (selesai, gagal) {
      if (!/^image\//.test(file.type)) {
        gagal(new Error("File harus berupa gambar."));
        return;
      }

      const reader = new FileReader();
      reader.onerror = function () {
        gagal(new Error("Gambar gagal dibaca."));
      };
      reader.onload = function () {
        const img = new Image();
        img.onerror = function () {
          gagal(new Error("Gambar tidak valid."));
        };
        img.onload = function () {
          const maks = 640;
          const skala = Math.min(1, maks / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * skala));
          canvas.height = Math.max(1, Math.round(img.height * skala));
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#f6faf2";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          selesai(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  formMenu.addEventListener("submit", function (e) {
    e.preventDefault();

    const file = inputGambar.files && inputGambar.files[0];
    const id = inputId.value || null;

    const lanjut = file ? bacaGambar(file) : Promise.resolve(gambarSaatIni);

    lanjut.then(function (gambar) {
      try {
        if (!gambar) throw new Error("Pilih gambar menu dulu.");
        RK.simpanMenu({
          id: id,
          nama: inputNama.value,
          harga: inputHarga.value,
          deskripsi: inputDeskripsi.value,
          gambar: gambar,
        });
        renderMenuAdmin();
        resetForm();
        pesan(menuPesan, id ? "Menu diperbarui." : "Menu baru ditambahkan.", "sukses");
        notif(id ? "Menu diperbarui." : "Menu baru ditambahkan.", "sukses");
      } catch (err) {
        pesan(menuPesan, err.message, "gagal");
      }
    }).catch(function (err) {
      pesan(menuPesan, err.message || "Gambar gagal diproses.", "gagal");
    });
  });

  batalEdit.addEventListener("click", resetForm);

  // ------------------------- Pesanan masuk -------------------------
  const daftarPesananAdmin = document.getElementById("daftarPesananAdmin");
  const pesananAdminKosong = document.getElementById("pesananAdminKosong");

  const PILIHAN_STATUS = ["baru", "diproses", "selesai", "dibatalkan"];

  function pesananHTML(p) {
    const pembeli = RK.getUsers().find(function (u) { return u.id === p.userId; });
    const namaPembeli = pembeli ? pembeli.nama : "Pembeli";
    const items = p.items
      .map(function (i) { return i.qty + "× " + esc(i.nama); })
      .join(", ");

    const opsi = PILIHAN_STATUS.map(function (status) {
      return '<option value="' + status + '"' + (p.status === status ? " selected" : "") + ">" +
        esc(RK.statusLabel(status)) + "</option>";
    }).join("");

    return (
      '<div class="pesanan-admin-item">' +
        "<div>" +
          "<h3>" + esc(p.id) +
            ' <span class="badge-status status-' + esc(p.status) + '">' + esc(RK.statusLabel(p.status)) + "</span>" +
          "</h3>" +
          "<p>" + esc(RK.tanggal(p.dibuat)) + " &middot; " + esc(namaPembeli) + " &middot; " + esc(p.namaPenerima) + "</p>" +
          "<p>" + items + "</p>" +
          "<p>Alamat: " + esc(p.alamat) + (p.catatan ? " &middot; Catatan: " + esc(p.catatan) : "") + "</p>" +
          "<p><strong>Total: " + RK.rupiah(p.total) + "</strong></p>" +
        "</div>" +
        "<div>" +
          '<select class="form-pilih" data-status="' + esc(p.id) + '" aria-label="Ubah status pesanan">' + opsi + "</select>" +
        "</div>" +
      "</div>"
    );
  }

  function renderPesananAdmin() {
    const daftar = RK.getPesanan();
    daftarPesananAdmin.innerHTML = daftar.map(pesananHTML).join("");
    if (pesananAdminKosong) pesananAdminKosong.classList.toggle("sembunyi", daftar.length > 0);
    renderStat();
  }

  daftarPesananAdmin.addEventListener("change", function (e) {
    const pilih = e.target.closest("[data-status]");
    if (!pilih) return;
    try {
      RK.ubahStatus(pilih.getAttribute("data-status"), pilih.value);
      renderPesananAdmin();
      notif("Status pesanan diperbarui.", "sukses");
    } catch (err) {
      notif(err.message, "gagal");
    }
  });

  // ------------------------- Init -------------------------
  isiProfil();
  renderMenuAdmin();
  renderPesananAdmin();
  renderStat();
})();
