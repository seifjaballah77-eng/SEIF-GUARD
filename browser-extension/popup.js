'use strict';

const status = document.getElementById('status');
const returnButton = document.getElementById('return');

returnButton.addEventListener('click', async () => {
  returnButton.disabled = true;
  status.textContent = 'Finding your YouTube tab…';

  try {
    const saved = await chrome.storage.local.get('seifPictureTabId');
    let tab = Number.isInteger(saved.seifPictureTabId)
      ? await chrome.tabs.get(saved.seifPictureTabId).catch(() => null)
      : null;

    if (!tab) {
      const matches = await chrome.tabs.query({
        url: ['https://www.youtube.com/*', 'https://youtube.com/*']
      });
      tab = matches.find(item => item.id !== undefined) || null;
    }

    if (!tab || !Number.isInteger(tab.id)) {
      status.textContent = 'No YouTube tab found. Open a video or Short first.';
      returnButton.disabled = false;
      return;
    }

    await chrome.tabs.update(tab.id, { active: true });
    if (Number.isInteger(tab.windowId)) {
      await chrome.windows.update(tab.windowId, { focused: true });
    }
    window.close();
  } catch (error) {
    status.textContent = 'Could not return to the YouTube tab. Reload the extension and try again.';
    returnButton.disabled = false;
  }
});
