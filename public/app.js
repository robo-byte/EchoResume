const form = document.getElementById("resumeForm");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");
const audioLink = document.getElementById("audioLink");
const audioPlayer = document.getElementById("audioPlayer");
const scriptBox = document.getElementById("scriptBox");
const submitBtn = document.getElementById("submitBtn");

if (!form || !statusEl || !resultEl || !audioLink || !audioPlayer || !scriptBox || !submitBtn) {
  throw new Error("UI initialization failed: missing required DOM elements.");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  submitBtn.disabled = true;
  submitBtn.textContent = "Generating...";
  statusEl.style.color = "";
  statusEl.textContent = "Processing resume and generating narration with Murf AI...";
  resultEl.classList.add("hidden");

  const formData = new FormData(form);

  try {
    const response = await fetch("/api/generate-voice-portfolio", {
      method: "POST",
      body: formData
    });

    const raw = await response.text();
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      data = { error: raw || `HTTP ${response.status}` };
    }

    if (!response.ok) {
      throw new Error(data.details || data.error || `Request failed (${response.status})`);
    }

    if (!data.audioUrl) {
      throw new Error("Audio URL missing in API response.");
    }

    audioLink.href = data.audioUrl;
    audioLink.textContent = data.audioUrl;
    audioPlayer.src = data.audioUrl;
    scriptBox.textContent = data.narrationScript || "No script returned.";

    statusEl.textContent = "Voice portfolio generated successfully.";
    resultEl.classList.remove("hidden");
  } catch (err) {
    statusEl.textContent = `Failed: ${err.message}`;
    statusEl.style.color = "#b42318";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Generate Voice Portfolio";
  }
});
