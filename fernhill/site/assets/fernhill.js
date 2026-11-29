// Language: German for German browsers, English for everyone else, and the
// button remembers a manual choice. Without JavaScript the pages stay English.
(function () {
  var root = document.documentElement;
  function stored() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }
  function set(lang) {
    root.lang = lang;
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
  }
  var lang = stored();
  if (lang !== 'de' && lang !== 'en') {
    lang = /^de\b/i.test(navigator.language || '') ? 'de' : 'en';
  }
  set(lang);

  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('.lang');
    if (!button) return;
    var next = root.lang === 'de' ? 'en' : 'de';
    set(next);
    try { localStorage.setItem('lang', next); } catch (e) { /* private window */ }
  });

  // <time data-days-ago="3"> gets the date of three days ago, so the status
  // page never looks abandoned.
  document.addEventListener('DOMContentLoaded', function () {
    var nodes = document.querySelectorAll('time[data-days-ago]');
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var date = new Date(Date.now() - Number(node.getAttribute('data-days-ago')) * 86400000);
      var locale = node.closest('[lang="de"]') ? 'de-DE' : 'en-GB';
      node.dateTime = date.toISOString().slice(0, 10);
      node.textContent = date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
    }
  });
})();
