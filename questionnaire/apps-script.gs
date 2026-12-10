/**
 * MyInsure prototype questionnaire: receives answers from the prototype and adds one row per response.
 *
 * Setup (once):
 *   1. Create a Google Sheet. Extensions > Apps Script. Replace the code with this file. Save.
 *   2. Choose the function "setup" in the toolbar and press Run. Allow access when asked.
 *   3. Deploy > New deployment > type "Web app".
 *      Execute as: Me.  Who has access: Anyone.  Deploy.
 *   4. Copy the Web app URL (it ends in /exec) and send it to Claude so the prototype can post to it.
 *
 * Scores: -2 = Prototype 1 much better, -1 = Prototype 1 better, 0 = About the same,
 *         +1 = Prototype 2 better, +2 = Prototype 2 much better.
 * Only a participant code is stored, never a name.
 */
const SHEET_NAME = 'Responses';
const CRITERIA = [
  'Finding a policy',
  "Telling a policy's status at a glance",
  "Getting into a policy's details",
  'Understanding payments and renewal',
  'Overall look and feel'
];
const HEADERS = ['Received', 'Participant code', ...CRITERIA, 'Average', 'Submitted from'];

function setup() {
  const sh = sheet_();
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  sh.setFrozenRows(1);
  sh.getRange(1, 3).setNote('Scores: -2 = Prototype 1 much better, 0 = About the same, +2 = Prototype 2 much better');
  sh.getRange('A:A').setNumberFormat('dd mmm yyyy hh:mm');
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const a = Array.isArray(d.answers) ? d.answers.map(Number) : [];
    if (a.length !== CRITERIA.length || a.some(v => [-2, -1, 0, 1, 2].indexOf(v) < 0)) {
      return json_({ ok: false, error: 'Invalid answers' });
    }
    // Letters, digits, spaces and hyphens only, so nothing can run as a formula.
    const code = String(d.code || '').replace(/[^A-Za-z0-9 -]/g, '').slice(0, 12) || 'No code';
    const from = String(d.source || '').replace(/[^A-Za-z0-9.:-]/g, '').slice(0, 60);
    const avg = Math.round(a.reduce((s, v) => s + v, 0) / a.length * 10) / 10;
    const sh = sheet_();
    if (sh.getLastRow() === 0) setup();
    sh.appendRow([new Date(), code].concat(a, [avg, from]));
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: 'Could not read the response' });
  } finally {
    lock.releaseLock();
  }
}

// Visiting the URL in a browser shows that the endpoint is live.
function doGet() {
  return json_({ ok: true, message: 'Questionnaire endpoint is running' });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
