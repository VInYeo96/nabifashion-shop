(function () {
  var buttons = document.querySelectorAll('[data-filter]');
  var items = document.querySelectorAll('.product[data-category]');
  var count = document.getElementById('count');
  function apply(cat) {
    var n = 0;
    items.forEach(function (el) {
      var show = cat === 'all' || el.getAttribute('data-category') === cat;
      el.hidden = !show;
      if (show) n++;
    });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === cat)); });
    count.textContent = n + ' pieces';
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); }); });
  var h = location.hash.toLowerCase();
  if (h === '#bags') apply('Bag'); else if (h === '#clothing') apply('Clothing');
})();
