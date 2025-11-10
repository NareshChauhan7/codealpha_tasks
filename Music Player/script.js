const songs = [
  { title: "Let Me Love You", artist: "DJ Snake ft. Justin Bieber", src: "songs/song1.mp3" },
  { title: "Shape of You", artist: "Ed Sheeran", src: "songs/song2.mp3" },
  { title: "Blinding Lights", artist: "The Weeknd", src: "songs/song3.mp3" },
];

let currentSong = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("song-title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volume = document.getElementById("volume");

// Load initial song
loadSong(songs[currentSong]);

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
}

// Play song
function playSong() {
  audio.play();
  playBtn.innerHTML = "⏸";
}

// Pause song
function pauseSong() {
  audio.pause();
  playBtn.innerHTML = "▶️";
}

// Toggle play/pause
playBtn.addEventListener("click", () => {
  if (audio.paused) playSong();
  else pauseSong();
});

// Next & Previous
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(songs[currentSong]);
  playSong();
}

function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(songs[currentSong]);
  playSong();
}

// Update progress
audio.addEventListener("timeupdate", updateProgress);
function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  // Update time
  let currentMinutes = Math.floor(currentTime / 60);
  let currentSeconds = Math.floor(currentTime % 60);
  let durationMinutes = Math.floor(duration / 60);
  let durationSeconds = Math.floor(duration % 60) || 0;

  currentTimeEl.textContent = `${currentMinutes}:${currentSeconds < 10 ? "0" : ""}${currentSeconds}`;
  durationEl.textContent = `${durationMinutes}:${durationSeconds < 10 ? "0" : ""}${durationSeconds}`;
}

// Seek progress
progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

// Volume Control
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

// Autoplay Next Song
audio.addEventListener("ended", nextSong);
