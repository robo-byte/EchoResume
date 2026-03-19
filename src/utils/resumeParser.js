const fs = require("fs/promises");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

async function parseResumeFile(filePath, mimeType) {
  if (mimeType === "text/plain") {
    return fs.readFile(filePath, "utf-8");
  }

  if (mimeType === "application/pdf") {
    const buffer = await fs.readFile(filePath);
    const result = await pdfParse(buffer);
    return result.text || "";
  }

  if (
    mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    filePath.endsWith(".docx")
  ) {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value || "";
  }

  throw new Error("Unsupported file type. Upload TXT, PDF, or DOCX.");
}

module.exports = {
  parseResumeFile
};
