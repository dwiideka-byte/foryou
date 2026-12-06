// Teks surat romantis yang sudah disesuaikan
const messageContent = `Terima kasih sudah hadir di hidupku dan menjadi bagian dari cerita indah yang sedang aku jalani. Aku bersyukur bisa mengenal dan memiliki seseorang sepertimu.

Meskipun jarak membuat kita tidak bisa selalu bersama, kamu tetap menjadi seseorang yang istimewa di hatiku. Terima kasih sudah bertahan, memahami, dan tetap mengusahakan hubungan ini.

Semoga jarak ini hanya sementara, sampai nanti kita bisa menikmati kebersamaan tanpa harus dipisahkan oleh kilometer. Aku berharap kita tetap saling memilih, sampai semua rindu berubah menjadi pertemuan. ❤️`;

const envelopeWrapper = document.getElementById('envelopeWrapper');
const envelope = document.getElementById('envelope');
const envelopeStage = document.getElementById('envelope-stage');
const letterStage = document.getElementById('letter-stage');
const typewriterEl = document.getElementById('typewriter-text');
const gallerySection = document.getElementById('gallerySection');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon = document.getElementById('musicIcon');
const replayBtn = document.getElementById('replayBtn');

let isOpened = false;
let isPlaying = false;
let typingTimer = null;

// Efek ketik perlahan
function startTypewriter(text, speed = 32) {
  typewriterEl.textContent = '';
  let i = 0;
  clearInterval(typingTimer);

  typingTimer = setInterval(() => {
    if (i < text.length) {
      typewriterEl.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(typingTimer);
      gallerySection.classList.add('visible');
    }
  }, speed);
}

// Buka amplop & mulai musik
envelopeWrapper.addEventListener('click', () => {
  if (isOpened) return;
  isOpened = true;

  envelope.classList.add('open');

  // Putar musik saat interaksi klik pertama
  bgMusic.play().then(() => {
    isPlaying = true;
    musicToggle.classList.remove('hidden');
    musicIcon.textContent = '🎵';
  }).catch(() => {
    musicToggle.classList.remove('hidden');
    musicIcon.textContent = '🔇';
  });

  // Transisi dari amplop ke surat penuh
  setTimeout(() => {
    envelopeStage.classList.add('hidden');
    letterStage.classList.remove('hidden');
    startTypewriter(messageContent);
  }, 1150);
});

// Kontrol Play/Pause Musik
musicToggle.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicIcon.textContent = '🔇';
  } else {
    bgMusic.play();
    musicIcon.textContent = '🎵';
  }
  isPlaying = !isPlaying;
});

// Tutup amplop kembali
replayBtn.addEventListener('click', () => {
  clearInterval(typingTimer);
  isOpened = false;
  envelope.classList.remove('open');
  gallerySection.classList.remove('visible');
  letterStage.classList.add('hidden');
  envelopeStage.classList.remove('hidden');
});

// Buat partikel melayang lembut
function createParticles() {
  const container = document.getElementById('particles-container');
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('span');
    p.classList.add('particle');
    const size = Math.random() * 10 + 6;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${Math.random() * 8 + 7}s`;
    p.style.animationDelay = `${Math.random() * 5}s`;
    container.appendChild(p);
  }
}

createParticles();
