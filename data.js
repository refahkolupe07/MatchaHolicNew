// ==========================================================
// RasaKita - Lapisan data (localStorage)
// Semua halaman memakai API di bawah ini.
// ==========================================================

const RK = (function () {
  "use strict";

  const KUNCI = {
    users: "rasakita_users",
    toko: "rasakita_toko",
    menu: "rasakita_menu",
    pesanan: "rasakita_pesanan",
    sesi: "rasakita_sesi",
    keranjang: "rasakita_keranjang_",
  };

  const MENU_AWAL = [
    { id: "m01", nama: "Donat Matcha", harga: 15000, gambar: "assets/menu/donat-matcha.jpg", terlaris: true, deskripsi: "Glaze matcha lembut dengan taburan bubuk matcha premium. Empuk di dalam, manis pas di lidah." },
    { id: "m02", nama: "Dumpling Cokelat Matcha", harga: 18000, gambar: "assets/menu/dumpling-cokelat-matcha.jpg", terlaris: true, deskripsi: "Kulit matcha renyah dengan isian cokelat leleh yang meleber di setiap gigitan." },
    { id: "m03", nama: "Pastri Panko Matcha", harga: 16000, gambar: "assets/menu/pastri-panko-matcha.jpg", terlaris: true, deskripsi: "Luar garing keemasan dengan krim matcha lumer di dalam. Hangat dan bikin nagih." },
    { id: "m04", nama: "cheese cake", harga: 19000, gambar: "assets/menu/matcha-cheesecake.jpg", terlaris: true, deskripsi: "perpaduan keju dan matcha yang lembut bikin lumer di mulut" },
    { id: "m05", nama: "Popcorn Matcha", harga: 15000, gambar: "assets/menu/popcorn-matcha.jpg", terlaris: false, deskripsi: "Popcorn renyah dengan bumbu matcha gurih manis. Camilan ringan untuk teman nongkrong." },
    { id: "m06", nama: "Mochi Matcha", harga: 16000, gambar: "assets/menu/mochi-matcha.jpg", terlaris: false, deskripsi: "Mochi kenyal lembut dengan isian krim matcha. Manisnya pas, tidak bikin enek." },
    { id: "m07", nama: "Matcha Latte Hangat", harga: 22000, gambar: "assets/menu/matcha-latte-hangat.jpg", terlaris: false, deskripsi: "Matcha premium dengan susu hangat. Aroma teh hijau kuat dan tekstur lembut." },
    { id: "m08", nama: "Iced Matcha Latte", harga: 22000, gambar: "assets/menu/01-iced-matcha-latte.png", terlaris: true, deskripsi: "Matcha dingin dengan es dan susu segar. Segar untuk cuaca panas." },
    { id: "m09", nama: "Matcha Cloud", harga: 24000, gambar: "assets/menu/02-matcha-cloud.png", terlaris: true, deskripsi: "Matcha dengan lapisan krim susu lembut di atasnya. Ringan dan creamy." },
    { id: "m10", nama: "Strawberry Matcha", harga: 25000, gambar: "assets/menu/03-strawberry-matcha.png", terlaris: true, deskripsi: "Perpaduan stroberi segar dan matcha. Rasa buah dan teh hijau yang seimbang." },
    { id: "m11", nama: "Matcha Frappe", harga: 25000, gambar: "assets/menu/04-matcha-frappe.png", terlaris: true, deskripsi: "Matcha blender dengan es serut dan krim. Dingin, tebal, dan menyegarkan." },
    { id: "m12", nama: "Hot Matcha Latte", harga: 22000, gambar: "assets/menu/05-hot-matcha-latte.png", terlaris: false, deskripsi: "Latte matcha hangat dengan susu penuh. Cocok diminum sore hari." },
    { id: "m13", nama: "Matcha Chawan Tradisional", harga: 20000, gambar: "assets/menu/06-matcha-chawan-tradisional.png", terlaris: false, deskripsi: "Matcha diseduh cara tradisional di mangkuk chawan. Pahit lembut dan murni." },
    { id: "m14", nama: "Matcha Cappuccino", harga: 24000, gambar: "assets/menu/07-matcha-cappuccino.png", terlaris: false, deskripsi: "Matcha dengan busa susu tebal seperti cappuccino. Aroma wangi dan lembut." },
    { id: "m15", nama: "White Chocolate Matcha", harga: 25000, gambar: "assets/menu/08-white-chocolate-matcha.png", terlaris: false, deskripsi: "Matcha dipadu cokelat putih. Manis creamy dengan sentuhan teh hijau." },
    { id: "m16", nama: "Matcha Mochi", harga: 16000, gambar: "assets/menu/09-matcha-mochi.png", terlaris: false, deskripsi: "Mochi isi pasta matcha dengan taburan bubuk hijau. Kenyal dan wangi." },
    { id: "m17", nama: "Matcha Cookies", harga: 15000, gambar: "assets/menu/10-matcha-cookies.png", terlaris: false, deskripsi: "Kue kering matcha yang renyah. Rasa teh hijaunya terasa sampai habis." },
    { id: "m18", nama: "Matcha Waffle", harga: 20000, gambar: "assets/menu/11-matcha-waffle.png", terlaris: false, deskripsi: "Waffle matcha hangat dengan saus manis. Cocok untuk sarapan santai." },
    { id: "m19", nama: "Matcha Dorayaki", harga: 18000, gambar: "assets/menu/12-matcha-dorayaki.png", terlaris: false, deskripsi: "Pancake Jepang isi kacang merah dan krim matcha. Lembut dan manis." },
    { id: "m20", nama: "Matcha Espresso Fusion", harga: 25000, gambar: "assets/menu/21-matcha-espresso-fusion.png", terlaris: false, deskripsi: "Matcha dan espresso dalam satu gelas. Pahit kopi bertemu segar matcha." },
    { id: "m21", nama: "Matcha Yuzu Fizz", harga: 23000, gambar: "assets/menu/22-matcha-yuzu-fizz.png", terlaris: false, deskripsi: "Matcha dengan jeruk yuzu dan soda. Asam segar dengan soda bergelembung." },
    { id: "m22", nama: "Mango Matcha Latte", harga: 25000, gambar: "assets/menu/23-mango-matcha-latte.png", terlaris: false, deskripsi: "Mangga manis berpadu matcha dan susu. Rasa tropis yang ringan." },
    { id: "m23", nama: "Matcha Oat Boba", harga: 25000, gambar: "assets/menu/24-matcha-oat-boba.png", terlaris: false, deskripsi: "Matcha dengan susu oat dan boba kenyal. Pilihan yang lebih ringan." },
    { id: "m24", nama: "Hojicha Matcha Latte", harga: 24000, gambar: "assets/menu/25-hojicha-matcha-latte.png", terlaris: false, deskripsi: "Campuran matcha dan hojicha panggang. Aroma smoky yang hangat." },
    { id: "m25", nama: "Matcha Black Sesame Latte", harga: 25000, gambar: "assets/menu/26-matcha-black-sesame-latte.png", terlaris: false, deskripsi: "Matcha dengan wijen hitam yang gurih. Rasa khas dan tidak biasa." },
    { id: "m26", nama: "Matcha Ginger Honey Tea", harga: 22000, gambar: "assets/menu/27-matcha-ginger-honey-tea.png", terlaris: false, deskripsi: "Teh matcha dengan jahe dan madu. Hangat di tenggorokan." },
    { id: "m27", nama: "Matcha Coconut Warm Latte", harga: 24000, gambar: "assets/menu/28-matcha-coconut-warm-latte.png", terlaris: false, deskripsi: "Matcha hangat dengan santan lembut. Wangi kelapa yang menenangkan." },
    { id: "m28", nama: "Matcha Financier", harga: 17000, gambar: "assets/menu/30-matcha-financier.png", terlaris: false, deskripsi: "Kue almond matcha berbentuk kecil. Teksturnya padat dan moist." },
    { id: "m29", nama: "Matcha Churros", harga: 18000, gambar: "assets/menu/31-matcha-churros.png", terlaris: false, deskripsi: "Churros garing dengan taburan gula matcha. Renyah di luar, lembut di dalam." },
    { id: "m30", nama: "Matcha Madeleine", harga: 17000, gambar: "assets/menu/32-matcha-madeleine.png", terlaris: false, deskripsi: "Kue madeleine matcha bertekstur lembut. Manisnya halus dan wangi." },
  ];

  const USER_AWAL = [
    { id: "u-penjual", nama: "Miya", email: "penjual@rasakita.id", password: "123456", peran: "penjual" },
    { id: "u-pembeli", nama: "Budi", email: "pembeli@rasakita.id", password: "123456", peran: "pembeli" },
  ];

  const TOKO_AWAL = {
    nama: "RasaKita",
    deskripsi: "Camilan matcha hangat setiap hari. Dibuat dari matcha premium pilihan dengan resep rumahan yang lembut di lidah.",
    wa: "0812-3456-7890",
    jam: "Setiap hari, 09.00 - 21.00",
    alamat: "Jl. Matcha Raya No. 12, Bandung",
  };

  // ------------------------- util -------------------------
  function baca(kunci, cadangan) {
    try {
      const isi = localStorage.getItem(kunci);
      return isi ? JSON.parse(isi) : cadangan;
    } catch (err) {
      return cadangan;
    }
  }

  function tulis(kunci, nilai) {
    try {
      localStorage.setItem(kunci, JSON.stringify(nilai));
    } catch (err) {
      throw new Error("Penyimpanan browser penuh. Hapus beberapa gambar menu lalu coba lagi.");
    }
  }

  function idBaru(awalan) {
    return awalan + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function esc(teks) {
    return String(teks == null ? "" : teks)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function rupiah(angka) {
    return "Rp " + Number(angka || 0).toLocaleString("id-ID");
  }

  function tanggal(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "-";
    return d.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
  }

  // ------------------------- seed -------------------------
  function init() {
    if (!localStorage.getItem(KUNCI.users)) tulis(KUNCI.users, USER_AWAL);
    if (!localStorage.getItem(KUNCI.toko)) tulis(KUNCI.toko, TOKO_AWAL);
    if (!localStorage.getItem(KUNCI.menu)) tulis(KUNCI.menu, MENU_AWAL);
    if (!localStorage.getItem(KUNCI.pesanan)) {
      const contoh = {
        id: "RK-1001",
        userId: "u-pembeli",
        namaPenerima: "Budi",
        items: [
          { id: "m01", nama: "Donat Matcha", harga: 15000, qty: 2, gambar: "assets/menu/donat-matcha.jpg" },
          { id: "m08", nama: "Iced Matcha Latte", harga: 22000, qty: 1, gambar: "assets/menu/01-iced-matcha-latte.png" },
        ],
        total: 52000,
        alamat: "Jl. Kenanga No. 8, Bandung",
        catatan: "Tanpa es batu.",
        status: "baru",
        dibuat: new Date(Date.now() - 3600000).toISOString(),
      };
      tulis(KUNCI.pesanan, [contoh]);
    }
  }

  // ------------------------- toko -------------------------
  function getToko() {
    return Object.assign({}, TOKO_AWAL, baca(KUNCI.toko, TOKO_AWAL));
  }

  function simpanToko(data) {
    const toko = getToko();
    ["nama", "deskripsi", "wa", "jam", "alamat"].forEach(function (k) {
      if (data[k] != null) toko[k] = String(data[k]).trim();
    });
    if (!toko.nama) throw new Error("Nama toko wajib diisi.");
    tulis(KUNCI.toko, toko);
    return toko;
  }

  // ------------------------- menu -------------------------
  function getMenu() {
    return baca(KUNCI.menu, MENU_AWAL);
  }

  function getMenuItem(id) {
    return getMenu().find(function (item) {
      return item.id === id;
    }) || null;
  }

  function simpanMenu(item) {
    const nama = String(item.nama || "").trim();
    const harga = Number(item.harga);
    const deskripsi = String(item.deskripsi || "").trim();
    const gambar = String(item.gambar || "").trim();

    if (nama.length < 2) throw new Error("Nama menu minimal 2 karakter.");
    if (!Number.isFinite(harga) || harga < 1000) throw new Error("Harga minimal Rp 1.000.");
    if (!deskripsi) throw new Error("Deskripsi menu wajib diisi.");
    if (!gambar) throw new Error("Gambar menu wajib diisi.");

    const daftar = getMenu();

    if (item.id) {
      const posisi = daftar.findIndex(function (m) {
        return m.id === item.id;
      });
      if (posisi < 0) throw new Error("Menu tidak ditemukan.");
      daftar[posisi] = Object.assign({}, daftar[posisi], {
        nama: nama,
        harga: harga,
        deskripsi: deskripsi,
        gambar: gambar,
      });
    } else {
      daftar.push({
        id: idBaru("m"),
        nama: nama,
        harga: harga,
        deskripsi: deskripsi,
        gambar: gambar,
        terlaris: false,
      });
    }

    tulis(KUNCI.menu, daftar);
    return daftar;
  }

  function hapusMenu(id) {
    const daftar = getMenu().filter(function (m) {
      return m.id !== id;
    });
    tulis(KUNCI.menu, daftar);
    return daftar;
  }

  // ------------------------- users -------------------------
  function getUsers() {
    return baca(KUNCI.users, USER_AWAL);
  }

  function emailValid(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function daftar(data) {
    const nama = String(data.nama || "").trim();
    const email = String(data.email || "").trim().toLowerCase();
    const password = String(data.password || "");
    const peran = data.peran === "penjual" ? "penjual" : "pembeli";

    if (nama.length < 2) throw new Error("Nama minimal 2 karakter.");
    if (!emailValid(email)) throw new Error("Format email tidak valid.");
    if (password.length < 6) throw new Error("Password minimal 6 karakter.");

    const users = getUsers();
    if (users.some(function (u) { return u.email.toLowerCase() === email; })) {
      throw new Error("Email sudah terdaftar. Coba masuk.");
    }

    const user = { id: idBaru("u"), nama: nama, email: email, password: password, peran: peran };
    users.push(user);
    tulis(KUNCI.users, users);
    localStorage.setItem(KUNCI.sesi, user.id);
    gabungKeranjangTamu(user.id);
    return user;
  }

  function masuk(email, password) {
    const emailBersih = String(email || "").trim().toLowerCase();
    const user = getUsers().find(function (u) {
      return u.email.toLowerCase() === emailBersih && u.password === String(password || "");
    });
    if (!user) throw new Error("Email atau password salah.");
    localStorage.setItem(KUNCI.sesi, user.id);
    gabungKeranjangTamu(user.id);
    return user;
  }

  function keluar() {
    localStorage.removeItem(KUNCI.sesi);
  }

  function userAktif() {
    const id = localStorage.getItem(KUNCI.sesi);
    if (!id) return null;
    return getUsers().find(function (u) {
      return u.id === id;
    }) || null;
  }

  // ------------------------- keranjang -------------------------
  function kunciKeranjang(userId) {
    return KUNCI.keranjang + (userId || "tamu");
  }

  function getKeranjang() {
    const user = userAktif();
    return baca(kunciKeranjang(user && user.id), []);
  }

  function simpanKeranjang(isi) {
    const user = userAktif();
    tulis(kunciKeranjang(user && user.id), isi);
  }

  function tambahKeranjang(id) {
    const item = getMenuItem(id);
    if (!item) throw new Error("Menu tidak ditemukan.");
    const isi = getKeranjang();
    const ada = isi.find(function (i) { return i.id === id; });
    if (ada) {
      ada.qty += 1;
    } else {
      isi.push({ id: item.id, nama: item.nama, harga: item.harga, gambar: item.gambar, qty: 1 });
    }
    simpanKeranjang(isi);
    return isi;
  }

  function ubahQty(id, selisih) {
    const isi = getKeranjang();
    const item = isi.find(function (i) { return i.id === id; });
    if (!item) return isi;
    item.qty += selisih;
    const bersih = isi.filter(function (i) { return i.qty > 0; });
    simpanKeranjang(bersih);
    return bersih;
  }

  function hapusKeranjang(id) {
    const bersih = getKeranjang().filter(function (i) { return i.id !== id; });
    simpanKeranjang(bersih);
    return bersih;
  }

  function kosongkanKeranjang() {
    simpanKeranjang([]);
  }

  function jumlahKeranjang() {
    return getKeranjang().reduce(function (n, i) { return n + i.qty; }, 0);
  }

  function totalKeranjang(isi) {
    return (isi || getKeranjang()).reduce(function (n, i) { return n + i.harga * i.qty; }, 0);
  }

  function gabungKeranjangTamu(userId) {
    const tamu = baca(kunciKeranjang("tamu"), []);
    if (!tamu.length) return;
    const isi = baca(kunciKeranjang(userId), []);
    tamu.forEach(function (item) {
      const ada = isi.find(function (i) { return i.id === item.id; });
      if (ada) ada.qty += item.qty;
      else isi.push(item);
    });
    tulis(kunciKeranjang(userId), isi);
    localStorage.removeItem(kunciKeranjang("tamu"));
  }

  // ------------------------- pesanan -------------------------
  function getPesanan() {
    return baca(KUNCI.pesanan, []).slice().sort(function (a, b) {
      return new Date(b.dibuat) - new Date(a.dibuat);
    });
  }

  function pesananSaya() {
    const user = userAktif();
    if (!user) return [];
    return getPesanan().filter(function (p) { return p.userId === user.id; });
  }

  function buatPesanan(data) {
    const user = userAktif();
    if (!user) throw new Error("Silakan masuk dulu.");
    if (user.peran !== "pembeli") throw new Error("Hanya akun pembeli yang bisa memesan.");

    const isi = getKeranjang();
    if (!isi.length) throw new Error("Keranjang masih kosong.");

    const alamat = String(data.alamat || "").trim();
    if (alamat.length < 5) throw new Error("Alamat pengiriman minimal 5 karakter.");

    const semua = baca(KUNCI.pesanan, []);
    const nomor = "RK-" + String(1000 + semua.length + 1);

    const pesanan = {
      id: nomor,
      userId: user.id,
      namaPenerima: String(data.namaPenerima || user.nama).trim() || user.nama,
      items: isi.map(function (i) {
        return { id: i.id, nama: i.nama, harga: i.harga, qty: i.qty, gambar: i.gambar };
      }),
      total: totalKeranjang(isi),
      alamat: alamat,
      catatan: String(data.catatan || "").trim(),
      status: "baru",
      dibuat: new Date().toISOString(),
    };

    semua.push(pesanan);
    tulis(KUNCI.pesanan, semua);
    kosongkanKeranjang();
    return pesanan;
  }

  function ubahStatus(id, status) {
    const daftar = baca(KUNCI.pesanan, []);
    const pesanan = daftar.find(function (p) { return p.id === id; });
    if (!pesanan) throw new Error("Pesanan tidak ditemukan.");
    pesanan.status = status;
    tulis(KUNCI.pesanan, daftar);
    return pesanan;
  }

  function statusLabel(status) {
    const map = {
      baru: "Baru",
      diproses: "Diproses",
      selesai: "Selesai",
      dibatalkan: "Dibatalkan",
    };
    return map[status] || status;
  }

  // ------------------------- render publik -------------------------
  function kartuHTML(item) {
    return (
      '<article class="card" data-id="' + esc(item.id) + '">' +
        '<img src="' + esc(item.gambar) + '" alt="' + esc(item.nama) + '" class="foto">' +
        '<div class="isi">' +
          "<h3>" + esc(item.nama) + "</h3>" +
          "<p>" + esc(item.deskripsi) + "</p>" +
          '<div class="bawah">' +
            '<span class="harga">' + rupiah(item.harga) + "</span>" +
            '<button class="btn" type="button" data-nama="' + esc(item.nama) + '" data-id="' + esc(item.id) + '">Pesan</button>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderMenu(wadah) {
    if (!wadah) return;
    wadah.innerHTML = getMenu().map(kartuHTML).join("");
  }

  function renderTerlaris(wadah) {
    if (!wadah) return;
    const daftar = getMenu().filter(function (item) { return item.terlaris; }).slice(0, 8);
    wadah.innerHTML = daftar.map(kartuHTML).join("");
  }

  function pasangInfoToko() {
    const toko = getToko();
    document.querySelectorAll("[data-toko]").forEach(function (el) {
      const field = el.getAttribute("data-toko");
      if (toko[field] != null) el.textContent = toko[field];
    });
    document.querySelectorAll("[data-toko-wa]").forEach(function (el) {
      const nomor = String(toko.wa || "").replace(/\D/g, "");
      el.href = nomor ? "https://wa.me/" + nomor.replace(/^0/, "62") : "#";
    });
  }

  init();

  return {
    KUNCI: KUNCI,
    esc: esc,
    rupiah: rupiah,
    tanggal: tanggal,
    getToko: getToko,
    simpanToko: simpanToko,
    getMenu: getMenu,
    getMenuItem: getMenuItem,
    simpanMenu: simpanMenu,
    hapusMenu: hapusMenu,
    getUsers: getUsers,
    daftar: daftar,
    masuk: masuk,
    keluar: keluar,
    userAktif: userAktif,
    getKeranjang: getKeranjang,
    tambahKeranjang: tambahKeranjang,
    ubahQty: ubahQty,
    hapusKeranjang: hapusKeranjang,
    kosongkanKeranjang: kosongkanKeranjang,
    jumlahKeranjang: jumlahKeranjang,
    totalKeranjang: totalKeranjang,
    getPesanan: getPesanan,
    pesananSaya: pesananSaya,
    buatPesanan: buatPesanan,
    ubahStatus: ubahStatus,
    statusLabel: statusLabel,
    renderMenu: renderMenu,
    renderTerlaris: renderTerlaris,
    pasangInfoToko: pasangInfoToko,
  };
})();
