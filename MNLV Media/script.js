

// fusion.js

// 🎯 Références DOM
const input = document.getElementById("csvFiles");
const fileList = document.getElementById("fileList");
const btnFusionner = document.getElementById("btnFusionner");
const status = document.getElementById("fusionStatus");
const table = document.getElementById("resultTable");
const preview = document.getElementById("preview");
const downloadLink = document.getElementById("downloadLink");

// 📁 Gérer l'affichage des fichiers sélectionnés
input.addEventListener("change", () => {
  const files = input.files;
  fileList.innerHTML = "";

  if (files.length === 0) {
    fileList.innerHTML = "<em>Aucun fichier sélectionné</em>";
    return;
  }

  let html = "<strong>Fichiers sélectionnés :</strong><ul>";
  for (let file of files) {
    html += `<li>${file.name}</li>`;
  }
  html += "</ul>";
  fileList.innerHTML = html;
});

// 🔁 Gérer la fusion des fichiers CSV
btnFusionner.addEventListener("click", async () => {
  const files = input.files;
  status.textContent = "";
  table.innerHTML = "";
  preview.classList.add("d-none");

  if (files.length < 2) {
    status.textContent = "❌ Veuillez sélectionner au moins deux fichiers CSV à fusionner.";
    status.classList.add("text-danger");
    return;
  }

  let mergedData = [];
  let headers = null;

  for (const file of files) {
    try {
      const content = await file.text();
      const rows = content.trim().split("\n").map(row => row.split(","));

      if (!headers) {
        headers = rows[0];
        mergedData.push(headers);
      }

      // Ajout des lignes (sans doublons exacts)
      for (let i = 1; i < rows.length; i++) {
        const row = rows[i].map(col => col.trim());
        if (!mergedData.some(existingRow => JSON.stringify(existingRow) === JSON.stringify(row))) {
          mergedData.push(row);
        }
      }

    } catch (err) {
      console.error(`Erreur lors de la lecture de ${file.name} :`, err);
      status.textContent = `❌ Erreur de lecture du fichier ${file.name}.`;
      status.classList.add("text-danger");
      return;
    }
  }

  // 🧾 Générer l'aperçu HTML
  generateTablePreview(mergedData);

  // 💾 Générer le lien de téléchargement CSV
  const csvContent = mergedData.map(row => row.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  downloadLink.href = url;

  // ✅ Afficher le résultat
  status.textContent = `✅ Fusion réussie : ${files.length} fichiers, ${mergedData.length - 1} lignes fusionnées.`;
  status.classList.remove("text-danger");
  status.classList.add("text-success");
  preview.classList.remove("d-none");
});

// 📋 Fonction : Générer la table d'aperçu
function generateTablePreview(data) {
  table.innerHTML = "";

  const thead = table.createTHead();
  const headRow = thead.insertRow();
  data[0].forEach(header => {
    const th = document.createElement("th");
    th.textContent = header;
    headRow.appendChild(th);
  });

  const tbody = table.createTBody();
  for (let i = 1; i < data.length; i++) {
    const row = tbody.insertRow();
    data[i].forEach(cell => {
      const td = row.insertCell();
      td.textContent = cell;
    });
  }
}


