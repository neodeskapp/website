// <time data-days-ago="3"> gets the date of three days ago, so the status
// page never looks abandoned.
document.addEventListener('DOMContentLoaded', function () {
  var nodes = document.querySelectorAll('time[data-days-ago]');
  for (var i = 0; i < nodes.length; i++) {
    var node = nodes[i];
    var date = new Date(Date.now() - Number(node.getAttribute('data-days-ago')) * 86400000);
    node.dateTime = date.toISOString().slice(0, 10);
    node.textContent = date.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  }
});
