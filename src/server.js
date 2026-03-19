const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

const resumeRoutes = require("./routes/resume");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/public", express.static(path.join(__dirname, "..", "public")));
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "EchoResume API" });
});

app.use("/api", resumeRoutes);

app.listen(PORT, () => {
  console.log(`EchoResume server running on http://localhost:${PORT}`);
});
