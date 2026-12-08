// Video Tracker API (Google Apps Script)
// Usage: <web app URL>?code=VID-XXXXXX
// Returns one client's project as a list of stages in JSON, or {"found":false}.

function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  const searchCode = e.parameter.code;

  for (let i = 1; i < data.length; i++) {
    const val = data[i][0];
    if (val === searchCode) {
      const row = data[i];
      const result = {
        found: true,
        code: row[0],
        client: row[1],
        project: row[2],
        // A LIST of stages — each one is an object with the same keys.
        // To add a stage later (e.g. Editing), just add another { } here.
        stages: [
          { name: "Shoot",    date: formatDate(row[4]), time: "", note: "",     status: row[3] },
          { name: "Delivery", date: formatDate(row[5]), time: "", note: row[6], status: row[7] }
        ]
      };
      return ContentService
        .createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }

  const result = {
    found: false
  };
  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

// Helper: turns a sheet date into plain "yyyy-MM-dd" text in the sheet's time zone.
// Non-date values (like empty cells) are returned unchanged.
function formatDate(value) {
  if (Object.prototype.toString.call(value) === "[object Date]") {
    const tz = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone();
    return Utilities.formatDate(value, tz, "yyyy-MM-dd");
  }
  return value;
}
