(function () {
  'use strict';

  var PINNED = [
    ['India', 'IN', '91'],
    ['United States', 'US', '1'],
    ['United Kingdom', 'GB', '44'],
    ['Germany', 'DE', '49'],
    ['Italy', 'IT', '39'],
    ['Netherlands', 'NL', '31'],
    ['United Arab Emirates', 'AE', '971'],
  ];

  var REST = [
    ['Afghanistan', 'AF', '93'], ['Aland Islands', 'AX', '358'], ['Albania', 'AL', '355'],
    ['Algeria', 'DZ', '213'],
    ['American Samoa', 'AS', '1684'], ['Andorra', 'AD', '376'], ['Angola', 'AO', '244'],
    ['Anguilla', 'AI', '1264'], ['Antigua and Barbuda', 'AG', '1268'], ['Argentina', 'AR', '54'],
    ['Armenia', 'AM', '374'], ['Aruba', 'AW', '297'], ['Australia', 'AU', '61'],
    ['Austria', 'AT', '43'], ['Azerbaijan', 'AZ', '994'], ['Bahamas', 'BS', '1242'],
    ['Bahrain', 'BH', '973'], ['Bangladesh', 'BD', '880'], ['Barbados', 'BB', '1246'],
    ['Belarus', 'BY', '375'], ['Belgium', 'BE', '32'], ['Belize', 'BZ', '501'],
    ['Benin', 'BJ', '229'], ['Bermuda', 'BM', '1441'], ['Bhutan', 'BT', '975'],
    ['Bolivia', 'BO', '591'], ['Bosnia and Herzegovina', 'BA', '387'], ['Botswana', 'BW', '267'],
    ['Brazil', 'BR', '55'], ['British Indian Ocean Territory', 'IO', '246'],
    ['British Virgin Islands', 'VG', '1284'], ['Brunei', 'BN', '673'],
    ['Bulgaria', 'BG', '359'], ['Burkina Faso', 'BF', '226'], ['Burundi', 'BI', '257'],
    ['Cambodia', 'KH', '855'], ['Cameroon', 'CM', '237'], ['Canada', 'CA', '1'],
    ['Cape Verde', 'CV', '238'], ['Caribbean Netherlands', 'BQ', '599'],
    ['Cayman Islands', 'KY', '1345'],
    ['Central African Republic', 'CF', '236'], ['Chad', 'TD', '235'], ['Chile', 'CL', '56'],
    ['China', 'CN', '86'], ['Christmas Island', 'CX', '61'], ['Cocos Islands', 'CC', '61'],
    ['Colombia', 'CO', '57'], ['Comoros', 'KM', '269'],
    ['Congo', 'CG', '242'], ['Congo, DR', 'CD', '243'], ['Cook Islands', 'CK', '682'],
    ['Costa Rica', 'CR', '506'], ["Cote d'Ivoire", 'CI', '225'], ['Croatia', 'HR', '385'],
    ['Cuba', 'CU', '53'], ['Curacao', 'CW', '599'], ['Cyprus', 'CY', '357'],
    ['Czech Republic', 'CZ', '420'], ['Denmark', 'DK', '45'], ['Djibouti', 'DJ', '253'],
    ['Dominica', 'DM', '1767'], ['Dominican Republic', 'DO', '1809'], ['Ecuador', 'EC', '593'],
    ['Egypt', 'EG', '20'], ['El Salvador', 'SV', '503'], ['Equatorial Guinea', 'GQ', '240'],
    ['Eritrea', 'ER', '291'], ['Estonia', 'EE', '372'], ['Eswatini', 'SZ', '268'],
    ['Ethiopia', 'ET', '251'], ['Falkland Islands', 'FK', '500'],
    ['Faroe Islands', 'FO', '298'], ['Fiji', 'FJ', '679'],
    ['Finland', 'FI', '358'], ['France', 'FR', '33'], ['French Guiana', 'GF', '594'],
    ['French Polynesia', 'PF', '689'], ['Gabon', 'GA', '241'], ['Gambia', 'GM', '220'],
    ['Georgia', 'GE', '995'], ['Ghana', 'GH', '233'], ['Gibraltar', 'GI', '350'],
    ['Greece', 'GR', '30'], ['Greenland', 'GL', '299'], ['Grenada', 'GD', '1473'],
    ['Guadeloupe', 'GP', '590'], ['Guam', 'GU', '1671'], ['Guatemala', 'GT', '502'],
    ['Guernsey', 'GG', '44'], ['Guinea', 'GN', '224'], ['Guinea-Bissau', 'GW', '245'],
    ['Guyana', 'GY', '592'], ['Haiti', 'HT', '509'], ['Honduras', 'HN', '504'],
    ['Hong Kong', 'HK', '852'], ['Hungary', 'HU', '36'], ['Iceland', 'IS', '354'],
    ['Indonesia', 'ID', '62'], ['Iran', 'IR', '98'], ['Iraq', 'IQ', '964'],
    ['Ireland', 'IE', '353'], ['Isle of Man', 'IM', '44'], ['Israel', 'IL', '972'],
    ['Jamaica', 'JM', '1876'], ['Japan', 'JP', '81'], ['Jersey', 'JE', '44'],
    ['Jordan', 'JO', '962'], ['Kazakhstan', 'KZ', '7'], ['Kenya', 'KE', '254'],
    ['Kiribati', 'KI', '686'], ['Kosovo', 'XK', '383'], ['Kuwait', 'KW', '965'],
    ['Kyrgyzstan', 'KG', '996'], ['Laos', 'LA', '856'], ['Latvia', 'LV', '371'],
    ['Lebanon', 'LB', '961'], ['Lesotho', 'LS', '266'], ['Liberia', 'LR', '231'],
    ['Libya', 'LY', '218'], ['Liechtenstein', 'LI', '423'], ['Lithuania', 'LT', '370'],
    ['Luxembourg', 'LU', '352'], ['Macau', 'MO', '853'], ['Madagascar', 'MG', '261'],
    ['Malawi', 'MW', '265'], ['Malaysia', 'MY', '60'], ['Maldives', 'MV', '960'],
    ['Mali', 'ML', '223'], ['Malta', 'MT', '356'], ['Marshall Islands', 'MH', '692'],
    ['Martinique', 'MQ', '596'], ['Mauritania', 'MR', '222'], ['Mauritius', 'MU', '230'],
    ['Mayotte', 'YT', '262'], ['Mexico', 'MX', '52'], ['Micronesia', 'FM', '691'], ['Moldova', 'MD', '373'],
    ['Monaco', 'MC', '377'], ['Mongolia', 'MN', '976'], ['Montenegro', 'ME', '382'],
    ['Montserrat', 'MS', '1664'], ['Morocco', 'MA', '212'], ['Mozambique', 'MZ', '258'],
    ['Myanmar', 'MM', '95'], ['Namibia', 'NA', '264'], ['Nauru', 'NR', '674'],
    ['Nepal', 'NP', '977'], ['New Caledonia', 'NC', '687'], ['New Zealand', 'NZ', '64'],
    ['Nicaragua', 'NI', '505'], ['Niger', 'NE', '227'], ['Nigeria', 'NG', '234'],
    ['Niue', 'NU', '683'], ['Norfolk Island', 'NF', '672'],
    ['North Korea', 'KP', '850'], ['North Macedonia', 'MK', '389'],
    ['Northern Mariana Islands', 'MP', '1670'], ['Norway', 'NO', '47'], ['Oman', 'OM', '968'],
    ['Pakistan', 'PK', '92'], ['Palau', 'PW', '680'], ['Palestine', 'PS', '970'],
    ['Panama', 'PA', '507'], ['Papua New Guinea', 'PG', '675'], ['Paraguay', 'PY', '595'],
    ['Peru', 'PE', '51'], ['Philippines', 'PH', '63'], ['Poland', 'PL', '48'],
    ['Portugal', 'PT', '351'], ['Puerto Rico', 'PR', '1787'], ['Qatar', 'QA', '974'],
    ['Reunion', 'RE', '262'], ['Romania', 'RO', '40'], ['Russia', 'RU', '7'],
    ['Rwanda', 'RW', '250'], ['Saint Barthelemy', 'BL', '590'],
    ['Saint Helena', 'SH', '290'], ['Saint Kitts and Nevis', 'KN', '1869'],
    ['Saint Lucia', 'LC', '1758'], ['Saint Martin', 'MF', '590'],
    ['Saint Pierre and Miquelon', 'PM', '508'],
    ['Saint Vincent and the Grenadines', 'VC', '1784'],
    ['Samoa', 'WS', '685'], ['San Marino', 'SM', '378'],
    ['Sao Tome and Principe', 'ST', '239'], ['Saudi Arabia', 'SA', '966'],
    ['Senegal', 'SN', '221'], ['Serbia', 'RS', '381'], ['Seychelles', 'SC', '248'],
    ['Sierra Leone', 'SL', '232'], ['Singapore', 'SG', '65'], ['Sint Maarten', 'SX', '1721'],
    ['Slovakia', 'SK', '421'],
    ['Slovenia', 'SI', '386'], ['Solomon Islands', 'SB', '677'], ['Somalia', 'SO', '252'],
    ['South Africa', 'ZA', '27'], ['South Korea', 'KR', '82'], ['South Sudan', 'SS', '211'],
    ['Spain', 'ES', '34'], ['Sri Lanka', 'LK', '94'], ['Sudan', 'SD', '249'],
    ['Suriname', 'SR', '597'], ['Sweden', 'SE', '46'], ['Switzerland', 'CH', '41'],
    ['Syria', 'SY', '963'], ['Taiwan', 'TW', '886'], ['Tajikistan', 'TJ', '992'],
    ['Tanzania', 'TZ', '255'], ['Thailand', 'TH', '66'], ['Timor-Leste', 'TL', '670'],
    ['Togo', 'TG', '228'], ['Tokelau', 'TK', '690'], ['Tonga', 'TO', '676'],
    ['Trinidad and Tobago', 'TT', '1868'],
    ['Tunisia', 'TN', '216'], ['Turkey', 'TR', '90'], ['Turkmenistan', 'TM', '993'],
    ['Turks and Caicos Islands', 'TC', '1649'], ['Tuvalu', 'TV', '688'],
    ['U.S. Virgin Islands', 'VI', '1340'], ['Uganda', 'UG', '256'], ['Ukraine', 'UA', '380'],
    ['Uruguay', 'UY', '598'], ['Uzbekistan', 'UZ', '998'], ['Vanuatu', 'VU', '678'],
    ['Vatican City', 'VA', '379'], ['Venezuela', 'VE', '58'], ['Vietnam', 'VN', '84'],
    ['Wallis and Futuna', 'WF', '681'], ['Western Sahara', 'EH', '212'],
    ['Yemen', 'YE', '967'], ['Zambia', 'ZM', '260'], ['Zimbabwe', 'ZW', '263'],
  ];

  var ALL = PINNED.concat(REST);

  var BY_DIAL = {};
  ALL.forEach(function (c) { if (!BY_DIAL[c[2]]) BY_DIAL[c[2]] = c; });
  [['7', 'RU'], ['358', 'FI'], ['599', 'CW'], ['262', 'RE']].forEach(function (p) {
    ALL.forEach(function (c) { if (c[1] === p[1]) BY_DIAL[p[0]] = c; });
  });

  var input = document.getElementById('phone');
  var form = document.querySelector('.frm');
  if (!input || !form) return;

  input.maxLength = 40;

  var current = PINNED[0];

  var wrap = document.createElement('div');
  wrap.className = 'tel';
  input.parentNode.insertBefore(wrap, input);

  var cc = document.createElement('button');
  cc.type = 'button';
  cc.className = 'tel-cc';
  cc.setAttribute('aria-haspopup', 'listbox');
  cc.setAttribute('aria-expanded', 'false');
  cc.innerHTML = '<span class="tel-cc-code"></span>'
    + '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  var hidden = document.createElement('input');
  hidden.type = 'hidden';
  hidden.name = 'phone-code';

  wrap.appendChild(cc);
  wrap.appendChild(input);
  wrap.appendChild(hidden);

  var panel = document.createElement('div');
  panel.className = 'tel-panel';
  panel.hidden = true;

  var search = document.createElement('input');
  search.type = 'text';
  search.className = 'tel-search';
  search.placeholder = 'Search country or code';
  search.setAttribute('aria-label', 'Search country or code');
  search.autocomplete = 'off';
  search.spellcheck = false;

  var list = document.createElement('ul');
  list.className = 'tel-list';
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', 'Country code');

  var listBuilt = false;
  function buildList() {
    if (listBuilt) return;
    listBuilt = true;
    ALL.forEach(function (c, i) {
      var li = document.createElement('li');
      li.setAttribute('role', 'option');
      li.tabIndex = -1;
      li.dataset.i = i;
      if (i === PINNED.length) li.className = 'tel-first';
      li.innerHTML = '<span class="tel-name"></span><span class="tel-dial"></span>';
      li.firstChild.textContent = c[0];
      li.lastChild.textContent = '+' + c[2];
      list.appendChild(li);
    });
    mark();
  }

  panel.appendChild(search);
  panel.appendChild(list);
  wrap.appendChild(panel);

  function mark() {
    Array.prototype.forEach.call(list.children, function (li) {
      li.setAttribute('aria-selected', ALL[+li.dataset.i] === current ? 'true' : 'false');
    });
  }

  function setCountry(c, pulse) {
    current = c;
    cc.querySelector('.tel-cc-code').textContent = '+' + c[2];
    cc.title = c[0] + ' +' + c[2];
    cc.setAttribute('aria-label', 'Country code: ' + c[0] + ', +' + c[2]);
    hidden.value = '+' + c[2];
    mark();
    if (pulse) {
      cc.classList.remove('flip');
      void cc.offsetWidth;
      cc.classList.add('flip');
    }
    validate();
  }

  var openState = false;

  function open() {
    if (openState) return;
    openState = true;
    buildList();
    panel.hidden = false;
    cc.setAttribute('aria-expanded', 'true');
    search.value = '';
    filter('');
    var sel = list.querySelector('[aria-selected="true"]');
    if (sel) list.scrollTop = sel.offsetTop - (list.clientHeight - sel.offsetHeight) / 2;
    if (window.matchMedia('(hover: hover)').matches) search.focus();
    document.addEventListener('pointerdown', away, true);
    document.addEventListener('keydown', escOnly, true);
    wrap.addEventListener('keydown', keys, true);
  }

  function close(back) {
    if (!openState) return;
    openState = false;
    panel.hidden = true;
    cc.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', away, true);
    document.removeEventListener('keydown', escOnly, true);
    wrap.removeEventListener('keydown', keys, true);
    if (back) cc.focus();
  }

  function away(e) { if (!wrap.contains(e.target)) close(false); }

  function escOnly(e) { if (e.key === 'Escape') { e.preventDefault(); close(true); } }
  wrap.addEventListener('focusout', function (e) {
    if (e.relatedTarget && wrap.contains(e.relatedTarget)) return;
    close(false);
  });

  cc.addEventListener('click', function () { openState ? close(true) : open(); });

  function rows() {
    return Array.prototype.filter.call(list.children, function (li) { return !li.hidden; });
  }

  function filter(q) {
    q = q.trim().toLowerCase().replace(/^\+/, '');
    Array.prototype.forEach.call(list.children, function (li) {
      var c = ALL[+li.dataset.i];
      li.hidden = !!q && c[0].toLowerCase().indexOf(q) === -1
        && c[1].toLowerCase() !== q && c[2].indexOf(q) !== 0;
    });
    list.classList.toggle('searching', !!q);
  }

  search.addEventListener('input', function () { filter(search.value); });

  function keys(e) {
    var vis = rows();
    if (!vis.length) return;
    var at = vis.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); (vis[at + 1] || vis[0]).focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (at > 0 ? vis[at - 1] : vis[vis.length - 1]).focus(); }
    else if (e.key === 'Enter' && at !== -1) { e.preventDefault(); pick(vis[at]); }
  }

  function pick(li) {
    touched = true;
    setCountry(ALL[+li.dataset.i], false);
    close(true);
    input.focus();
  }

  list.addEventListener('click', function (e) {
    var li = e.target.closest('li');
    if (li) pick(li);
  });

  search.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      var vis = rows();
      if (vis.length) pick(vis[0]);
    }
  });

  function detect() {
    var m = input.value.match(/^\s*\(?\s*(\+\+?|00)\s*(\d[\d\s]{0,5})/);
    if (!m) return;
    var digits = m[2].replace(/\D/g, '');
    for (var take = Math.min(4, digits.length); take >= 1; take--) {
      var hit = BY_DIAL[digits.slice(0, take)];
      if (hit) {
        setCountry(hit, true);
        var rest = input.value.replace(/^\s*\(?\s*(\+\+?|00)\s*/, '');
        var seen = 0, cut = 0;
        while (cut < rest.length && seen < take) {
          if (/\d/.test(rest[cut])) seen++;
          cut++;
        }
        input.value = dropTrunkMark(rest.slice(cut).replace(/^[\s.\/\-)]+/, ''));
        return;
      }
    }
  }

  function dropTrunkMark(v) {
    return v.replace(/^[\s.\-]*\(\s*0\s*\)[\s.\-]*/, '');
  }

  input.addEventListener('input', detect);
  input.addEventListener('input', function () {
    var v = dropTrunkMark(input.value).replace(/^\s+/, '');
    if (v !== input.value) input.value = v;
  });

  input.pattern = '[\\s\\(\\)\\.\\-\\/]*(?:\\d[\\s\\(\\)\\.\\-\\/]*){4,14}';

  function validate() {
    var digits = input.value.replace(/\D/g, '');
    if (!digits && !input.value.trim()) { input.setCustomValidity(''); return; }
    var total = current[2].length + digits.length;
    if (/\+/.test(input.value)) input.setCustomValidity('Choose the country code with the button, then type the number without it.');
    else if (/[^\d\s().\/\-]/.test(input.value)) input.setCustomValidity('Use digits only. Spaces, brackets, dots, slashes and hyphens are fine.');
    else if (digits.length < 4) input.setCustomValidity('This phone number is too short.');
    else if (total > 15) input.setCustomValidity('This phone number is too long with the +' + current[2] + ' code.');
    else if (current[2] === '91' && digits.length !== 10) {
      input.setCustomValidity('An Indian phone number has 10 digits.');
    }
    else input.setCustomValidity('');
  }

  function trunkZero() {
    if (current[2] !== '91') return;
    var m = input.value.match(/^[\s.\-()]*0(?=[\s.\-()]*[1-9])/);
    if (m) input.value = input.value.slice(m[0].length);
  }

  input.addEventListener('input', trunkZero);
  input.addEventListener('input', validate);
  setCountry(current, false);

  var touched = false;
  input.addEventListener('input', function () { touched = true; });
  var PRODUCTS = {
    'stainless-steel-round-bars': 'Stainless Steel Round Bars',
    'stainless-steel-flat-bars': 'Stainless Steel Flat Bars',
    'stainless-steel-angles': 'Stainless Steel Angles',
    'bright-bars': 'Bright Bars',
    'precision-shaft-quality-psq-bars': 'Precision Shaft Quality (PSQ) Bars',
    'seamless-pipe-mother-hollow': 'Pipes and Tubes',
    'hexagonal-bright-bars': 'Hexagonal Bright Bars',
    'square-bright-bars': 'Square Bright Bars',
    'cold-drawn-flat-bars': 'Cold-Drawn Flat Bars',
    'forged-proof-machined-bars': 'Forged & Proof Machined Bars',
    'hrap-flat-bars': 'HRAP Flat Bars',
    'hrap-equal-angles': 'HRAP Equal Angles',
    'hrap-unequal-angles': 'HRAP Unequal Angles',
    'threaded-bars': 'Threaded Bars',
    'hot-rolled-round-cornered-squares-rcs-bars': 'Hot Rolled Round Cornered Squares (RCS) Bars',
    'hot-rolled-round-bars': 'Hot Rolled Round Bars',
    'continuous-cast-billets-blooms': 'Continuous Cast Billets / Blooms',
    'channels': 'Channels',
    'forging-quality-ingots': 'Forging Quality Ingots',
    'precipitation-hardening-steels': 'Precipitation Hardening Steels',
    'duplex-steel': 'Duplex Steel',
    't-profile': 'T-Profile',
  };
  var select = document.getElementById('product');
  var wanted = /[?&]product=([a-z0-9-]+)/.exec(location.search);
  if (select && wanted && PRODUCTS[wanted[1]] && !select.value) {
    for (var oi = 0; oi < select.options.length; oi++) {
      if (select.options[oi].text === PRODUCTS[wanted[1]]) {
        select.selectedIndex = oi;
        break;
      }
    }
  }

  var mailField = form.querySelector('#email');
  var REACH = 'Please give an email address or a phone number.';
  function reach() {
    if (!mailField) return;
    var blank = !mailField.value.trim() && !input.value.trim();
    if (blank) mailField.setCustomValidity(REACH);
    else if (mailField.validationMessage === REACH) mailField.setCustomValidity('');
  }
  if (mailField) {
    mailField.addEventListener('input', reach);
    input.addEventListener('input', reach);
    var sendBtn = form.querySelector('.frm-send');
    if (sendBtn) sendBtn.addEventListener('click', reach);
    form.addEventListener('reset', function () { setTimeout(reach, 0); });
    reach();
  }

  var panelOk = document.getElementById('sent');
  var again = panelOk ? panelOk.querySelector('.ok-again') : null;
  if (panelOk && !panelOk.hasAttribute('tabindex')) panelOk.setAttribute('tabindex', '-1');

  window.LXContact = {
    sent: function (email, tel) {
      if (!panelOk) return false;
      var inRail = form.classList.contains('frm-rail');
      var h = inRail ? 0 : form.offsetHeight;
      form.classList.add('is-gone');
      panelOk.classList.add('on');
      var line = panelOk.querySelector('.ok-mail');
      var to = email || tel;
      if (line && to) {
        line.textContent = email ? 'A reply will be sent to ' : 'A reply will come by phone on ';
        var b = document.createElement('strong');
        b.textContent = to;
        line.appendChild(b);
        line.appendChild(document.createTextNode('.'));
      }
      if (panelOk.hasAttribute('tabindex')) {
        try { panelOk.focus({ preventScroll: true }); } catch (err) { panelOk.focus(); }
      }
      if (inRail) {
        var nav = document.getElementById('nav');
        var navBottom = nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 0;
        var r = panelOk.getBoundingClientRect();
        if (r.top < navBottom || r.bottom > window.innerHeight) {
          var room = window.innerHeight - navBottom;
          var by = r.top - navBottom - Math.max(16, (room - r.height) / 2);
          var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          window.scrollBy({ top: by, behavior: still ? 'auto' : 'smooth' });
        }
        return true;
      }
      var natural = panelOk.offsetHeight;
      panelOk.style.minHeight = h + 'px';
      var navEl = document.getElementById('nav');
      var below = navEl ? navEl.getBoundingClientRect().bottom + 16 : 0;
      var into = Math.round(-panelOk.getBoundingClientRect().top + Math.max(below, window.innerHeight * 0.14));
      panelOk.style.paddingTop = Math.max(0, Math.min(into, h - natural)) + 'px';
      return true;
    },
    reset: function () {
      if (!panelOk) return;
      panelOk.classList.remove('on');
      panelOk.style.minHeight = '';
      panelOk.style.paddingTop = '';
      form.classList.remove('is-gone');
      var fields = form.querySelectorAll('input, select, textarea');
      for (var fi = 0; fi < fields.length; fi++) {
        var f = fields[fi];
        if (f.type === 'hidden' || f.disabled) continue;
        f.focus({ preventScroll: true });
        break;
      }
    },
  };

  if (again) {
    again.addEventListener('click', function (e) {
      e.preventDefault();
      if (location.hash === '#sent') history.replaceState(null, '', location.pathname + '#form');
      window.LXContact.reset();
    });
  }

  if (panelOk && location.hash === '#sent') {
    form.classList.add('is-gone');
    panelOk.classList.add('on');
  }
})();
