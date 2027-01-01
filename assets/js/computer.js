// Download and Install: marks the visitor's computer, and offers phones a way to send the link on
(function () {
  var ua = navigator.userAgent;
  // iPads say they are Macs
  var handheld = /Android|iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (handheld) {
    document.documentElement.classList.add('handheld');
    if (navigator.share) {
      document.getElementById('send').addEventListener('click', function (event) {
        event.preventDefault();
        navigator.share({ title: 'JLR', url: location.origin + location.pathname }).catch(function () { });
      });
    }
    return;
  }
  var computer = /Windows/.test(ua) ? 'windows' : /Macintosh/.test(ua) ? 'mac' : /Linux/.test(ua) ? 'steam-deck' : null;
  var card = computer && document.querySelector('[data-computer="' + computer + '"]');
  if (card) card.classList.add('yours');
})();
