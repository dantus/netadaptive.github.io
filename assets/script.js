// scroll-spy: highlight active nav link
document.addEventListener('DOMContentLoaded', function () {
  var links = document.querySelectorAll('.nav-link');
  var sections = Array.prototype.map.call(links, function (l) {
    return document.querySelector(l.getAttribute('href'));
  });
  function onScroll() {
    var pos = window.scrollY + 100;
    var current = 0;
    sections.forEach(function (s, i) {
      if (s && s.offsetTop <= pos) current = i;
    });
    links.forEach(function (l, i) {
      l.style.color = i === current ? '#00684a' : '#3d4f5b';
    });
  }
  window.addEventListener('scroll', onScroll);
  onScroll();
});
