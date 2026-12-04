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
const MAX_EMAIL_ATTACHMENT_BYTES = 18 * 1024 * 1024; // Gmail attachment limit (~25 MB; keep safe margin)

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
    const senderName = (payload.name || "Anonymous Student").toString().trim();
    const senderEmail = (payload.email || "Not provided").toString().trim();
    const topic = (payload.topic || "Share Notes / PYQs").toString().trim();
    const subjectInfo = (payload.subjectInfo || "Not specified").toString().trim();
    const driveLink = (payload.driveLink || "").toString().trim();
    const message = (payload.message || "").toString().trim();

    let savedFileUrl = "";
    let savedFileBlob = null;
    let savedFileName = "";

    if (payload.fileBase64 && payload.fileName) {
      const folder = getOrCreateNotesFolder_();
      const bytes = Utilities.base64Decode(payload.fileBase64);
      const mimeType = payload.mimeType || "application/pdf";
      const safeStamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMdd-HHmm");
      const cleanName = payload.fileName.replace(/[^\w.\-() ]+/g, "_");
      savedFileName = `${safeStamp}_${cleanName}`;

      savedFileBlob = Utilities.newBlob(bytes, mimeType, savedFileName);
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
