// Simulated API data (replace with real fetch later)
const patient = {
  name: "Jessica Taylor",
  age: 28,
  gender: "Female",
  bloodPressure: [
    { month: "Jan", value: 120 },
    { month: "Feb", value: 125 },
    { month: "Mar", value: 118 },
    { month: "Apr", value: 130 }
  ]
};

// Show patient data
document.getElementById("patientCard").innerHTML = `
  <h2>${patient.name}</h2>
  <p>Age: ${patient.age}</p>
  <p>Gender: ${patient.gender}</p>
`;

// Chart.js graph
const ctx = document.getElementById("bpChart");

new Chart(ctx, {
  type: "line",
  data: {
    labels: patient.bloodPressure.map(d => d.month),
    datasets: [{
      label: "Blood Pressure",
      data: patient.bloodPressure.map(d => d.value),
      borderColor: "blue",
      tension: 0.4
    }]
  }
});