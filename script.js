/* =========================================
   1. VARIABEL GLOBAL
========================================= */
let isPlaying = false;
let audioObj = document.getElementById('bg-music');
let isAutoScrolling = false;
let autoScrollInterval;

/* =========================================
   2. BUKA UNDANGAN & MULAI ANIMASI (ZOOM IN)
========================================= */
function openInvitation() {
    const cover = document.getElementById('cover');
    const mainContent = document.getElementById('main-content');
    const bottomNav = document.getElementById('bottom-navbar');
    const musicIcon = document.getElementById('music-icon');
    const scrollBtn = document.getElementById('auto-scroll-btn');
    
    // Putar Musik Otomatis
    if (audioObj) {
        audioObj.play().then(() => {
            isPlaying = true;
            musicIcon.classList.add('action-active');
        }).catch(() => console.log("Autoplay dicegah browser"));
    }
    
    // Animasi Kebuka (Masuk ke dalam / Zoom in smooth)
    cover.style.transition = 'transform 1.5s cubic-bezier(0.77, 0, 0.175, 1), opacity 1.2s ease, filter 1.2s ease';
    cover.style.transform = 'scale(2.2) translateY(-10vh)'; 
    cover.style.opacity = '0';
    cover.style.filter = 'blur(15px)';
    
    setTimeout(() => {
        cover.style.display = 'none';
        mainContent.style.display = 'block';
        bottomNav.style.display = 'flex'; 
        scrollBtn.style.display = 'flex'; 
        
        startCountdown();
        window.scrollBy(0, 1); 
    }, 1200);
}

/* =========================================
   3. GULIR MULUS VIA MENU
========================================= */
function scrollToSection(sectionId, event) {
    if(event) event.preventDefault();
    if(isAutoScrolling) toggleAutoScroll(); 

    const targetSection = document.getElementById(sectionId);
    if(targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/* =========================================
   4. KONTROL TEMA, MUSIK, & AUTO SCROLL
========================================= */
function toggleTheme(event) {
    if(event) event.preventDefault();
    document.body.classList.toggle('dark-mode');
    const themeIcon = document.getElementById('theme-icon');
    
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.className = 'fa-solid fa-sun action-active'; 
    } else {
        themeIcon.className = 'far fa-moon'; 
    }
}

function toggleMusic(event) {
    if(event) event.preventDefault();
    const musicIcon = document.getElementById('music-icon');
    
    if (isPlaying) {
        audioObj.pause();
        musicIcon.className = 'fas fa-volume-mute'; 
        musicIcon.classList.remove('action-active');
    } else {
        audioObj.play();
        musicIcon.className = 'fas fa-music action-active'; 
    }
    isPlaying = !isPlaying;
}

function toggleAutoScroll(event) {
    if(event) event.preventDefault();
    const scrollIcon = document.getElementById('scroll-icon');

    if (isAutoScrolling) {
        clearInterval(autoScrollInterval);
        scrollIcon.className = 'fas fa-play';
        isAutoScrolling = false;
    } else {
        scrollIcon.className = 'fas fa-pause';
        isAutoScrolling = true;
        
        autoScrollInterval = setInterval(() => {
            window.scrollBy(0, 2); 
            
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 5) {
                clearInterval(autoScrollInterval);
                scrollIcon.className = 'fas fa-play';
                isAutoScrolling = false;
            }
        }, 15);
    }
}

window.addEventListener('wheel', () => { if(isAutoScrolling) toggleAutoScroll(); });
window.addEventListener('touchstart', () => { if(isAutoScrolling) toggleAutoScroll(); });

/* =========================================
   5. DETEKSI SCROLL UNTUK ANIMASI & MENU AKTIF
========================================= */
document.addEventListener('DOMContentLoaded', () => { // Menggabungkan event listener untuk kejelasan
    // ==========================================
    // 1. SENSOR ARAH SCROLL & PEMICU ANIMASI
    // ==========================================
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (window.scrollY > lastScrollY) {
            document.body.classList.add('scroll-down');
            document.body.classList.remove('scroll-up');
        } else if (window.scrollY < lastScrollY) {
            document.body.classList.add('scroll-up');
            document.body.classList.remove('scroll-down');
        }
        lastScrollY = window.scrollY;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, { 
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    });

    document.querySelectorAll('.morph-element, .morph-mempelai, .brush-name, .brush-date, .brush-right-to-left, .quran-verse-anim').forEach(el => {
        observer.observe(el);
    });

});

/* =========================================
   6. HITUNG MUNDUR & BUKU TAMU GOOGLE SHEETS
========================================= */
function startCountdown() {
    const countDownDate = new Date("Jun 02, 2026 09:00:00").getTime();
    setInterval(function() {
        const distance = countDownDate - new Date().getTime();
        if (distance < 0) return;
        
        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("hari").innerText = d < 10 ? '0' + d : d;
        document.getElementById("jam").innerText = h < 10 ? '0' + h : h;
        document.getElementById("menit").innerText = m < 10 ? '0' + m : m;
        document.getElementById("detik").innerText = s < 10 ? '0' + s : s;
    }, 1000);
}

/* =========================================
   TOAST NOTIFICATION & COPY REKENING
========================================= */
// Fungsi untuk membuat dan memunculkan toast estetik
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    // Membuat elemen div baru untuk toast
    const toast = document.createElement('div');
    toast.className = 'toast-kaca';
    
    // Memasukkan ikon centang dan teks pesan
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;

    // Menampilkan ke layar
    container.appendChild(toast);

    // Menghapus elemen dari HTML setelah animasi selesai (3 detik)
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// UPDATE: Fungsi Copy Rekening tanpa alert kaku
function copyRekening() {
    const norek = document.getElementById("norek").innerText;
    
    navigator.clipboard.writeText(norek).then(() => { 
        // Memanggil toast kaca alih-alih alert bawaan
        showToast("Nomor Rekening berhasil disalin!"); 
    }).catch(err => {
        // Jika terjadi error saat menyalin
        showToast("Gagal menyalin rekening.");
    });
}
/* =========================================
   6. BUKU TAMU GOOGLE SHEETS (LIVE / ONLINE)
========================================= */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('rsvp-form');
    const wishesBox = document.getElementById('wishes-box');
    
    // Ganti dengan URL Script Anda jika berubah
    const scriptURL = 'https://script.google.com/macros/s/AKfycbxAjM_HjFnjm6fCNvrzuVAtCIhsKokNeUhBDfGfRxFcKa9AnSatWlayxSstdhgM7hOG/exec';

    // 1. FUNGSI UNTUK MENGAMBIL PESAN DARI SPREADSHEET SAAT WEB DIBUKA
    function loadMessages() {
        wishesBox.innerHTML = '<p style="text-align:center; font-size:0.85rem; padding: 10px;">Memuat pesan dari tamu lain... <i class="fas fa-spinner fa-spin"></i></p>';
        
        fetch(scriptURL)
            .then(response => response.json())
            .then(data => {
                wishesBox.innerHTML = ''; // Bersihkan tulisan "Memuat..."
                
                if (data.length === 0) {
                    wishesBox.innerHTML = '<p style="text-align:center; font-size:0.85rem; padding: 10px;">Belum ada pesan. Jadilah yang pertama!</p>';
                    return;
                }

                // Tampilkan semua pesan yang ditarik dari Spreadsheet
                data.forEach(item => {
                    // Cek jika datanya kosong lewati saja
                    if(!item.nama && !item.pesan) return; 

                    const badgeClass = item.kehadiran === 'Hadir' ? 'badge-color' : 'badge-red';
                    const wishCard = document.createElement('div');
                    wishCard.className = 'wish-card';
                    wishCard.innerHTML = `
                        <h4>${item.nama} <span class="badge ${badgeClass}">${item.kehadiran}</span></h4>
                        <p class="wish-text">${item.pesan}</p>
                    `;
                    wishesBox.appendChild(wishCard);
                });
            })
            .catch(error => {
                console.error('Error loading messages:', error);
                wishesBox.innerHTML = '<p style="text-align:center; font-size:0.85rem; color:red;">Gagal memuat pesan riwayat.</p>';
            });
    }

    // Jalankan fungsi ambil pesan saat web pertama kali dibuka
    loadMessages();


    // 2. FUNGSI UNTUK MENGIRIM PESAN BARU
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault(); 
            const btnSubmit = form.querySelector('button');
            const originalText = btnSubmit.innerHTML;
            
            btnSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
            btnSubmit.disabled = true;

            const inputNama = form.nama.value;
            const inputKehadiran = form.kehadiran.value;
            const inputPesan = form.pesan.value;
            const badgeClass = inputKehadiran === 'Hadir' ? 'badge-color' : 'badge-red';

            // Elemen visual sementara agar terlihat instan oleh pengirim
            const newWish = document.createElement('div');
            newWish.classList.add('wish-card');
            newWish.innerHTML = `
                <h4>${inputNama} <span class="badge ${badgeClass}">${inputKehadiran}</span></h4>
                <p class="wish-text">${inputPesan}</p>
            `;

            const formData = new FormData(form);

            fetch(scriptURL, { method: 'POST', body: formData })
                .then(response => {
                    // Masukkan pesan baru ke urutan paling atas di layar pengirim
                    wishesBox.prepend(newWish); 
                    form.reset();
                    btnSubmit.innerHTML = originalText;
                    btnSubmit.disabled = false;
                    
                    showToast("Pesan Anda sudah terkirim! Terima kasih."); 
                })
                .catch(error => {
                    console.error('Error!', error.message);
                    showToast("Maaf, pesan gagal dikirim. Silakan coba lagi.");
                    btnSubmit.innerHTML = originalText;
                    btnSubmit.disabled = false;
                });
        });
    }
});

/* =========================================
   7. DETEKSI NAMA TAMU DARI URL
========================================= */
document.addEventListener('DOMContentLoaded', () => {
    // Mengambil URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    // Mencari nilai dari '?to='
    const namaTamu = urlParams.get('to');
    
    // Menemukan elemen HTML tempat nama tamu ditampilkan
    const elemenNamaTamu = document.getElementById('nama-tamu');

    if (namaTamu && elemenNamaTamu) {
        // Jika ada nama di URL, tampilkan namanya
        elemenNamaTamu.innerText = namaTamu;
    } else if (elemenNamaTamu) {
        // Jika link disebar tanpa nama, berikan nilai default
        elemenNamaTamu.innerText = "Tamu Undangan";
    }
})