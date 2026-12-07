// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// 2. Sticky Navbar Shadow & Active Link on Scroll
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }

  let current = '';
  sections.forEach((sec) => {
    const top = sec.offsetTop - 130;
    if (window.scrollY >= top) {
      current = sec.getAttribute('id');
    }
  });

  navItems.forEach((a) => {
    a.classList.remove('active');
    if (a.getAttribute('href') === `#${current}`) {
      a.classList.add('active');
    }
  });
});

// 3. Animate Skill Bars on Scroll
const skillFills = document.querySelectorAll('.progress-fill');
const skillsSection = document.getElementById('skills');

function animateSkills() {
  if (!skillsSection) return;
  const rect = skillsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 80) {
    skillFills.forEach((bar) => {
      bar.style.width = bar.getAttribute('data-width');
    });
  }
}

window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills);

// 4. Project Detail Modal
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const closeModal = document.getElementById('closeModal');

function openProjectModal(title, desc) {
  if (!modal) return;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modal.classList.add('show');
}

if (closeModal && modal) {
  closeModal.addEventListener('click', () => modal.classList.remove('show'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('show');
  });
}

// 5. Memories Horizontal Slider Controls
const memoriesSlider = document.getElementById('memoriesSlider');
const slideLeftBtn = document.getElementById('slideLeftBtn');
const slideRightBtn = document.getElementById('slideRightBtn');

if (memoriesSlider && slideLeftBtn && slideRightBtn) {
  slideLeftBtn.addEventListener('click', () => {
    memoriesSlider.scrollBy({ left: -320, behavior: 'smooth' });
  });

  slideRightBtn.addEventListener('click', () => {
    memoriesSlider.scrollBy({ left: 320, behavior: 'smooth' });
  });
}

// 6. Memories Lightbox Preview
const galleryLightbox = document.getElementById('galleryLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightbox = document.getElementById('closeLightbox');

function openLightbox(imgSrc) {
  if (!galleryLightbox || !lightboxImg) return;
  lightboxImg.src = imgSrc;
  galleryLightbox.classList.add('show');
}

if (closeLightbox && galleryLightbox) {
  closeLightbox.addEventListener('click', () => galleryLightbox.classList.remove('show'));
  galleryLightbox.addEventListener('click', (e) => {
    if (e.target === galleryLightbox) galleryLightbox.classList.remove('show');
  });
}

// 7. Interactive Aesthetic Quotes Rotator
const quotesData = [
  {
    text: '"BEBERAPA pertemuan diciptakan karena dua alasan: Yang pertama, untuk bertemu lalu abadi dengan rasa. Yang kedua, untuk bertemu lalu berpisah dengan luka."',
    author: '— Wahyu Firdiansah'
  },
  {
    text: '"Dia hanyalah sosok selewat yang mengajarkanmu, bahwa bentuk paling indah dari jatuh cinta bukanlah memiliki, melainkan dikagumi."',
    author: '— U 20.39'
  },
  {
    text: '"mekarlah dengan indah yah, meski nantinya layu dan berguguran, kamu tetaplah bunga"',
    author: '— 3726mdpl'
  },
  {
    text: '"Di perjalanan yang panjang ini jangan jadi milik siapapun dulu ya"',
    author: '— 3726mdpl'
  }
];

let quoteIndex = 0;
const quoteTextEl = document.getElementById('quoteText');
const quoteAuthorEl = document.getElementById('quoteAuthor');
const nextQuoteBtn = document.getElementById('nextQuoteBtn');

if (nextQuoteBtn && quoteTextEl && quoteAuthorEl) {
  nextQuoteBtn.addEventListener('click', () => {
    quoteTextEl.classList.add('fade');
    setTimeout(() => {
      quoteIndex = (quoteIndex + 1) % quotesData.length;
      quoteTextEl.textContent = quotesData[quoteIndex].text;
      quoteAuthorEl.textContent = quotesData[quoteIndex].author;
      quoteTextEl.classList.remove('fade');
    }, 250);
  });
}

// 8. Arc Wheel Album Carousel + Scroll/Swipe + Mini Player saat Scroll Halaman
const playlist = [
  {
    title: "Dunia yang Nanti",
    artist: "Raim Laode",
    src: "assets/dunia-yang-nanti.mp3",
    cover: "assets/raim.png"
  },
  {
    title: "Berapa Kali Kita Akan Saling Memaafkan",
    artist: "Favorite Track",
    src: "assets/saling-memaafkan.mp3",
    cover: "assets/pamungkas.png"
  },
  {
    title: "Terbuang Dalam Waktu",
    artist: "Barasuara",
    src: "assets/terbuang-dalam-waktu.mp3",
    cover: "assets/basuara.png"
  },
  {
    title: "Locked Away",
    artist: "R. City ft. Adam Levine",
    src: "assets/locked-away.mp3",
    cover: "assets/adam.png"
  },
  {
    title: "Kasih Putih",
    artist: "Glenn Fredly",
    src: "assets/kasih-putih.mp3",
    cover: "assets/glend.png"
  },
  {
    title: "Shape of My Heart",
    artist: "Sting",
    src: "assets/shape-of-my-heart.mp3",
    cover: "assets/backstreet.png"
  },
  {
    title: "About You",
    artist: "The 1975",
    src: "assets/about-you.mp3",
    cover: "assets/you.png"
  }
];

let currentTrack = 0;
let isPlaying = false;
let wheelLock = false;

const bgAudio = document.getElementById('bgAudio');
const arcWheelStage = document.getElementById('arcWheelStage');
const arcCenterCard = document.getElementById('arcCenterCard');
const arcMainPlayBtn = document.getElementById('arcMainPlayBtn');
const arcImgLeft = document.getElementById('arcImgLeft');
const arcImgCenter = document.getElementById('arcImgCenter');
const arcImgRight = document.getElementById('arcImgRight');
const arcTrackTitle = document.getElementById('arcTrackTitle');
const arcTrackArtist = document.getElementById('arcTrackArtist');

const miniPlayer = document.getElementById('miniScrollPlayer');
const miniCover = document.getElementById('miniCover');
const miniTitle = document.getElementById('miniTitle');
const miniPlayBtn = document.getElementById('miniPlayBtn');

function renderWheelUI() {
  const total = playlist.length;
  const leftIdx = (currentTrack - 1 + total) % total;
  const rightIdx = (currentTrack + 1) % total;

  if (arcImgLeft) arcImgLeft.src = playlist[leftIdx].cover;
  if (arcImgCenter) arcImgCenter.src = playlist[currentTrack].cover;
  if (arcImgRight) arcImgRight.src = playlist[rightIdx].cover;

  if (arcTrackTitle) arcTrackTitle.textContent = playlist[currentTrack].title;
  if (arcTrackArtist) {
    arcTrackArtist.textContent = `${playlist[currentTrack].artist} • ${currentTrack + 1} / ${total}`;
  }

  if (arcCenterCard) arcCenterCard.classList.toggle('is-playing', isPlaying);
  if (arcMainPlayBtn) {
    arcMainPlayBtn.innerHTML = isPlaying
      ? '<i class="fa-solid fa-pause"></i>'
      : '<i class="fa-solid fa-play"></i>';
  }

  if (miniPlayer && (isPlaying || (bgAudio && bgAudio.currentTime > 0))) {
    miniPlayer.classList.add('visible');
    if (miniCover) miniCover.src = playlist[currentTrack].cover;
    if (miniTitle) miniTitle.textContent = playlist[currentTrack].title;
    if (miniPlayBtn) {
      miniPlayBtn.innerHTML = isPlaying
        ? '<i class="fa-solid fa-pause"></i>'
        : '<i class="fa-solid fa-play"></i>';
    }
  }
}

function playCurrentWheelTrack() {
  if (!bgAudio) return;
  const targetSrc = playlist[currentTrack].src;
  if (!bgAudio.getAttribute('src') || bgAudio.getAttribute('src') !== targetSrc) {
    bgAudio.src = targetSrc;
    bgAudio.load();
  }
  const playPromise = bgAudio.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      isPlaying = true;
      renderWheelUI();
    }).catch((err) => {
      console.error('Gagal memutar audio:', err);
      isPlaying = false;
      renderWheelUI();
    });
  }
}

function toggleCurrentAlbum() {
  if (!bgAudio) return;
  if (isPlaying) {
    bgAudio.pause();
    isPlaying = false;
    renderWheelUI();
  } else {
    playCurrentWheelTrack();
  }
}

function rotateWheel(step) {
  currentTrack = (currentTrack + step + playlist.length) % playlist.length;
  if (bgAudio) {
    bgAudio.src = playlist[currentTrack].src;
    bgAudio.load();
  }
  if (isPlaying) {
    playCurrentWheelTrack();
  } else {
    renderWheelUI();
  }
}

function nextAlbumTrack() {
  rotateWheel(1);
  playCurrentWheelTrack();
}

function prevAlbumTrack() {
  rotateWheel(-1);
  playCurrentWheelTrack();
}

if (arcWheelStage) {
  arcWheelStage.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (wheelLock) return;
    wheelLock = true;
    const direction = (e.deltaY + e.deltaX) > 0 ? 1 : -1;
    rotateWheel(direction);
    setTimeout(() => {
      wheelLock = false;
    }, 280);
  }, { passive: false });

  let touchStartX = 0;
  arcWheelStage.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  arcWheelStage.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 35) {
      rotateWheel(diff > 0 ? 1 : -1);
    }
  }, { passive: true });
}

if (bgAudio && arcMainPlayBtn) {
  bgAudio.src = playlist[currentTrack].src;
  bgAudio.load();
  renderWheelUI();

  arcMainPlayBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleCurrentAlbum();
  });

  bgAudio.addEventListener('ended', nextAlbumTrack);
}
// 9. Special Track: "About You" Player
const aboutYouAudio = document.getElementById('aboutYouAudio');
const playAboutYouBtn = document.getElementById('playAboutYouBtn');
const aboutYouVinyl = document.getElementById('aboutYouVinyl');
const aboutYouStatus = document.getElementById('aboutYouStatus');

if (aboutYouAudio && playAboutYouBtn) {
  playAboutYouBtn.addEventListener('click', () => {
    if (aboutYouAudio.paused) {
      // Hentikan audio Arc Wheel utama jika sedang berputar agar tidak bertumpuk
      if (typeof bgAudio !== 'undefined' && bgAudio && !bgAudio.paused) {
        bgAudio.pause();
        if (typeof isPlaying !== 'undefined') isPlaying = false;
        if (typeof renderWheelUI === 'function') renderWheelUI();
      }

      aboutYouAudio.play().then(() => {
        playAboutYouBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Jeda "About You"';
        if (aboutYouVinyl) aboutYouVinyl.classList.add('spinning');
        if (aboutYouStatus) aboutYouStatus.textContent = 'Sedang memutar • The 1975 - About You';
      }).catch(() => {
        if (aboutYouStatus) aboutYouStatus.textContent = 'File assets/about-you.mp3 belum ditemukan';
      });
    } else {
      aboutYouAudio.pause();
      playAboutYouBtn.innerHTML = '<i class="fa-solid fa-play"></i> Putar "About You"';
      if (aboutYouVinyl) aboutYouVinyl.classList.remove('spinning');
      if (aboutYouStatus) aboutYouStatus.textContent = 'Dijeda';
    }
  });

  aboutYouAudio.addEventListener('ended', () => {
    playAboutYouBtn.innerHTML = '<i class="fa-solid fa-play"></i> Putar "About You"';
    if (aboutYouVinyl) aboutYouVinyl.classList.remove('spinning');
    if (aboutYouStatus) aboutYouStatus.textContent = 'Selesai diputar';
  });
  // 10. Bootstrap 5 Placeholder (Skeleton Loading) untuk Gambar & Cover Album
document.addEventListener('DOMContentLoaded', () => {
  const targetImages = document.querySelectorAll(
    '.arc-card img, .vinyl-disc img, .gallery-grid img, .gallery-item img, .project-card img'
  );

  targetImages.forEach((img) => {
    const parent = img.parentElement;
    if (!parent || parent.classList.contains('img-skeleton-wrap')) return;

    parent.classList.add('img-skeleton-wrap');

    // Buat lapisan Bootstrap Placeholder Glow
    const skeleton = document.createElement('div');
    skeleton.className = 'img-skeleton-overlay placeholder-glow';
    skeleton.innerHTML = '<span class="placeholder col-12 h-100"></span>';
    parent.appendChild(skeleton);

    const markLoaded = () => {
      parent.classList.add('loaded');
    };

    if (img.complete && img.naturalHeight !== 0) {
      // Beri jeda singkat agar efek berkilau tetap terlihat mulus
      setTimeout(markLoaded, 350);
    } else {
      img.addEventListener('load', markLoaded, { once: true });
      img.addEventListener('error', markLoaded, { once: true });
    }
  });
});
// 11. Bootstrap 5 Toast Notifikasi saat Lagu Diputar
document.addEventListener('DOMContentLoaded', () => {
  const toastEl = document.getElementById('musicToast');
  const toastText = document.getElementById('musicToastText');
  if (!toastEl || typeof bootstrap === 'undefined') return;

  const musicToast = new bootstrap.Toast(toastEl);

  const showMusicToast = (title) => {
    if (toastText) toastText.textContent = title;
    musicToast.show();
  };

  // Muncul saat tombol play "About You" diklik
  const aboutYouBtn = document.getElementById('playAboutYouBtn');
  const aboutYouAudio = document.getElementById('aboutYouAudio');
  if (aboutYouBtn && aboutYouAudio) {
    aboutYouBtn.addEventListener('click', () => {
      setTimeout(() => {
        if (!aboutYouAudio.paused) {
          showMusicToast('About You — The 1975');
        }
      }, 100);
    });
  }

  // Muncul saat tombol play utama Arc Wheel atau Mini Player diklik
  const mainPlayBtns = document.querySelectorAll('#arcPlayBtn, #miniPlayBtn, #arcNextBtn, #arcPrevBtn');
  mainPlayBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setTimeout(() => {
        const currentTitle = document.getElementById('arcTrackTitle')?.textContent;
        const currentArtist = document.getElementById('arcTrackArtist')?.textContent?.split('•')[0]?.trim();
        if (currentTitle) {
          showMusicToast(`${currentTitle}${currentArtist ? ' — ' + currentArtist : ''}`);
        }
      }, 150);
    });
  });
});
}