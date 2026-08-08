server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "EcoSort Nexus",
    time: new Date().toISOString()
  });
});

app.post("/api/devices/:id/telemetry", (req, res) => {
  res.status(202).json({
    accepted: true,
    deviceId: req.params.id,
    telemetry: req.body,
    receivedAt: new Date().toISOString()
  });
});

app.post("/api/devices/:id/commands", (req, res) => {
  res.status(202).json({
    queued: true,
    deviceId: req.params.id,
    command: req.body
  });
});

app.post("/api/incidents", (req, res) => {
  const reportId =
    "ESN-" + Math.floor(10000 + Math.random() * 89999);

  res.status(201).json({
    id: reportId,
    status: "reported",
    message: "Incident created successfully"
  });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`EcoSort Nexus running at http://localhost:${PORT}`);
});