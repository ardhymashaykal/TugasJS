// ============================================================
//  Bengkel Jaya Motor — script.js
//  Fitur: Keranjang (+/-), Popup Struk, Checkout, Form Kontak
// ============================================================

// ── State ────────────────────────────────────────────────────
let total = 0;

let items = {
    busi:   { qty: 0, nama: "Busi NGK",     harga: 25000  },
    oli:    { qty: 0, nama: "Oli Mesin",     harga: 45000  },
    ban:    { qty: 0, nama: "Ban Luar",      harga: 150000 },
    rantai: { qty: 0, nama: "Rantai Motor",  harga: 120000 },
    aki:    { qty: 0, nama: "Aki Motor",     harga: 200000 },
};

// ── Utility ───────────────────────────────────────────────────
function formatRupiah(angka) {
    return angka.toLocaleString("id-ID");
}

// ── Tambah & Kurang Item ──────────────────────────────────────
function tambahItem(id, harga) {
    items[id].qty++;
    total += harga;
    document.getElementById(id).innerText = items[id].qty;
    updateTotal();
    animasiTotal();
}

function kurangItem(id, harga) {
    if (items[id].qty > 0) {
        items[id].qty--;
        total -= harga;
        document.getElementById(id).innerText = items[id].qty;
        updateTotal();
        animasiTotal();
    }
}

function updateTotal() {
    document.getElementById("total").innerText = formatRupiah(total);
}

// Animasi kilat pada angka total saat berubah
function animasiTotal() {
    const el = document.getElementById("total");
    el.style.color = "#ff3c00";
    el.style.transition = "color 0.4s";
    setTimeout(() => { el.style.color = ""; }, 400);
}

// ── Popup Struk ───────────────────────────────────────────────
function tampilkanStruk() {
    if (total === 0) {
        alert("Belum ada produk yang dipilih!");
        return;
    }

    let struk = "";
    for (let key in items) {
        if (items[key].qty > 0) {
            const subtotal = items[key].qty * items[key].harga;
            struk += `
                <div style="display:flex;justify-content:space-between;
                    padding:6px 0;border-bottom:1px solid #333;font-size:0.9rem;">
                    <span>${items[key].nama} x${items[key].qty}</span>
                    <span style="color:#ff3c00;font-weight:bold;">Rp ${formatRupiah(subtotal)}</span>
                </div>`;
        }
    }

    document.getElementById("isiStruk").innerHTML = struk;
    document.getElementById("totalStruk").innerText = formatRupiah(total);
    document.getElementById("popupStruk").style.display = "flex";
}

function tutupPopup() {
    document.getElementById("popupStruk").style.display = "none";
}

// ── Proses Checkout ───────────────────────────────────────────
function prosesCheckout() {
    alert("Checkout berhasil! Pesanan kamu sedang diproses 🔥");

    total = 0;
    for (let key in items) {
        items[key].qty = 0;
        document.getElementById(key).innerText = 0;
    }

    updateTotal();
    tutupPopup();
}

// ── Init saat DOM siap ────────────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {

    // Tutup popup kalau klik area luar
    document.getElementById("popupStruk").addEventListener("click", function (e) {
        if (e.target === this) tutupPopup();
    });

    // ── Form Kontak ───────────────────────────────────────────
    const form = document.getElementById("form-kontak");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const telepon = document.getElementById("telepon").value.trim();

            if (!/^08\d{8,12}$/.test(telepon)) {
                alert("Nomor WhatsApp tidak valid! Harus diawali 08 dan minimal 10 digit.");
                document.getElementById("telepon").focus();
                return;
            }

            const tombol = form.querySelector("button[type='submit']");
            tombol.textContent = "Mengirim...";
            tombol.disabled = true;

            setTimeout(() => {
                document.getElementById("pesan-sukses").style.display = "block";
                form.reset();
                tombol.innerHTML = "📩 Kirim Pesan";
                tombol.disabled = false;

                setTimeout(() => {
                    document.getElementById("pesan-sukses").style.display = "none";
                }, 5000);
            }, 1200);
        });

        // Highlight border input saat focus
        form.querySelectorAll("input, textarea").forEach(el => {
            el.addEventListener("focus", () => { el.style.borderColor = "#ff3c00"; });
            el.addEventListener("blur",  () => { el.style.borderColor = "#333"; });
        });
    }

    // ── Navbar Active Link saat Scroll ────────────────────────
    const sections = document.querySelectorAll("section[id]");
    const links    = document.querySelectorAll("nav a");

    function updateActiveLink() {
        let current = "";
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 80) {
                current = sec.getAttribute("id");
            }
        });
        links.forEach(link => {
            const aktif = link.getAttribute("href") === "#" + current;
            link.style.color      = aktif ? "#ff3c00" : "";
            link.style.fontWeight = aktif ? "700"     : "";
        });
    }

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();
});
