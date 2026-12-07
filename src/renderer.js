'use strict';
const $ = id => document.getElementById(id);
const names = {overview:'Overview',browser:'Browser security',scan:'Virus scan',usb:'USB protection',privacy:'Privacy',history:'Security history'};
function showView(view) {
  document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
  const target = $('view-' + view); if (target) target.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.view === view));
  $('page-title').textContent = names[view] || 'Overview';
  if (view === 'browser') refreshBrowsers();
  if (view === 'usb') refreshUsb();
}
document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)));
async function loadSystem() { try { const info = await window.seifSecurity.getSystemInfo(); $('system-label').textContent = info.platform === 'win32' ? 'Windows ' + info.release : info.platform; } catch (_) { $('system-label').textContent = 'Windows device'; } }
async function refreshBrowsers() {
  const host = $('browser-list'); host.innerHTML = '<div class="empty">Checking running browsers…</div>';
  try {
    const browsers = await window.seifSecurity.listBrowsers();
    if (!browsers.length) { host.innerHTML = '<div class="empty">No supported browser processes were detected.</div>'; return; }
    host.innerHTML = '';
    browsers.forEach(browser => {
      const row = document.createElement('div'); row.className = 'data-row';
      const icon = document.createElement('div'); icon.className = 'data-icon'; icon.textContent = '▣';
      const info = document.createElement('div'); info.className = 'data-info';
      const title = document.createElement('strong'); title.textContent = browser.label;
      const detail = document.createElement('span'); detail.textContent = browser.processes + ' running process(es)';
      info.append(title, detail);
      const close = document.createElement('button'); close.className = 'close-btn'; close.textContent = 'Close browser';
      close.addEventListener('click', async () => {
        if (!confirm('Close ' + browser.label + '? Save your work first.')) return;
        close.disabled = true; close.textContent = 'Closing…';
        const result = await window.seifSecurity.closeBrowser(browser.image); alert(result.message); refreshBrowsers();
      });
      row.append(icon, info, close); host.append(row);
    });
  } catch (_) { host.innerHTML = '<div class="empty">Could not read browser processes.</div>'; }
}
$('refresh-browsers').addEventListener('click', refreshBrowsers);
$('run-scan').addEventListener('click', async () => {
  const button = $('run-scan'), box = $('scan-result'); button.disabled = true; button.textContent = 'Starting scan…'; box.textContent = 'Contacting Microsoft Defender. This may take some time.';
  try { const result = await window.seifSecurity.runDefenderQuickScan(); box.textContent = result.message + (result.detail ? '\n' + result.detail : ''); }
  catch (_) { box.textContent = 'Could not start the scan. Check Windows Security.'; }
  button.disabled = false; button.textContent = 'Run quick scan';
});
async function refreshUsb() {
  const host = $('usb-list'); host.innerHTML = '<div class="empty">Checking removable drives…</div>';
  try {
    const drives = await window.seifSecurity.listUsbDrives();
    if (!drives.length) { host.innerHTML = '<div class="empty">No removable USB drives detected.</div>'; return; }
    host.innerHTML = '';
    drives.forEach(drive => {
      const row = document.createElement('div'); row.className = 'data-row';
      const icon = document.createElement('div'); icon.className = 'data-icon'; icon.textContent = '▤';
      const info = document.createElement('div'); info.className = 'data-info';
      const title = document.createElement('strong'); title.textContent = drive.drive + '\\';
      const detail = document.createElement('span'); detail.textContent = drive.name || 'Removable drive';
      info.append(title, detail); row.append(icon, info); host.append(row);
    });
  } catch (_) { host.innerHTML = '<div class="empty">USB drive information is unavailable on this system.</div>'; }
}
$('refresh-usb').addEventListener('click', refreshUsb);
loadSystem();
