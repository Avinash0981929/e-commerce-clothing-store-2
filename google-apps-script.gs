/* Elegant Threads form receiver
 * 1. Create a Google Sheet, then open Extensions > Apps Script.
 * 2. Paste this file, update OWNER_EMAIL, and Deploy > New deployment > Web app.
 * 3. Set "Who has access" to Anyone and paste the deployment URL into GOOGLE_SCRIPT_URL in app.js.
 */
const OWNER_EMAIL = 'owner@example.com';

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([
    new Date(), data.customerName || '', data.phone || '', data.whatsapp || '',
    data.email || '', data.address || '', data.city || '', data.state || '',
    data.pin || '', data.products || '', data.notes || '', data.contactTime || ''
  ]);
  MailApp.sendEmail({
    to: OWNER_EMAIL,
    subject: 'New Elegant Threads enquiry — ' + (data.customerName || 'Customer'),
    body: Object.keys(data).map(key => key + ': ' + data[key]).join('\n')
  });
  return ContentService.createTextOutput(JSON.stringify({ok:true}))
    .setMimeType(ContentService.MimeType.JSON);
}
