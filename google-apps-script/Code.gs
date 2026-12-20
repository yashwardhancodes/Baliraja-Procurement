/**
 * Baliraja Farm Fresh — supplier sheet → Google Sheet (no backend server needed).
 *
 * Setup:
 * 1. Create a Google Sheet. Extensions > Apps Script. Paste this file. Save.
 * 2. Deploy > New deployment > type "Web app".
 *      Execute as: Me
 *      Who has access: Anyone
 * 3. Copy the web app URL (ends in /exec).
 * 4. In public/config.js set: appsScriptUrl: "<that URL>"
 * 5. Host the public/ folder anywhere static (Render Static Site, Netlify, GitHub Pages).
 * Each submission becomes one row: vegetables in the "Submissions" tab, spices in "Spice submissions".
 * Headers are created automatically.
 */

const SHEET_NAMES = { veg: "Submissions", spices: "Spice submissions" };
const REQUIRED = ["product", "supplier", "mobile", "employee_name", "entry_date"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    const sheetName = SHEET_NAMES[data.form] || SHEET_NAMES.veg;
    delete data.form;
    for (const k of REQUIRED) if (!data[k]) return json({ ok: false, error: "Missing " + k });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);

    let headers = sh.getLastRow() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    if (!headers.length) headers = ["submitted_at"];
    // Add any new field names as new columns, so the sheet follows fields.js.
    Object.keys(data).forEach(k => { if (!headers.includes(k)) headers.push(k); });
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
    sh.setFrozenRows(1);

    const row = headers.map(h => {
      if (h === "submitted_at") return new Date();
      const v = data[h];
      if (Array.isArray(v)) return v.join(", ");
      if (v === true) return "Yes";
      if (v === false || v === null || v === undefined) return "";
      // Stop values starting with = + - @ being run as formulas.
      return typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v;
    });
    sh.appendRow(row);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
