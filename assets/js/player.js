// Ambil lagu dari parameter URL
const urlParams = new URLSearchParams(window.location.search);
const songParam = urlParams.get('song');

// Playlist lagu
const playlist = [
  { title: "Nina", artist: ".Feast", src: "../assets/music/feast/Nina - .Feast.mp3", cover: "../assets/image/music/nina.png" },
  { title: "Tarot", artist: ".Feast", src: "../assets/music/feast/Tarot - .Feast.mp3", cover: "../assets/image/music/tarot.jpg" },
  { title: "Everything U Are", artist: "Hindia", src: "../assets/music/hindia/everything u are - Hindia.mp3", cover: "../assets/image/music/everything u are.png" },
  { title: "Rumah Ke Rumah", artist: "Hindia", src: "../assets/music/hindia/Rumah Ke Rumah - Hindia.mp3", cover: "../assets/image/music/rumah ke rumah.png" },
  { title: "Bintang 5", artist: "Tenxi, Jemsii", src: "../assets/music/tenxi/Bintang 5 - Tenxi.mp3", cover: "../assets/image/music/bintang5.jpg" },
  { title: "Berubah", artist: "Tenxi, Jemsii", src: "../assets/music/tenxi/Berubah - Tenxi, Jemsii.mp3", cover: "../assets/image/music/berubah.jpg" },
  { title: "Puting Beliung", artist: "Tenxi, Natanael, Jemsii", src: "../assets/music/tenxi/Puting Beliung - Tenxi.mp3", cover: "../assets/image/music/puting beliung.jpg" },
  { title: "HoRRReg", artist: "Tenxi, Naufal", src: "../assets/music/tenxi/hoRRReg - Tenxi.mp3", cover: "../assets/image/music/horrreg.jpg" },
  { title: "Kasih Aba Aba", artist: "Naykilla, Tenxi, Jemsii", src: "../assets/music/tenxi/Kasih Aba Aba - Naykilla.mp3", cover: "../assets/image/music/kasih aba aba.jpg" },
  { title: "Mejikuhibiniu", artist: "Tenxi, Suisei, Jemsii", src: "../assets/music/tenxi/mejikuhibiniu - Tenxi.mp3", cover: "../assets/image/music/mejikuhibiniu.jpg" },
  { title: "Garam dan Madu", artist: "Tenxi, Jemsii, Naykilla", src: "../assets/music/tenxi/Garam & Madu (Sakit Dadaku) - Tenxi.mp3", cover: "../assets/image/music/garam.jpeg" },
  { title: "Monolog", artist: "Pamungkas", src: "../assets/music/pamungkas/Monolog - Pamungkas.mp3", cover: "../assets/image/music/monolog.jpg" },
  { title: "To The Bone", artist: "Pamungkas", src: "../assets/music/pamungkas/To the Bone.mp3", cover: "../assets/image/music/to the bone.jpg" },
  { title: "Terbuang Dalam Waktu", artist: "Barasuara", src: "../assets/music/Terbuang Dalam Waktu - Barasuara.mp3", cover: "../assets/image/music/terbuang dalam waktu.jpg" },
  { title: "Anything", artist: "Andrianne Lenker", src: "../assets/music/anything.mp3", cover: "../assets/image/music/anything.jpg" },
  { title: "Sailor Song", artist: "Gigi Perez", src: "../assets/music/Sailor Song.mp3", cover: "../assets/image/music/sailor.jpg" },
  { title: "About You", artist: "The 1975", src: "../assets/music/About You.mp3", cover: "../assets/image/music/about you.jpg" },
  { title: "Bertaut", artist: "Nadin Amizah", src: "../assets/music/nadin amizah/Bertaut.mp3", cover: "../assets/image/music/bertaut.jpg" },
  { title: "Sorai", artist: "Nadin Amizah", src: "../assets/music/nadin amizah/Sorai.mp3", cover: "../assets/image/music/sorai.jpg" },
  { title: "Bila Kau Tak Disampingku", artist: "Sheila On 7", src: "../assets/music/sheila on 7/Bila Kau Tak Disampingku - Sheila On 7.mp3", cover: "../assets/image/music/bila kau.jpg" },
  { title: "Dan...", artist: "Sheila On 7", src: "../assets/music/sheila on 7/Dan.mp3", cover: "../assets/image/music/dan.jpg" },
  { title: "Hapus Aku", artist: "Nidji", src: "../assets/music/nidji/Hapus Aku.mp3", cover: "../assets/image/music/hapus aku.jpg" },
  { title: "Laskar Pelangi", artist: "Nidji", src: "../assets/music/nidji/Laskar PelangiLaskar Pelangi.mp3", cover: "../assets/image/music/hapus aku.jpg" },
  { title: "Rahasia Hati", artist: "Nidji", src: "../assets/music/nidji/Rahasia Hati - Nidji.mp3", cover: "../assets/image/music/rahasia.jpg" },
  { title: "Sumpah Dan Cinta Matiku", artist: "Nidji", src: "../assets/music/nidji/Sumpah Dan Cinta Matiku.mp3", cover: "../assets/image/music/sumpah.jpg" },
  { title: "Bergema Sampai Selamanya", artist: "Nadhif Basalamah", src: "../assets/music/nadhif basalamah/Bergema sampai selamanya - Nadhif Basalamah.mp3", cover: "../assets/image/music/penjaga hati.jpg" },
  { title: "Penjaga Hati", artist: "Nadhif Basalamah", src: "../assets/music/nadhif basalamah/penjaga hati.mp3", cover: "../assets/image/music/penjaga hati.jpg" }

];

// Elemen
const audio = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playBtn");
const playImg = playBtn.querySelector("img"); // tombol play menggunakan gambar
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volumeControl = document.getElementById("volumeControl");
const coverImage = document.getElementById("coverImage");
const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentSongIndex = 0;

// Temukan lagu dari URL
if (songParam) {
  const foundIndex = playlist.findIndex(
    s => s.title.toLowerCase() === decodeURIComponent(songParam).toLowerCase()
  );
  if (foundIndex !== -1) currentSongIndex = foundIndex;
}

// Format waktu
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? "0" + s : s}`;
}

// Load lagu
function loadSong(index) {
  const song = playlist[index];
  if (!song) return;

  songTitle.textContent = song.title;
  artistName.textContent = song.artist;
  coverImage.src = song.cover;
  audio.src = song.src;
  audio.load();

  audio.play().then(() => {
    if (playImg) playImg.src = "../assets/image/pause.png";
  }).catch(err => console.log("Autoplay diblokir:", err));
}

// Tombol play/pause
playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    if (playImg) playImg.src = "../assets/image/pause.png";
  } else {
    audio.pause();
    if (playImg) playImg.src = "../assets/image/play1.png";
  }
});

// Update progress bar & waktu
audio.addEventListener("timeupdate", () => {
  const progress = (audio.currentTime / audio.duration) * 100;
  progressBar.value = progress || 0;
  currentTimeEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
});

// Geser progress bar manual
progressBar.addEventListener("input", () => {
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

// Volume
volumeControl.addEventListener("input", () => {
  audio.volume = volumeControl.value;
});

// Next / Prev
nextBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex + 1) % playlist.length;
  loadSong(currentSongIndex);
});

prevBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
  loadSong(currentSongIndex);
});

// Ulangi lagu otomatis
audio.addEventListener("ended", () => {
  audio.currentTime = 0;
  audio.play();
  if (playImg) playImg.src = "../assets/image/pause.png";
});

// Jalankan lagu awal
loadSong(currentSongIndex);
