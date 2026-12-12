// ==========================================================
// RasaKita - Sisi pembeli (keranjang, checkout, riwayat)
// ==========================================================

(function () {
  "use strict";

  const esc = RK.esc;

  // ------------------------- Checkout -------------------------
  const daftarKeranjang = document.getElementById("daftarKeranjang");

  if (daftarKeranjang) {
    const kosong = document.getElementById("keranjangKosong");
    const totalEl = document.getElementById("totalKeranjang");
    const form = document.getElementById("formCheckout");
    const pesan = document.getElementById("pesanCheckout");
    const namaPenerima = document.getElementById("namaPenerima");
    const alamat = document.getElementById("alamat");
    const catatan = document.getElementById("catatan");

    const user = RK.userAktif();
    if (namaPenerima && user) namaPenerima.value = user.nama;

    function tampilPesan(teks, jenis) {
      pesan.textContent = teks || "";
      pesan.className = "auth-pesan" + (teks ? " tampil" : "") + (jenis ? " " + jenis : "");
    }

    function barisHTML(item) {
      return (
        '<div class="keranjang-baris" data-id="' + esc(item.id) + '">' +
          '<img class="keranjang-foto" src="' + esc(item.gambar) + '" alt="' + esc(item.nama) + '">' +
          '<div class="keranjang-info">' +
            "<h3>" + esc(item.nama) + "</h3>" +
            "<span>" + RK.rupiah(item.harga) + " / porsi</span>" +
          "</div>" +
          '<div class="qty">' +
            '<button class="qty-btn" type="button" data-aksi="kurang" data-id="' + esc(item.id) + '" aria-label="Kurangi">−</button>' +
            "<span>" + item.qty + "</span>" +
            '<button class="qty-btn" type="button" data-aksi="tambah" data-id="' + esc(item.id) + '" aria-label="Tambah">+</button>' +
          "</div>" +
          '<strong class="keranjang-subtotal">' + RK.rupiah(item.harga * item.qty) + "</strong>" +
          '<button class="tombol-hapus" type="button" data-aksi="hapus" data-id="' + esc(item.id) + '">Hapus</button>' +
        "</div>"
      );
    }

    function render() {
      const isi = RK.getKeranjang();
      daftarKeranjang.innerHTML = isi.map(barisHTML).join("");
      totalEl.textContent = RK.rupiah(RK.totalKeranjang(isi));
      kosong.classList.toggle("sembunyi", isi.length > 0);

      const tombolBuat = form.querySelector('button[type="submit"]');
      if (tombolBuat) tombolBuat.disabled = isi.length === 0;
    }

    daftarKeranjang.addEventListener("click", function (e) {
      const tombol = e.target.closest("[data-aksi]");
      if (!tombol) return;
      const id = tombol.getAttribute("data-id");
      const aksi = tombol.getAttribute("data-aksi");

      if (aksi === "tambah") RK.ubahQty(id, 1);
      else if (aksi === "kurang") RK.ubahQty(id, -1);
      else if (aksi === "hapus") RK.hapusKeranjang(id);

      render();
      RK.pasangNav();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      try {
        const pesanan = RK.buatPesanan({
          namaPenerima: namaPenerima.value,
          alamat: alamat.value,
          catatan: catatan.value,
        });
        tampilPesan("Pesanan " + pesanan.id + " berhasil dibuat.", "sukses");
        if (typeof window.notifRasaKita === "function") {
          window.notifRasaKita("Pesanan " + pesanan.id + " terkirim ke penjual.", "sukses");
        }
        RK.pasangNav();
        render();
        setTimeout(function () {
          location.href = "pesanan.html";
        }, 900);
      } catch (err) {
        tampilPesan(err.message, "gagal");
      }
    });

    render();
  }

  // ------------------------- Riwayat pesanan -------------------------
  const daftarPesanan = document.getElementById("daftarPesanan");

  if (daftarPesanan) {
    const kosong = document.getElementById("pesananKosong");

    function kartuHTML(p) {
      const items = p.items
        .map(function (i) {
          return (
            "<li><span>" + i.qty + "× " + esc(i.nama) + "</span>" +
            "<span>" + RK.rupiah(i.harga * i.qty) + "</span></li>"
          );
        })
        .join("");

      return (
        '<article class="pesanan-kartu">' +
          '<div class="pesanan-kepala">' +
            "<strong>" + esc(p.id) + "</strong>" +
            '<span class="badge-status status-' + esc(p.status) + '">' + esc(RK.statusLabel(p.status)) + "</span>" +
          "</div>" +
          '<p class="pesanan-tanggal">' + esc(RK.tanggal(p.dibuat)) + "</p>" +
          '<ul class="pesanan-item">' + items + "</ul>" +
          '<div class="pesanan-kaki"><span>Total</span><strong>' + RK.rupiah(p.total) + "</strong></div>" +
          '<p class="pesanan-alamat">Kirim ke: ' + esc(p.alamat) +
            (p.catatan ? " &middot; Catatan: " + esc(p.catatan) : "") + "</p>" +
        "</article>"
      );
    }

    function render() {
      const daftar = RK.pesananSaya();
      daftarPesanan.innerHTML = daftar.map(kartuHTML).join("");
      kosong.classList.toggle("sembunyi", daftar.length > 0);
    }

    render();
  }
})();
