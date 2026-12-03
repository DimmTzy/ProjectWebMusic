// =============================
// 🎧 SEARCH DAN NAVIGASI LAGU
// =============================
const musicList = [
  "Nina", "Tarot", "Everything U Are", "Rumah Ke Rumah", "Bintang 5", "Berubah",
  "Puting Beliung", "HoRRReg", "Kasih Aba Aba", "Mejikuhibiniu", "Garam dan Madu",
  "Monolog", "To The Bone", "Bergema Sampai Selamanya", "Penjaga Hati", "Bertaut",
  "Sorai", "Hapus Aku", "Laskar Pelangi", "Rahasia Hati", "Sumpah dan Cinta Matiku",
  "Bila Kau Tak Disampingku", "Dan...",
  "Hindia - Album", "Tenxi - Album", ".Feast - Album", "Jemsii - Album",
  "Pamungkas - Album", "Naykilla - Album", "Nadin Amizah - Album",
  "Sheila On 7 - Album", "Nidji - Album", "Nadhif Basalamah - Album",
  "Anything", "Sailor Song", "Terbuang Dalam Waktu", "About You"
];

const searchInput = document.getElementById('searchInput');
const resultsBox = document.getElementById('results');
const searchBtn = document.getElementById('searchBtn');

// Peta nama artis ke halaman albumnya
const albumMap = {
  hindia: "album.html",
  feast: "album1.html",
  tenxi: "album2.html",
  jemsii: "album3.html",
  pamungkas: "album4.html",
  naykilla: "album5.html",
  "nadin amizah": "album6.html",
  "sheila on 7": "album7.html",
  nidji: "album8.html",
  "nadhif basalamah": "album9.html"
};

// Fungsi utama navigasi search
function searchPage() {
  const input = searchInput.value.trim();
  const lower = input.toLowerCase();
  const encoded = encodeURIComponent(input);

  // Cek apakah input cocok dengan salah satu artis di albumMap
  for (const key in albumMap) {
    if (lower.includes(key)) {
      window.location.href = `${albumMap[key]}?album=${encoded}`;
      return;
    }
  }
  
  window.location.href = `player.html?song=${encoded}`;
}

if (searchInput) {
  searchInput.addEventListener('input', function () {
    const query = this.value.toLowerCase();
    resultsBox.innerHTML = "";

    if (query) {
      const filtered = musicList.filter(song =>
        song.toLowerCase().includes(query)
      );

      if (filtered.length > 0) {
        filtered.forEach(song => {
          const li = document.createElement('li');
          li.textContent = song;

          li.addEventListener('click', () => {
            const encodedSong = encodeURIComponent(song);
            const lowerSong = song.toLowerCase();

            for (const key in albumMap) {
              if (lowerSong.includes(key)) {
                window.location.href = `${albumMap[key]}?album=${encodedSong}`;
                return;
              }
            }

            window.location.href = `player.html?song=${encodedSong}`;
          });

          resultsBox.appendChild(li);
        });
        resultsBox.style.display = 'block';
      } else {
        resultsBox.innerHTML = "<li>Tidak ditemukan...</li>";
        resultsBox.style.display = 'block';
      }
    } else {
      resultsBox.style.display = 'none';
    }
  });
}

// Tombol 🔎 search diklik
if (searchBtn) {
  searchBtn.addEventListener('click', searchPage);
}

// Tekan Enter untuk mencari
if (searchInput) {
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      searchPage();
    }
  });
}

// Tutup hasil pencarian saat klik di luar
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-container')) {
    resultsBox.style.display = 'none';
  }
});

// =============================
// 🎵 PEMUTAR LAGU & KONTROL PLAYER
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById("audioPlayer");
  const playButtons = document.querySelectorAll(".play");
  const playAllBtn = document.querySelector(".play-btn");
  const playPauseBtn = document.getElementById("playPauseIcon");
  const playPauseImg = document.getElementById("playPauseImg");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const progressBar = document.getElementById("progressBar");
  const currentTimeEl = document.getElementById("currentTime");
  const durationEl = document.getElementById("duration");
  const songCover = document.getElementById("songCover");
  const songTitle = document.getElementById("songTitle");
  const playlistItems = document.querySelectorAll('#playlistUl li');

  let currentIndex = 0;

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" + s : s}`;
  }

  function playSongByIndex(index) {
    if (index < 0 || index >= playButtons.length) return;
    currentIndex = index;
    const btn = playButtons[index];
    const src = btn.getAttribute("data-src");
    const title = btn.closest("tr")?.children[1]?.textContent || "Unknown Title";
    const artist = btn.closest("tr")?.children[2]?.textContent || "Unknown Artist";

    audio.src = src;
    audio.play().catch(() => console.log("Autoplay diblokir."));

    if (playPauseImg) {
      playPauseImg.src = "../assets/image/pause.png";
      playPauseImg.style.width = "13px";
    }

    if (songTitle) songTitle.textContent = `${title} - ${artist}`;
    if (songCover) songCover.src = "../assets/image/baskara putra.jpg";
  }

  // Klik tombol play di tabel
  playButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => playSongByIndex(index));
  });

  // Klik item playlist (untuk navigasi album/player)
  playlistItems.forEach(item => {
    item.addEventListener('click', () => {
      const songName = item.textContent.replace('🎧', '').trim();
      const encodedSong = encodeURIComponent(songName);
      const lower = songName.toLowerCase();

      for (const key in albumMap) {
        if (lower.includes(key)) {
          window.location.href = `${albumMap[key]}?album=${encodedSong}`;
          return;
        }
      }
      window.location.href = `player.html?song=${encodedSong}`;
    });
  });

  // Tombol "Play All"
  if (playAllBtn) {
    playAllBtn.addEventListener("click", () => {
      if (playButtons.length > 0) playSongByIndex(0);
    });
  }

  // Tombol play/pause utama
  if (playPauseBtn) {
    playPauseBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play();
        if (playPauseImg) playPauseImg.src = "../assets/image/pause.png";
      } else {
        audio.pause();
        if (playPauseImg) playPauseImg.src = "../assets/image/play1.png";
      }
    });
  }

  // Tombol sebelumnya
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + playButtons.length) % playButtons.length;
      playSongByIndex(currentIndex);
    });
  }

  // Tombol berikutnya
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % playButtons.length;
      playSongByIndex(currentIndex);
    });
  }

  // Update progress bar & waktu
  if (audio) {
    audio.addEventListener("timeupdate", () => {
      const { currentTime, duration } = audio;
      if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        progressBar.value = progressPercent;
        progressBar.style.background =
          `linear-gradient(to right, #ff4d4d ${progressPercent}%, #333 ${progressPercent}%)`;
        currentTimeEl.textContent = formatTime(currentTime);
        durationEl.textContent = formatTime(duration);
      }
    });

    progressBar.addEventListener("input", () => {
      const seekTime = (progressBar.value / 100) * audio.duration;
      audio.currentTime = seekTime;
    });

    audio.addEventListener("ended", () => {
      currentIndex = (currentIndex + 1) % playButtons.length;
      playSongByIndex(currentIndex);
    });
  }
});
