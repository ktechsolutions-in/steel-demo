(function () {
  var form = document.querySelector('.frm');
  if (!form) return;
  var btn = form.querySelector('.frm-send');
  if (!btn) return;
  var label = btn.textContent;

  var note = document.createElement('p');
  note.className = 'frm-note';
  note.setAttribute('role', 'status');
  note.hidden = true;
  form.insertBefore(note, btn);

  var sayTimer = 0;
  function say(text, bad) {
    clearTimeout(sayTimer);
    note.classList.toggle('is-bad', !!bad);
    note.setAttribute('role', bad ? 'alert' : 'status');
    note.textContent = '';
    note.hidden = false;
    sayTimer = setTimeout(function () { note.textContent = text; }, 60);
  }

  form.addEventListener('input', function (e) {
    if (e.target && e.target.removeAttribute) e.target.removeAttribute('aria-invalid');
  });

  function enquiry() {
    var fd = new FormData(form);
    var first = String(fd.get('first-name') || '').trim();
    var last = String(fd.get('last-name') || '').trim();
    var phoneCode = String(fd.get('phone-code') || '').trim();
    var lines = ['Hello Steel Demo, I would like a quote.'];
    var name = [first, last].filter(Boolean).join(' ');
    if (name) lines.push('Name: ' + name);
    [['email', 'Email'], ['phone', 'Phone'], ['company', 'Company'], ['location', 'Location'], ['product', 'Product'], ['message', 'Message']].forEach(function (row) {
      var v = String(fd.get(row[0]) || '').trim();
      if (!v) return;
      if (row[0] === 'phone' && phoneCode) v = phoneCode + ' ' + v;
      lines.push(row[1] + ': ' + v);
    });
    return lines.join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    var url = 'https://wa.me/919825794375?text=' + encodeURIComponent(enquiry());
    btn.disabled = true;
    btn.textContent = 'OPENING WHATSAPP';
    note.hidden = true;

    var win = null;
    try { win = window.open(url, '_blank'); } catch (err) { win = null; }
    if (win) { try { win.opener = null; } catch (err) {} }

    btn.disabled = false;
    btn.textContent = label;

    if (win) {
      say('Demo enquiry ready: WhatsApp is opening in a new tab — press Send there to reach us at +91 98257 94375. You can also email demo@example.com.', false);
      return;
    }

    clearTimeout(sayTimer);
    note.classList.remove('is-bad');
    note.setAttribute('role', 'status');
    note.hidden = false;
    note.textContent = '';
    sayTimer = setTimeout(function () {
      note.textContent = 'Demo enquiry ready. ';
      var a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Open WhatsApp';
      note.appendChild(a);
      note.appendChild(document.createTextNode(' to send it, or email demo@example.com.'));
    }, 60);
  });
})();
