const express = require("express");
const multer = require("multer");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const { parseResumeFile } = require("../utils/resumeParser");
const { buildNarrationScript, createVoicePortfolio } = require("../services/murfService");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "..", "..", "public", "uploads"));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${uuidv4()}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }
});

router.post("/generate-voice-portfolio", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Resume file is required." });
    }

    const {
      candidateName = "Candidate",
      targetRole = "Professional",
      yearsExperience = "",
      highlights = "",
      jobDescription = "",
      tone = "professional",
      gender = "female",
      language = "en-US"
    } = req.body;

    const resumeText = await parseResumeFile(req.file.path, req.file.mimetype);

    const script = buildNarrationScript({
      candidateName,
      targetRole,
      yearsExperience,
      highlights,
      resumeText,
      jobDescription,
      tone
    });

    const voiceResult = await createVoicePortfolio({
      script,
      tone,
      gender,
      language
    });

    return res.status(200).json({
      message: "Voice portfolio generated successfully.",
      candidateName,
      targetRole,
      voiceSettings: { tone, gender, language },
      narrationScript: script,
      audioUrl: voiceResult.audioUrl,
      provider: "Murf AI",
      generatedAt: new Date().toISOString()
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: "Voice generation failed",
      details: err?.message || "Unknown error"
    });
  }
});

module.exports = router;
