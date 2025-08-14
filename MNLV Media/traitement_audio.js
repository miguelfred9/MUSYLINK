// traitement_audio.js

// Sélection des éléments
const audioInput = document.getElementById("audioFile");
const uploadZone = document.getElementById("uploadZone");
const audioPlayer = document.getElementById("audioPlayer");
const controls = document.getElementById("controls");
const status = document.getElementById("treatmentStatus");
const downloadBtn = document.getElementById("downloadBtn");
const historyBody = document.getElementById("historyBody");

let audioFile = null;

// 🎯 Gestion du glisser-déposer
uploadZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  uploadZone.classList.add("dragover");
});

uploadZone.addEventListener("dragleave", () => {
  uploadZone.classList.remove("dragover");
});

uploadZone.addEventListener("drop", (e) => {
  e.preventDefault();
  uploadZone.classList.remove("dragover");
  handleFile(e.dataTransfer.files[0]);
});

// 📂 Sélection via clic
uploadZone.addEventListener("click", () => {
  audioInput.click();
});

audioInput.addEventListener("change", () => {
  if (audioInput.files.length > 0) {
    handleFile(audioInput.files[0]);
  }
});

// 📁 Fonction de traitement du fichier audio
function handleFile(file) {
  if (!file || !file.type.startsWith("audio/")) {
    alert("⚠️ Veuillez sélectionner un fichier audio valide (.mp3 ou .wav).");
    return;
  }

  audioFile = file;
  const url = URL.createObjectURL(file);
  audioPlayer.src = url;
  audioPlayer.load();

  controls.classList.remove("d-none");
  status.textContent = "";
  downloadBtn.classList.add("d-none");
}

// 🧠 Simulation d'un traitement audio (ex: réduction de bruit, normalisation...)
function applyTreatment(type) {
  if (!audioFile) {
    alert("Veuillez d'abord importer un fichier audio.");
    return;
  }

  // Efface les anciens états
  status.classList.remove("text-danger", "text-success");
  status.textContent = `⏳ Traitement "${formatTreatmentName(type)}" en cours...`;

  // Simule un traitement asynchrone (1.5s)
  setTimeout(() => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR');
    const duration = formatAudioDuration(audioPlayer.duration);
    const fileName = audioFile.name;

    // Affiche message succès
    status.classList.add("text-success");
    status.textContent = `✅ ${formatTreatmentName(type)} terminé !`;

    // Génère un lien de téléchargement simulé
    downloadBtn.href = URL.createObjectURL(audioFile); // ⚠️ À remplacer par le fichier traité réel
    downloadBtn.classList.remove("d-none");

    // Ajoute une entrée dans l'historique
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${dateStr}</td>
      <td>${fileName}</td>
      <td>${formatTreatmentName(type)}</td>
      <td>${duration}</td>
      <td><span class="badge bg-success">Effectué</span></td>
    `;
    historyBody.prepend(row);
  }, 1500);
}

// 🔤 Mise en forme des noms de traitements
function formatTreatmentName(type) {
  switch (type) {
    case "noise":
      return "Réduction du bruit";
    case "normalize":
      return "Normalisation";
    case "compress":
      return "Compression";
    default:
      return "Traitement inconnu";
  }
}

// ⏱️ Formatage de la durée audio (en mm:ss)
function formatAudioDuration(seconds) {
  if (!seconds || isNaN(seconds)) return "--:--";
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${min}:${sec}`;
}
