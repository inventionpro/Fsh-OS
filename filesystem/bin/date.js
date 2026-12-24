let now = new Date();
let date = `${new Intl.DateTimeFormat(navigator.language,{weekday:'short'}).format(now)} ${new Intl.DateTimeFormat(navigator.language,{month:'short'}).format(now)} ${now.getDate()} ${now.getHours()>12?now.getHours()%12:now.getHours()}:${now.getMinutes()}:${now.getSeconds()} ${now.getHours()>12?'PM':'AM'} CET ${now.getFullYear()}`;
window.consoleOut(date);
return [0, date];