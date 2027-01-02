/* Counts button presses for Brad's numbers: one daily total per button, and nothing about the person. No cookies, names or device details are sent.
   Each thing counts once per visit. To leave your own visits out on a device, open the page once with ?count=off at the end (?count=on turns it back on). */
(function () {
  var site = 'westover', url = 'https://ehwhoefzgmepuxkyvgho.supabase.co/rest/v1/rpc/count_press', key = 'sb_publishable_TpllMMSc_hKTbFsxwLmbVg_BMCNnoL6', seen = {};
  try {
    var want = new URLSearchParams(location.search).get('count');
    if (want === 'off') localStorage.setItem('count', 'off'); if (want === 'on') localStorage.removeItem('count');
    if (localStorage.getItem('count') === 'off') return;
  } catch (e) { /* storage is off */ }
  if (!/^(drsrennie-stack\.github\.io)$/.test(location.hostname) || navigator.webdriver) return;   // the real site only, and not automated checks
  function add(what) {
    if (seen[what]) return; seen[what] = 1;
    try { if (sessionStorage.getItem('count-' + what)) return; sessionStorage.setItem('count-' + what, '1'); } catch (e) { /* storage is off */ }
    try { fetch(url, { method: 'POST', keepalive: true, headers: { apikey: key, 'Content-Type': 'application/json' }, body: JSON.stringify({ site: site, what: what }) }).catch(function () {}); } catch (e) { /* the page still works */ }
  }
  add('visit');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href'), B = window.BRAD || {};
    if (/^tel:/.test(h)) add('call'); else if (B.messenger && h === B.messenger) add('messenger'); else if (B.facebook && h === B.facebook) add('facebook');
  }, true);
  var form = document.getElementById('form'), done = document.getElementById('done');
  if (!form) return;
  add('book');
  form.addEventListener('input', function () { add('start'); });
  form.addEventListener('submit', function () { setTimeout(function () { if (done && !done.hidden) add('ready'); }, 0); });
})();
