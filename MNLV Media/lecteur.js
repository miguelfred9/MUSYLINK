const audio = document.getElementById('audio');
const playPauseBtn = document.getElementById('playPauseBtn');
const disc = document.getElementById('disc');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const speedSelect = document.getElementById('speed');

let isPlaying = false;

playPauseBtn.addEventListener('click', () => {
  if (isPlaying) {
    audio.pause();
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    disc.style.animationPlayState = 'paused';
  } else {
    audio.play();
    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    disc.style.animationPlayState = 'running';
  }
  isPlaying = !isPlaying;
});

audio.addEventListener('timeupdate', () => {
  const current = audio.currentTime;
  const total = audio.duration;
  progressBar.value = (current / total) * 100;
  currentTimeEl.textContent = formatTime(current);
  durationEl.textContent = formatTime(total);
});

progressBar.addEventListener('input', () => {
  const seekTime = (progressBar.value / 100) * audio.duration;
  audio.currentTime = seekTime;
});

speedSelect.addEventListener('change', () => {
  audio.playbackRate = parseFloat(speedSelect.value);
});

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, '0');
  return `${minutes}:${seconds}`;
}

//
window.addEventListener('DOMContentLoaded', () => {
  const track = JSON.parse(localStorage.getItem('currentTrack'));

  if (!track) {
    alert("Aucune chanson sélectionnée !");
    window.location.href = 'index.html';
    return;
  }

  // Mettre à jour les éléments HTML avec les données de la chanson
  document.getElementById('track-title').textContent = track.title;
  document.getElementById('track-artist').textContent = track.artist;
  document.getElementById('audio').src = track.audioSrc;
  document.getElementById('disc').src = track.coverSrc;
});

window.addEventListener('DOMContentLoaded', () => {
  const track = JSON.parse(localStorage.getItem('currentTrack'));
  if (!track) {
    alert("Aucune chanson sélectionnée !");
    window.location.href = 'index.html';
    return;
  }

  // Mise à jour des infos de la musique
  document.getElementById('track-title').textContent = track.title;
  document.getElementById('track-artist').textContent = track.artist;
  const audio = document.getElementById('audio');
  const disc = document.getElementById('disc');
  audio.src = track.audioSrc;
  disc.src = track.coverSrc;

  const currentTimeEl = document.getElementById('current-time');
  const durationEl = document.getElementById('duration');
  const progressBar = document.getElementById('progressBar');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const speedSelect = document.getElementById('speed');

  // Met à jour la durée une fois l'audio chargé
  audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
    progressBar.max = Math.floor(audio.duration);
  });

  // Met à jour le temps en cours de lecture
  audio.addEventListener('timeupdate', () => {
    currentTimeEl.textContent = formatTime(audio.currentTime);
    progressBar.value = Math.floor(audio.currentTime);
  });

  // Barre de progression
  progressBar.addEventListener('input', () => {
    audio.currentTime = progressBar.value;
  });

  // Bouton lecture/pause
  playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play();
      playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    } else {
      audio.pause();
      playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    }
  });

  // Changement de vitesse
  speedSelect.addEventListener('change', () => {
    audio.playbackRate = parseFloat(speedSelect.value);
  });

  // Formateur de temps (mm:ss)
  function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
  }
});

