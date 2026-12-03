document.addEventListener("DOMContentLoaded", () => {
  const musicList = [
    "Nina",
    "Tarot",
    "Everything U Are",
    "Rumah Ke Rumah",
    "Bintang 5",
    "Berubah",
    "Puting Beliung",
    "HoRRReg",
    "Kasih Aba Aba",
    "Mejikuhibiniu",
    "Garam dan Madu",
    "Monolog",
    "To The Bone",
    "Bergema Sampai Selamanya",
    "Penjaga Hati",
    "Bertaut",
    "Sorai",
    "Hapus Aku",
    "Laskar Pelangi",
    "Rahasia Hati",
    "Sumpah dan Cinta Matiku",
    "Bila Kau Tak Disampingku",
    "Dan...",
    "Hindia - Album",
    "Tenxi - Album",
    ".Feast - Album",
    "Jemsii - Album",
    "pamungkas - Album",
    "Naykilla - Album",
    "Nadin Amizah - Album",
    "Sheila On 7 - Album",
    "Nidji - Album",
    "Nadhif Basalamah - Album",
    "Anything",
    "Sailor Song",
    "Terbuang Dalam Waktu",
    "About You"
  ];

  const searchInput = document.getElementById('searchInput');
  const resultsBox = document.getElementById('results');
  const searchBtn = document.getElementById('searchBtn');
  const showMoreBtn = document.getElementById('showMoreBtn');
  const artistCards = document.querySelectorAll('.artist-list .artist-card');
  let expanded = false;


// sembunyikan semua kecuali 3 artis pertama
artistCards.forEach((card, index) => {
  if (index >= 3) card.style.display = 'none';
});

showMoreBtn.addEventListener('click', () => {
  expanded = !expanded;
  artistCards.forEach((card, index) => {
    card.style.display = expanded || index < 3 ? '' : 'none';
    if (expanded) card.classList.add('fade-in');
  });
  showMoreBtn.textContent = expanded ? 'Tampilkan Lebih Sedikit' : 'Tampilkan Lainnya';
});


  // =========================
  // SEARCH FUNCTION
  // =========================
  function searchPage() {
    const input = searchInput.value.trim();
    const lower = input.toLowerCase();
    const encoded = encodeURIComponent(input);

    if (lower.includes("hindia")) {
      window.location.href = `pages/album.html?album=${encoded}`;
    } else if (lower.includes("feast")) {
      window.location.href = `pages/album1.html?album=${encoded}`;
    } else if (lower.includes("tenxi")) {
      window.location.href = `pages/album2.html?album=${encoded}`;
    } else if (lower.includes("jemsii")) {
      window.location.href = `pages/album3.html?album=${encoded}`;
    } else if (lower.includes("pamungkas")) {
      window.location.href = `pages/album4.html?album=${encoded}`;
    } else if (lower.includes("naykilla")) {
      window.location.href = `pages/album5.html?album=${encoded}`;
    } else if (lower.includes("nadin amizah")) {
      window.location.href = `pages/album6.html?album=${encoded}`;
    } else if (lower.includes("sheila on 7")) {
      window.location.href = `pages/album7.html?album=${encoded}`;
    } else if (lower.includes("nidji")) {
      window.location.href = `pages/album8.html?album=${encoded}`;
    } else if (lower.includes("nadhif basalamah")) {
      window.location.href = `pages/album9.html?album=${encoded}`;
    } else {
      window.location.href = `pages/player.html?song=${encoded}`;
    }
  }

  // Ekspos fungsi agar tombol dengan onclick="searchPage()" tetap berfungsi
  window.searchPage = searchPage;

  // Search realtime
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const query = this.value.toLowerCase();
      resultsBox.innerHTML = "";

      if (query) {
        const filtered = musicList.filter(song => song.toLowerCase().includes(query));

        if (filtered.length > 0) {
          filtered.forEach(song => {
            const li = document.createElement('li');
            li.textContent = song;

            li.addEventListener('click', () => {
              const encodedSong = encodeURIComponent(song);
              const lowerSong = song.toLowerCase();

              if (lowerSong.includes("album")) {
                if (lowerSong.includes("hindia")) {
                  window.location.href = `pages/album.html?album=${encodedSong}`;
                } else if (lowerSong.includes("feast")) {
                  window.location.href = `pages/album1.html?album=${encodedSong}`;
                } else if (lowerSong.includes("tenxi")) {
                  window.location.href = `pages/album2.html?album=${encodedSong}`;
                } else if (lowerSong.includes("jemsi")) {
                  window.location.href = `pages/album3.html?album=${encodedSong}`;
                } else if (lowerSong.includes("pamungkas")) {
                  window.location.href = `pages/album4.html?album=${encodedSong}`;
                } else if (lowerSong.includes("naykilla")) {
                  window.location.href = `pages/album5.html?album=${encodedSong}`;
                } else if (lowerSong.includes("nadin amizah")) {
                  window.location.href = `pages/album6.html?album=${encodedSong}`;
                } else if (lowerSong.includes("sheila on 7")) {
                  window.location.href = `pages/album7.html?album=${encodedSong}`;
                } else if (lowerSong.includes("nidji")) {
                  window.location.href = `pages/album8.html?album=${encodedSong}`;
                } else if (lowerSong.includes("nadhif basalamah")) {
                  window.location.href = `pages/album9.html?album=${encodedSong}`;
                } else {
                  window.location.href = `pages/album.html?album=${encodedSong}`;
                }
              } else {
                window.location.href = `pages/player.html?song=${encodedSong}`;
              }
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

  // Tombol search diklik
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

  // Tutup popup saat klik di luar
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      resultsBox.style.display = 'none';
    }
  });

  // =========================
  // PLAYLIST CLICK TO PLAYER
  // =========================
  const playlistItems = document.querySelectorAll('#playlistUl li');

  playlistItems.forEach(item => {
    item.addEventListener('click', () => {
      // Ambil nama lagu tanpa emoji
      let songName = item.textContent.replace('🎧', '').trim();
      const encodedSong = encodeURIComponent(songName);
      const lower = songName.toLowerCase();

      if (lower.includes("album")) {
        if (lower.includes("hindia")) {
          window.location.href = `pages/album.html?album=${encodedSong}`;
        } else if (lower.includes("feast")) {
          window.location.href = `pages/album1.html?album=${encodedSong}`;
        } else if (lower.includes("tenxi")) {
          window.location.href = `pages/album2.html?album=${encodedSong}`;
        } else if (lower.includes("jemsii")) {
          window.location.href = `pages/album3.html?album=${encodedSong}`;
        } else if (lower.includes("pamungkas")) {
          window.location.href = `pages/album4.html?album=${encodedSong}`;
        } else if (lower.includes("naykilla")) {
          window.location.href = `pages/album5.html?album=${encodedSong}`;
        } else if (lower.includes("nadin amizah")) {
          window.location.href = `pages/album6.html?album=${encodedSong}`;
        } else if (lower.includes("sheila on 7")) {
          window.location.href = `pages/album7.html?album=${encodedSong}`;
        } else if (lower.includes("nidji")) {
          window.location.href = `pages/album8.html?album=${encodedSong}`;
        } else if (lower.includes("nadhif basalamah")) {
          window.location.href = `pages/album9.html?album=${encodedSong}`;
        } else {
          window.location.href = `pages/album.html?album=${encodedSong}`;
        } 
      } else {
        window.location.href = `pages/player.html?song=${encodedSong}`;
      }
    });
  });
});
const profileIcon = document.querySelector('.profile-icon');
const dropdown = document.querySelector('.dropdown');
const logout = document.getElementById('logout');

// Klik ikon → tampil/sembunyikan dropdown
if (profileIcon && dropdown) {
  profileIcon.addEventListener('click', () => {
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
  });

  // Klik di luar menu → tutup dropdown
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.profile-menu')) {
      dropdown.style.display = 'none';
    }
  });
}

// Klik Logout → pindah halaman
if (logout) {
  logout.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = 'indexlogg.html';
  });
}