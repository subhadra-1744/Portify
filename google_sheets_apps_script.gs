// Paste this into Google Sheets -> Extensions -> Apps Script
// Then click Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone)
// Copy the Web App URL into portify-app/.env as:
// GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp (UTC)",
      "User ID",
      "Full Name",
      "Email / Gmail",
      "Auth Provider",
      "Action",
      "Login Count",
      "IP Address"
    ]);
  }
  var data = JSON.parse(e.postData.contents || "{}");
  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.user_id || "",
    data.full_name || "",
    data.email || "",
    data.auth_provider || "",
    data.action || "",
    data.login_count || "",
    data.ip_address || ""
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
