// Doctor login
const doctorForm = document.getElementById('doctorForm');
doctorForm.addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent page reload

  const doctorId = document.getElementById('doctorId').value;
  const doctorPassword = document.getElementById('doctorPassword').value;

  // Simple validation or send to backend
  if (doctorId === "doctor123" && doctorPassword === "1234") {
    document.getElementById('doctorMsg').textContent = "✅ Login Successful!";
    document.getElementById('doctorMsg').style.color = "lime";
  } else {
    document.getElementById('doctorMsg').textContent = "❌ Invalid Credentials";
    document.getElementById('doctorMsg').style.color = "red";
  }
});

// Patient login
const patientForm = document.getElementById('patientForm');
patientForm.addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent page reload

  const customerId = document.getElementById('customerId').value;
  const patientPassword = document.getElementById('patientPassword').value;

  if (customerId === "patient123" && patientPassword === "1234") {
    document.getElementById('patientMsg').textContent = "✅ Login Successful!";
    document.getElementById('patientMsg').style.color = "lime";
  } else {
    document.getElementById('patientMsg').textContent = "❌ Invalid Credentials";
    document.getElementById('patientMsg').style.color = "red";
  }
});