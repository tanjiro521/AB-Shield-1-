// Import dependencies
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());


const doctors = [
  { id: "doc123", password: "pass123", name: "Dr. John Smith" },
  { id: "doc456", password: "med456", name: "Dr. Sarah Lee" }
];

const patients = [
  { id: "pat001", password: "cust001", name: "Alice Brown" },
  { id: "pat002", password: "cust002", name: "Michael Scott" }
];

// Doctor login route
app.post("/doctor-login", (req, res) => {
  const { doctorId, password } = req.body;

  const doctor = doctors.find(
    (d) => d.id === doctorId && d.password === password
  );

  if (doctor) {
    res.json({ success: true, message: `Welcome, ${doctor.name}!` });
  } else {
    res.status(401).json({ success: false, message: "Invalid Doctor ID or Password" });
  }
});

// Patient login route
app.post("/patient-login", (req, res) => {
  const { customerId, password } = req.body;

  const patient = patients.find(
    (p) => p.id === customerId && p.password === password
  );

  if (patient) {
    res.json({ success: true, message: `Welcome, ${patient.name}!` });
  } else {
    res.status(401).json({ success: false, message: "Invalid Customer ID or Password" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
