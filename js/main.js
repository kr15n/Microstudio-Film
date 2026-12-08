const portfolioItems = [{
        id: 1,
        title: "Resepsi Intim Taman Sore",
        category: "wedding",
        categoryLabel: "Wedding",
        meta: "Sony A7 IV + 35mm f/1.4 · Bandung",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 2,
        title: "Konferensi & Peluncuran Produk",
        category: "event",
        categoryLabel: "Event",
        meta: "Liputan Multi-Angle · Jakarta",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 3,
        title: "Booth Cetak Instan Frame Emas",
        category: "photobooth",
        categoryLabel: "Photobooth",
        meta: "Studio Strobe + Cetak 4R Instan · Tangerang",
        image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 4,
        title: "Highlight Film & Teaser Sinematik",
        category: "videografi",
        categoryLabel: "Videografi",
        meta: "4K 60fps + Gimbal Stabilizer · Bali",
        image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 5,
        title: "Sesi Pre-Wedding Golden Hour",
        category: "wedding",
        categoryLabel: "Wedding",
        meta: "Natural Light + 85mm f/1.8 · Yogyakarta",
        image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 6,
        title: "Perayaan Ulang Tahun & Gala Dinner",
        category: "event",
        categoryLabel: "Event",
        meta: "Dokumentasi Panggung & Tamu · Surabaya",
        image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1000&q=80"
    }
];

const WHATSAPP_NUMBER = "6281234567890"; // Ganti dengan nomor WA Microstudio Film

const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const paketSelect = document.getElementById("paketSelect");
const bookingForm = document.getElementById("bookingForm");
const formFeedback = document.getElementById("formFeedback");

// Lightbox elements
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxMeta = document.getElementById("lightboxMeta");
const lightboxClose = document.getElementById("lightboxClose");

function renderGallery(filter = "all") {
    const filtered = filter === "all" ?
        portfolioItems :
        portfolioItems.filter((item) => item.category === filter);

    galleryGrid.innerHTML = filtered
        .map(
            (item) => `
      <article class="gallery-item" data-id="${item.id}" tabindex="0" role="button" aria-label="Lihat detail ${item.title}">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="gallery-caption">
          <span>${item.categoryLabel}</span>
          <h4>${item.title}</h4>
        </div>
      </article>
    `
        )
        .join("");
}

function openLightbox(item) {
    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
    lightboxCategory.textContent = item.categoryLabel;
    lightboxTitle.textContent = item.title;
    lightboxMeta.textContent = item.meta;
    lightbox.classList.add("open");
}

function closeLightbox() {
    lightbox.classList.remove("open");
}

// Filter galeri
filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderGallery(btn.dataset.filter);
    });
});

// Buka lightbox saat item diklik atau tekan Enter
galleryGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".gallery-item");
    if (!card) return;
    const item = portfolioItems.find((p) => p.id === Number(card.dataset.id));
    if (item) openLightbox(item);
});

galleryGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".gallery-item");
        if (!card) return;
        e.preventDefault();
        const item = portfolioItems.find((p) => p.id === Number(card.dataset.id));
        if (item) openLightbox(item);
    }
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
});

// Menu mobile
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Sinkronisasi pilihan layanan & paket ke form booking
function setBookingOption(value) {
    const exists = Array.from(paketSelect.options).some((opt) => opt.value === value);
    if (exists) {
        paketSelect.value = value;
    }
}

document.querySelectorAll(".pilih-layanan").forEach((link) => {
    link.addEventListener("click", () => {
        setBookingOption(link.dataset.service);
    });
});

document.querySelectorAll(".btn-book").forEach((btn) => {
    btn.addEventListener("click", () => {
        setBookingOption(btn.dataset.package);
        document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
});

// Submit form & buka WhatsApp
bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const wa = document.getElementById("wa").value.trim();
    const tanggal = document.getElementById("tanggal").value;
    const paket = paketSelect.value;
    const lokasi = document.getElementById("lokasi").value.trim();

    if (!nama || !wa || !tanggal) {
        formFeedback.textContent = "Harap lengkapi nama, nomor WhatsApp, dan tanggal acara.";
        return;
    }

    formFeedback.textContent = "Mengarahkan ke WhatsApp dengan format pemesanan...";

    const pesan = [
        "Halo *Microstudio Film*, saya ingin menanyakan jadwal & booking:",
        `• Nama: ${nama}`,
        `• No. WA: ${wa}`,
        `• Tanggal Acara: ${tanggal}`,
        `• Layanan/Paket: ${paket}`,
        `• Lokasi/Catatan: ${lokasi || "-"}`
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank", "noopener,noreferrer");
});

// Tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();

// Render awal
renderGallery();