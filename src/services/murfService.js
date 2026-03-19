const axios = require("axios");

function extractAudioUrl(data) {
  // Handle if data is a string (might be a direct URL or blob)
  if (typeof data === "string") {
    return data;
  }

  return (
    data?.audioUrl ||
    data?.audio_url ||
    data?.url ||
    data?.result?.audioUrl ||
    data?.output?.audioUrl ||
    data?.data?.audioUrl ||
    data?.audio ||
    data?.audio_data ||
    data?.streamUrl ||
    data?.stream_url ||
    null
  );
}

function getJobSpecificEnhancement(jobDescription) {
  if (!jobDescription || !jobDescription.trim()) {
    return "";
  }

  const jd = jobDescription.toLowerCase();
  const cues = [];

  if (jd.includes("lead") || jd.includes("manage") || jd.includes("ownership")) {
    cues.push("Emphasize leadership and ownership outcomes.");
  }
  if (jd.includes("data") || jd.includes("analytics") || jd.includes("insights")) {
    cues.push("Highlight data-driven decision making and measurable impact.");
  }
  if (jd.includes("frontend") || jd.includes("ui") || jd.includes("ux")) {
    cues.push("Focus on user experience, accessibility, and product polish.");
  }
  if (jd.includes("backend") || jd.includes("api") || jd.includes("microservice")) {
    cues.push("Stress scalability, API design, and reliability.");
  }
  if (jd.includes("ai") || jd.includes("ml") || jd.includes("llm")) {
    cues.push("Showcase applied AI projects and experimentation mindset.");
  }

  return cues.length ? cues.join(" ") : "Align the narrative with the role requirements from the job description.";
}

function buildNarrationScript({
  candidateName,
  targetRole,
  yearsExperience,
  highlights,
  resumeText,
  jobDescription,
  tone
}) {
  const experienceLine = yearsExperience ? `${yearsExperience} years of experience` : "strong practical experience";
  const jobSpecificCue = getJobSpecificEnhancement(jobDescription);

  const resumeSnippet = (resumeText || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1100);

  const keyHighlights = highlights
    ? `Key highlights include: ${highlights}.`
    : "Key highlights include problem-solving, collaboration, and consistent delivery.";

  return [
    `Hello, I am ${candidateName}, and I am applying for the ${targetRole} role.`,
    `I bring ${experienceLine} across impactful projects and real-world execution.`,
    keyHighlights,
    `My resume summary: ${resumeSnippet}`,
    `Narration style should be ${tone}. ${jobSpecificCue}`,
    "Thank you for listening to my voice portfolio. I would be excited to discuss how I can contribute to your team."
  ].join(" ");
}

function pickVoiceId({ gender, language }) {
  const normalizedGender = (gender || "female").toLowerCase();
  const normalizedLanguage = (language || "en-US").toLowerCase();

  const catalog = {
    "en-us": {
      female: process.env.MURF_VOICE_EN_US_FEMALE || "en-US-natalie",
      male: process.env.MURF_VOICE_EN_US_MALE || "en-US-ken"
    },
    "en-in": {
      female: process.env.MURF_VOICE_EN_IN_FEMALE || "en-IN-isha",
      male: process.env.MURF_VOICE_EN_IN_MALE || "en-IN-aarav"
    }
  };

  const langPack = catalog[normalizedLanguage] || catalog["en-us"];
  return normalizedGender === "male" ? langPack.male : langPack.female;
}

async function createVoicePortfolio({ script, tone, gender, language }) {
  const apiKey = process.env.MURF_API_KEY;
  const baseMurfUrl = process.env.MURF_API_BASE_URL || "https://global.api.murf.ai";

  if (!apiKey || apiKey === "your_real_murf_api_key_here") {
    throw new Error("Missing MURF_API_KEY. Add your real Murf API key to .env file.");
  }

  if (!script || !script.trim()) throw new Error("Narration script is empty.");

  const voiceId = pickVoiceId({ gender, language });
  const endpoint = "/v1/speech/stream";
  const url = `${baseMurfUrl}${endpoint}`;

  const payload = {
    text: script.trim(),
    voiceId,
    format: "mp3"
  };

  try {
    console.log(`[Murf API] POST ${url}`);
    const res = await axios.post(url, payload, {
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey
      },
      timeout: 30000,
      responseType: "arraybuffer"
    });

    const audioUrl = extractAudioUrl(res.data);
    if (audioUrl) {
      console.log(`[Murf Success] Audio URL generated`);
      return { audioUrl, providerRaw: res.data };
    }

    // If response is binary audio data
    if (Buffer.isBuffer(res.data) && res.data.length > 0) {
      console.log(`[Murf Success] Audio buffer received (${res.data.length} bytes)`);
      const dataUrl = `data:audio/mpeg;base64,${res.data.toString("base64")}`;
      return { audioUrl: dataUrl, providerRaw: { source: "binary_audio_buffer" } };
    }

    console.log(`[Murf Response] Full data:`, JSON.stringify(res.data, null, 2));
    throw new Error(`No audio URL in Murf response: ${JSON.stringify(res.data)}`);
  } catch (err) {
    const status = err?.response?.status;
    const responseData = err?.response?.data;
    const errorMessage = err?.message || "Unknown error";
    
    let details = "Unknown error";
    if (responseData) {
      try {
        details = typeof responseData === "string" ? responseData : JSON.stringify(responseData);
      } catch {
        details = String(responseData);
      }
    } else {
      details = errorMessage;
    }
    
    console.error(`[Murf Failed] Status: ${status}, Message: ${errorMessage}, Details:`, details);
    throw new Error(`Murf request failed${status ? ` (${status})` : ""}: ${details}`);
  }
}

module.exports = {
  buildNarrationScript,
  createVoicePortfolio
};
