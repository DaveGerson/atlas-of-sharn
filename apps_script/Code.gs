/**
 * Google Apps Script Web App host for Atlas of Sharn — City of Towers.
 * Enables 100% Google-native hosting & embedding directly inside Google Sites.
 */
function doGet(e) {
  var template = HtmlService.createTemplateFromFile('Index');
  var output = template.evaluate()
    .setTitle('Atlas of Sharn — City of Towers')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  return output;
}
