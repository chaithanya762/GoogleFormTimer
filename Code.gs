var FORM_ID = '1hbMtQ4FKL2pIFAt5PucCAvJ4VULwajprZoJU5445-iM';
var DURATION_MINUTES = 5;

function openForm() {
  var form = FormApp.openById(FORM_ID);
  form.setAcceptingResponses(true);
  form.setCustomClosedFormMessage("Time is up! The form has closed.");

  var closeTime = new Date(new Date().getTime() + DURATION_MINUTES * 60 * 1000);
  PropertiesService.getScriptProperties().setProperty('closeTime', closeTime.toISOString());

  ScriptApp.getProjectTriggers().forEach(function(trigger) {
    if (trigger.getHandlerFunction() === 'closeForm') {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  ScriptApp.newTrigger('closeForm')
    .timeBased()
    .at(closeTime)
    .create();

  Logger.log('Form opened. Will close at: ' + closeTime);
}

function closeForm() {
  var form = FormApp.openById(FORM_ID);
  form.setAcceptingResponses(false);
  form.setCustomClosedFormMessage("Time is up! The form has closed.");

  ScriptApp.getProjectTriggers().forEach(function(trigger) {
    if (trigger.getHandlerFunction() === 'closeForm') {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  Logger.log('Form closed at: ' + new Date());
}

function getTimeRemaining() {
  var stored = PropertiesService.getScriptProperties().getProperty('closeTime');
  Logger.log('Stored closeTime: ' + stored);
  if (!stored) return -1;
  var remaining = new Date(stored) - new Date();
  Logger.log('Remaining ms: ' + remaining);
  return remaining;
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Simple General Knowledge Quiz')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function forceReset() {
  PropertiesService.getScriptProperties().deleteAllProperties();
  Logger.log('All properties cleared: ' + JSON.stringify(PropertiesService.getScriptProperties().getProperties()));
}
