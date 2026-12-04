// Contact form: opens the visitor's email app with the message filled in.
// Change SHOP_EMAIL to the address that should receive enquiries.
var SHOP_EMAIL = 'hello@nabifashion.shop';
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.website && form.website.value) return;
    var d = new FormData(form);
    var body = 'Name: ' + d.get('name') + '\nEmail: ' + d.get('email') + '\nPhone: ' + (d.get('phone') || '') +
      '\nNewsletter: ' + (d.get('news') ? 'Yes' : 'No') + '\n\n' + d.get('message');
    location.href = 'mailto:' + SHOP_EMAIL + '?subject=' + encodeURIComponent('Website enquiry: ' + d.get('topic')) +
      '&body=' + encodeURIComponent(body);
    document.getElementById('sent').hidden = false;
  });
})();
