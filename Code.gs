// Google Apps Script: receives data from the ESP32 and adds one row per reading.
// Row 1 of your sheet must be: Time | Left | Centre | Right | Middle | Bottom
function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var p = e.parameter;
  sheet.appendRow([new Date(), Number(p.left), Number(p.centre), Number(p.right),
                   Number(p.middle), Number(p.bottom)]);
  return ContentService.createTextOutput("OK");
}
