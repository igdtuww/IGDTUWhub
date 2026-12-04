/**
 * IGDTUWHub — Google Apps Script Web App for Notes & PYQ PDF Submissions
 *
 * Setup:
 * 1. Go to https://script.google.com under your IGDTUWHub Google account.
 * 2. Create a New Project and paste this file into Code.gs.
 * 3. Deploy -> New deployment -> Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Authorize Drive + Email permissions, copy the Web App URL (.../exec),
 *    and paste it into NOTES_UPLOAD_SCRIPT_URL in script.js.
 */

const FOLDER_NAME = "IGDTUWHub Submitted Notes";
const MAX_FILE_BYTES = 15 * 1024 * 1024;
const MAX_EMAIL_ATTACHMENT_BYTES = 15 * 1024 * 1024; // Safe under Gmail's 25 MB limit
const MAX_UPLOADS_PER_HOUR = 20;
const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx", "ppt", "pptx", "zip", "png", "jpg", "jpeg"];

function truncate_(value, maxLen) {
  return (value || "").toString().trim().slice(0, maxLen);
}

function getFileExtension_(fileName) {
  const name = (fileName || "").toString().trim().toLowerCase();
  const dotIdx = name.lastIndexOf(".");
  return dotIdx > 0 && dotIdx < name.length - 1 ? name.slice(dotIdx + 1) : "";
}

function isRateLimited_() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(3000)) return false;
  try {
    const cache = CacheService.getScriptCache();
    const hourKey = "uploads_" + Utilities.formatDate(new Date(), "UTC", "yyyyMMddHH");
    const count = parseInt(cache.get(hourKey) || "0", 10);
    if (count >= MAX_UPLOADS_PER_HOUR) return true;
    cache.put(hourKey, String(count + 1), 3600);
    return false;
  } finally {
    lock.releaseLock();
  }
}

function getOrCreateNotesFolder_() {
  const folders = DriveApp.getFoldersByName(FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(FOLDER_NAME);
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: "Empty request body." });
    }

    const payload = JSON.parse(e.postData.contents);
    if (!payload || typeof payload !== "object" || payload.botcheck === true) {
      return jsonResponse_({ ok: false, error: "Submission rejected." });
    }

    const senderName = truncate_(payload.name, 100) || "Anonymous Student";
    const senderEmail = truncate_(payload.email, 150) || "Not provided";
    const topic = truncate_(payload.topic, 80) || "Share Notes / PYQs";
    const subjectInfo = truncate_(payload.subjectInfo, 200) || "Not specified";
    const driveLink = truncate_(payload.driveLink, 500);
    const message = truncate_(payload.message, 1000);
    const hasFile = Boolean(payload.fileBase64 || payload.fileName);

    if (!message && !driveLink && !hasFile) {
      return jsonResponse_({ ok: false, error: "Empty submission." });
    }

    if (driveLink && !/^https:\/\//i.test(driveLink)) {
      return jsonResponse_({ ok: false, error: "Drive link must start with https://" });
    }

    let fileBytes = null;
    let fileMimeType = "application/pdf";
    let cleanFileName = "";

    if (hasFile) {
      if (typeof payload.fileBase64 !== "string" || typeof payload.fileName !== "string") {
        return jsonResponse_({ ok: false, error: "Invalid file payload." });
      }
      const ext = getFileExtension_(payload.fileName);
      if (ALLOWED_EXTENSIONS.indexOf(ext) === -1) {
        return jsonResponse_({
          ok: false,
          error: "File type not allowed. Allowed: PDF, DOC, DOCX, PPT, PPTX, ZIP, PNG, JPG.",
        });
      }
      if (payload.fileBase64.length > MAX_FILE_BYTES * 1.45) {
        return jsonResponse_({ ok: false, error: "File exceeds 15 MB limit." });
      }
      fileBytes = Utilities.base64Decode(payload.fileBase64);
      if (!fileBytes.length || fileBytes.length > MAX_FILE_BYTES) {
        return jsonResponse_({ ok: false, error: "File must be between 1 byte and 15 MB." });
      }
      fileMimeType = truncate_(payload.mimeType, 120) || "application/pdf";
      cleanFileName = truncate_(payload.fileName, 120).replace(/[^\w.\-() ]+/g, "_");
    }

    if (isRateLimited_()) {
      return jsonResponse_({
        ok: false,
        error: "Hourly upload limit reached. Please try again later or share a Google Drive link.",
      });
    }

    let savedFileUrl = "";
    let savedFileBlob = null;
    let savedFileName = "";

    if (fileBytes) {
      const folder = getOrCreateNotesFolder_();
      const safeStamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMdd-HHmm");
      savedFileName = `${safeStamp}_${cleanFileName}`;

      savedFileBlob = Utilities.newBlob(fileBytes, fileMimeType, savedFileName);
      const createdFile = folder.createFile(savedFileBlob);
      createdFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      savedFileUrl = createdFile.getUrl();
    }

    const recipient = Session.getEffectiveUser().getEmail();
    const emailSubject = `[IGDTUWHub] ${topic}: ${subjectInfo || senderName}`;

    const lines = [
      "New submission received on IGDTUWHub:",
      "",
      `Topic: ${topic}`,
      `Name: ${senderName}`,
      `Email: ${senderEmail}`,
      `Subject / Branch / Sem: ${subjectInfo}`,
    ];
    if (driveLink) lines.push(`Shared Drive Link: ${driveLink}`);
    if (savedFileUrl) lines.push(`Saved PDF/File in Drive: ${savedFileUrl}`);
    if (message) lines.push("", "Message:", message);

    const emailOptions = {};
    if (senderEmail && senderEmail.indexOf("@") !== -1) {
      emailOptions.replyTo = senderEmail;
    }
    if (savedFileBlob && savedFileBlob.getBytes().length <= MAX_EMAIL_ATTACHMENT_BYTES) {
      emailOptions.attachments = [savedFileBlob];
    }

    MailApp.sendEmail(recipient, emailSubject, lines.join("\n"), emailOptions);

    return jsonResponse_({
      ok: true,
      fileUrl: savedFileUrl,
      fileName: savedFileName,
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : "Server error while saving submission.",
    });
  }
}

function doGet() {
  return jsonResponse_({ ok: true, status: "IGDTUWHub Notes Upload Endpoint Active" });
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
