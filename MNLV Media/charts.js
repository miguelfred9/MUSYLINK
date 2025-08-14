// ==========================
// 📊 Chart.js – MusyLink Admin Dashboard
// ==========================

// 📈 Line Chart : Écoutes par jour
const lineCtx = document.getElementById('lineChart').getContext('2d');

new Chart(lineCtx, {
  type: 'line',
  data: {
    labels: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'],
    datasets: [{
      label: 'Écoutes',
      data: [12, 19, 15, 22, 18, 24, 28],
      fill: true,
      backgroundColor: 'rgba(233, 69, 96, 0.1)',
      borderColor: '#e94560',
      borderWidth: 2,
      pointBackgroundColor: '#e94560',
      tension: 0.4
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#fff',
        titleColor: '#e94560',
        bodyColor: '#333',
        borderColor: '#e94560',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 5,
          color: '#333'
        }
      },
      x: {
        ticks: {
          color: '#333'
        }
      }
    }
  }
});


// 🍩 Pie Chart : Genres les plus écoutés
const pieCtx = document.getElementById('pieChart').getContext('2d');

new Chart(pieCtx, {
  type: 'doughnut',
  data: {
    labels: ['Rap', 'Afro', 'Chill', 'Pop', 'Classique'],
    datasets: [{
      label: 'Genres',
      data: [35, 25, 15, 15, 10],
      backgroundColor: [
        '#e94560', // Rap
        '#4ea1d3', // Afro
        '#ffce56', // Chill
        '#8e44ad', // Pop
        '#2ecc71'  // Classique
      ],
      borderColor: '#fff',
      borderWidth: 2
    }]
  },
  options: {
    responsive: true,
    cutout: '60%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          font: {
            size: 14,
            weight: 'bold'
          },
          color: '#2f2f2f',
          padding: 15
        }
      },
      tooltip: {
        backgroundColor: '#fff',
        titleColor: '#e94560',
        bodyColor: '#000',
        borderColor: '#e94560',
        borderWidth: 1
      }
    }
  }
});

