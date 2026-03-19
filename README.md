# EchoResume - AI Voice Portfolio Builder

EchoResume transforms traditional text resumes into short, recruiter-friendly AI voice portfolios using Murf AI.

## 1) Problem Statement (Recruitment Pain Point)
Recruiters often screen hundreds of resumes quickly, causing strong candidates to get missed due to formatting, keyword mismatch, or skim fatigue.

EchoResume solves this by converting resume content into a 60-120 second voice portfolio so recruiters can **listen** to a candidate's highlights while multitasking. This improves candidate storytelling, creates stronger first impressions, and adds accessibility for both recruiters and candidates.

## 2) How Murf AI Is Used
Murf AI is used as the core text-to-speech engine.

1. Parsed resume text is converted into a concise narration script.
2. Candidate-selected settings (tone, gender, language) are mapped to Murf voice parameters.
3. Backend sends the script to Murf API (`/speech/generate`).
4. Murf returns a natural-sounding audio URL.
5. EchoResume displays an embedded audio player plus shareable link.

## 3) Key Features
- Resume upload (`.txt`, `.pdf`, `.docx`)
- AI narration generation from resume content
- Voice customization:
  - Tone (`professional`, `friendly`, `confident`, `energetic`)
  - Gender (`male`, `female`)
  - Language (`en-US`, `en-IN`)
- Shareable audio link for recruiter submissions
- Script preview for transparency and edits
- Innovative feature: job-specific voice resume customization based on pasted job description

## 4) User Flow (Step-by-Step)
1. Candidate opens EchoResume web app.
2. Enters name, target role, experience, and highlights.
3. Uploads resume file.
4. Optionally pastes a job description for role-specific tailoring.
5. Selects voice preferences (tone, gender, language).
6. Clicks **Generate Voice Portfolio**.
7. Backend parses resume text and builds a structured narration script.
8. Script is enhanced with job-specific emphasis cues.
9. Murf AI generates natural voice audio.
10. Candidate gets audio playback + shareable link to send recruiters.

## 5) Practical 24-48 Hour Tech Stack
### Frontend
- HTML + CSS + Vanilla JavaScript (fast to build, low complexity)

### Backend
- Node.js + Express
- Multer for file uploads
- `pdf-parse` for PDF text extraction
- `mammoth` for DOCX extraction

### APIs
- Murf AI API for text-to-speech generation

### Storage
- Local file storage for uploaded resumes during hackathon demo
- Optional cloud upgrade: AWS S3 / Cloudinary

## 6) Innovative Feature: Job-Specific Voice Resume Customization
Users can paste any job description. EchoResume extracts role cues (leadership, data, frontend, backend, AI) and adapts narration emphasis accordingly.

Example:
- For a Product Analyst role, it emphasizes metrics, insights, and measurable outcomes.
- For an Engineering Lead role, it emphasizes ownership, architecture, and team leadership.

This makes each voice resume context-aware and tailored per application.

## 7) Hackathon Pitch (5-6 Lines)
Recruiters are overloaded with resumes, and great candidates are often skipped in seconds.
EchoResume turns static resumes into short AI voice portfolios recruiters can listen to instantly.
Using Murf AI, we generate human-like narration with customizable tone, language, and voice style.
Candidates can tailor each voice resume to a job description for higher relevance.
The result is faster screening, stronger candidate storytelling, and better hiring decisions.
EchoResume makes hiring more human, accessible, and efficient.

## 8) Beginner-Friendly Build Plan
- Day 1: upload flow + resume parsing + Murf API integration
- Day 2: voice controls + job-specific customization + polished UI + demo script

This project is intentionally simple in architecture, but high in perceived innovation.

## 9) Future Improvements
- LinkedIn profile import and auto-summary
- Multi-language translation + narration
- Recruiter dashboard with candidate playlists
- ATS integration and one-click application embeds
- AI script quality scoring (clarity, confidence, relevance)

## 10) Monetization Ideas
- Premium voice packs (exclusive Murf voice styles)
- Pay-per-export high-quality audio bundles
- Resume analytics subscription (listen count, completion rate, recruiter engagement)
- Recruiter tools subscription:
  - Team workspaces
  - Candidate tagging and comparison
  - Smart shortlisting based on voice portfolio insights

---

## Project Structure
```text
.
|-- .env.example
|-- package.json
|-- public
|   |-- app.js
|   |-- index.html
|   |-- styles.css
|   |-- audio
|   \-- uploads
\-- src
    |-- server.js
    |-- routes
    |   \-- resume.js
    |-- services
    |   \-- murfService.js
    \-- utils
        \-- resumeParser.js
```

## Run Locally
```bash
npm install
copy .env.example .env
# Add your Murf API key in .env
npm run dev
```

Open `http://localhost:4000`.

## API Endpoint
`POST /api/generate-voice-portfolio`

Form fields:
- `resume` (file)
- `candidateName`
- `targetRole`
- `yearsExperience`
- `highlights`
- `jobDescription`
- `tone`
- `gender`
- `language`

## Notes
- Murf API key is required to generate real audio.
- Uploaded files are limited to 5 MB.
- Supported formats: TXT, PDF, DOCX.
