// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
  // Patient data storage
  const patients = [];

  // DOM Elements
  const form = document.getElementById("healthForm");
  const riskCircle = document.getElementById("riskCircle");
  const adviceList = document.getElementById("adviceList");
  const patientCountEl = document.getElementById("patientCount");
  const patientNamesList = document.getElementById("patientNamesList");
  const reportsContainer = document.getElementById("reportsContainer");
  const patientBadge = document.getElementById("patientBadge");

  // Sections
  const sections = {
    overview: document.getElementById('inputSection'),
    patients: document.getElementById('patientsSection'),
    reports: document.getElementById('reportsSection'),
    settings: document.getElementById('settingsSection'),
    help: document.getElementById('helpSection'),
  };

  // Sidebar links
  const navLinks = {
    overview: document.getElementById('navOverview'),
    patients: document.getElementById('navPatients'),
    reports: document.getElementById('navReports'),
    settings: document.getElementById('navSettings'),
    help: document.getElementById('navHelp'),
  };

  // Sidebar toggle button
  const sidebar = document.querySelector('.sidebar');
  const toggleBtn = document.getElementById('sidebarToggle');
  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
  });

  // Initialize Chart.js
  const ctx = document.getElementById("healthChart").getContext("2d");
  const healthChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ["Day 1","Day 2","Day 3","Day 4","Day 5","Day 6","Day 7"],
      datasets: [
        {
          label: "Heart Rate",
          data: [72, 75, 78, 70, 74, 80, 77],
          borderColor: "red",
          fill: false
        },
        {
          label: "Blood Pressure",
          data: [120, 118, 125, 130, 128, 122, 124],
          borderColor: "blue",
          fill: false
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: "bottom" } }
    }
  });

  // Risk Analysis Function
  function analyzePatient(age, symptomsText) {
    const symptoms = symptomsText.toLowerCase().split(",").map(s => s.trim());

    let risk = "LOW";
    let advice = ["Maintain balanced diet", "Get 8 hours sleep", "Regular exercise"];

    // Rules
    if (symptoms.includes("fever") || symptoms.includes("cough")) {
      risk = "MEDIUM";
      advice.push("Stay hydrated and rest well");
      advice.push("Consult doctor if symptoms persist > 3 days");
    }

    if (symptoms.includes("diabetes")) {
      risk = "HIGH";
      advice.push("Monitor blood sugar regularly");
      advice.push("Follow diabetic-friendly diet");
    }

    if (symptoms.includes("high blood pressure") || symptoms.includes("hypertension")) {
      risk = "HIGH";
      advice.push("Limit salt intake");
      advice.push("Monitor BP daily");
    }

    if (symptoms.includes("chest pain") || symptoms.includes("breathlessness")) {
      risk = "HIGH";
      advice.push("Seek immediate medical attention");
    }

    if (symptoms.includes("headache") || symptoms.includes("fatigue")) {
      advice.push("Reduce screen time & stress");
    }

    if (age > 60 && risk !== "HIGH") {
      risk = "MEDIUM";
      advice.push("Regular health checkups recommended");
    }

    return { risk, advice };
  }

  // Update patient count badge and count display
  function updatePatientCount() {
    const count = patients.length;
    patientCountEl.textContent = count;
    patientBadge.textContent = count > 0 ? count : '';
  }

  // Render patient names list
  function renderPatientNames() {
    patientNamesList.innerHTML = '';
    if (patients.length === 0) {
      patientNamesList.innerHTML = '<li>No patients entered yet.</li>';
      return;
    }
    patients.forEach((p) => {
      const li = document.createElement('li');
      li.textContent = p.name;
      patientNamesList.appendChild(li);
    });
  }

  // Render patient reports
  function renderReports() {
    reportsContainer.innerHTML = '';
    if (patients.length === 0) {
      reportsContainer.innerHTML = '<p>No patient reports available.</p>';
      return;
    }

    patients.forEach((p, i) => {
      const reportBox = document.createElement('div');
      reportBox.classList.add('report-box');

      reportBox.innerHTML = `
        <h3>Patient #${i + 1}</h3>
        <div><strong>Name:</strong> ${p.name}</div>
        <div><strong>Age:</strong> ${p.age}</div>
        <div><strong>Symptoms:</strong> ${p.symptoms || 'N/A'}</div>
        <div><strong>Risk Level:</strong> ${p.risk}</div>
      `;

      reportsContainer.appendChild(reportBox);
    });
  }

  // Update Risk Circle and Advice UI
  function updateRiskUI(risk, advice) {
    riskCircle.textContent = risk;
    if (risk === "LOW") {
      riskCircle.style.borderColor = "#28a745";
      riskCircle.style.color = "#28a745";
    } else if (risk === "MEDIUM") {
      riskCircle.style.borderColor = "#ffc107";
      riskCircle.style.color = "#ffc107";
    } else {
      riskCircle.style.borderColor = "#dc3545";
      riskCircle.style.color = "#dc3545";
    }

    adviceList.innerHTML = "";
    advice.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      adviceList.appendChild(li);
    });
  }

  // Update Chart based on risk
  function updateChart(risk) {
    if (risk === "LOW") {
      healthChart.data.datasets[0].data = [72,74,73,71,72,74,73];
      healthChart.data.datasets[1].data = [118,120,119,117,118,120,119];
    } else if (risk === "MEDIUM") {
      healthChart.data.datasets[0].data = [75,78,80,76,79,81,77];
      healthChart.data.datasets[1].data = [125,128,126,129,127,130,128];
    } else {
      healthChart.data.datasets[0].data = [85,90,88,92,91,89,93];
      healthChart.data.datasets[1].data = [140,145,150,148,147,149,151];
    }
    healthChart.update();
  }

  // Form submission handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simple validation
    const name = form.name.value.trim();
    const age = parseInt(form.age.value.trim());
    const symptoms = form.symptoms.value.trim();

    // Clear previous errors
    form.querySelectorAll('.error-message').forEach(el => el.textContent = '');

    let valid = true;
    if (!name) {
      form.name.nextElementSibling.textContent = 'Name is required.';
      valid = false;
    }
    if (!age || isNaN(age) || age < 0 || age > 120) {
      form.age.nextElementSibling.textContent = 'Please enter a valid age (0-120).';
      valid = false;
    }

    if (!valid) return;

    // Analyze risk and advice
    const { risk, advice } = analyzePatient(age, symptoms);

    // Store patient data with risk info
    patients.push({ name, age, symptoms, risk });

    // Update UI
    updatePatientCount();
    updateRiskUI(risk, advice);
    updateChart(risk);

    // If currently on Patients or Reports, refresh those views
    if (sections.patients.classList.contains('active')) {
      renderPatientNames();
    }
    if (sections.reports.classList.contains('active')) {
      renderReports();
    }

    // Reset form
    form.reset();

    alert('Patient data saved!');
  });

  // Navigation handler
  function showSection(sectionKey) {
    // Hide all sections
    Object.values(sections).forEach(sec => sec.classList.remove('active'));
    // Show selected
    sections[sectionKey].classList.add('active');

    // Update active link styling
    Object.values(navLinks).forEach(link => link.classList.remove('active'));
    navLinks[sectionKey].classList.add('active');

    // Render content if needed
    if (sectionKey === 'patients') renderPatientNames();
    if (sectionKey === 'reports') renderReports();
  }

  // Sidebar navigation click handlers
  navLinks.overview.addEventListener('click', e => {
    e.preventDefault();
    showSection('overview');
  });
  navLinks.patients.addEventListener('click', e => {
    e.preventDefault();
    showSection('patients');
  });
  navLinks.reports.addEventListener('click', e => {
    e.preventDefault();
    showSection('reports');
  });
  navLinks.settings.addEventListener('click', e => {
    e.preventDefault();
    showSection('settings');
  });
  navLinks.help.addEventListener('click', e => {
    e.preventDefault();
    showSection('help');
  });

  // Scroll reveal animation for cards
  const cards = document.querySelectorAll(".card");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease";
    observer.observe(card);
  });

  // Initialize UI
  updatePatientCount();
  showSection('overview');
  updateRiskUI("LOW", ["Maintain balanced diet", "Regular exercise (30 min daily)", "Get 8 hours sleep"]);
});
