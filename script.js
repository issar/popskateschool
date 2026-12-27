var WEBHOOK_URL = 'https://hook.eu2.make.com/5mvelr1e73kec6h6y1v8rotllhumx11v';

function openPopup() {
  document.getElementById('popup').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePopup() {
  document.getElementById('popup').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('popup').addEventListener('click', function(e) {
  if (e.target === this) closePopup();
});

function showFormError(form, message) {
  var error = document.createElement('p');
  error.className = 'form-error';
  error.setAttribute('role', 'alert');
  error.textContent = message;
  form.appendChild(error);
}

document.getElementById('popup-form').addEventListener('submit', function(e) {
  e.preventDefault();
  var form = this;
  var btn = form.querySelector('.btn-submit');
  var btnText = btn.textContent;
  var oldError = form.querySelector('.form-error');
  var name    = document.getElementById('field-name').value;
  var phone   = document.getElementById('field-phone').value;
  var email   = document.getElementById('field-email').value;
  var consent = document.getElementById('field-consent').checked ? 'כן' : 'לא';

  if (oldError) oldError.remove();
  btn.textContent = '...שולח';
  btn.disabled = true;

  fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type:    'lead',
      name:    name,
      phone:   phone,
      email:   email,
      consent: consent,
      date:    new Date().toLocaleString('he-IL', { dateStyle: 'short', timeStyle: 'short' })
    })
  })
  .then(function(response) {
    if (!response.ok) throw new Error('Webhook returned ' + response.status);
  })
  .then(function() {
    if (typeof fbq !== 'undefined') fbq('track', 'Lead');
    btn.textContent = '✓ נשלח!';
    btn.classList.add('success');
    setTimeout(function() {
      window.location.href = 'thank-you.html?name=' + encodeURIComponent(name)
        + '&phone=' + encodeURIComponent(phone)
        + '&email=' + encodeURIComponent(email);
    }, 700);
  }, function() {
    btn.textContent = btnText;
    btn.disabled = false;
    showFormError(form, 'השליחה לא הצליחה. בדקו את החיבור לאינטרנט ונסו שוב.');
  });
});
