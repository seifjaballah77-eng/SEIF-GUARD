'use strict';

const status = document.getElementById('status');
const returnButton = document.getElementById('return');

function showError(message) {
  status.textContent = message;
  returnButton.disabled = false;
}

function activateTab(tab) {
  if (!tab || typeof tab.id !== 'number') {
    showError('No YouTube tab found. Open YouTube first, then try again.');
    return;
  }

  chrome.tabs.update(tab.id, { active: true }, function () {
    if (chrome.runtime.lastError) {
      showError('Could not activate YouTube: ' + chrome.runtime.lastError.message);
      return;
    }

    if (typeof tab.windowId === 'number') {
      chrome.windows.update(tab.windowId, { focused: true }, function () {
        if (chrome.runtime.lastError) {
          showError('YouTube tab selected, but the window could not be focused.');
          return;
        }
        window.close();
      });
    } else {
      window.close();
    }
  });
}

returnButton.addEventListener('click', function () {
  returnButton.disabled = true;
  status.textContent = 'Searching open tabs for YouTube…';

  // Use callback APIs for compatibility with older Chrome-based browsers.
  chrome.storage.local.get('seifPictureTabId', function (saved) {
    if (chrome.runtime.lastError) {
      status.textContent = 'Storage unavailable. Searching all tabs…';
    }

    const savedId = saved && saved.seifPictureTabId;
    if (typeof savedId === 'number') {
      chrome.tabs.get(savedId, function (savedTab) {
        if (!chrome.runtime.lastError && savedTab && isYouTubeTab(savedTab)) {
          activateTab(savedTab);
        } else {
          findYouTubeTab();
        }
      });
    } else {
      findYouTubeTab();
    }
  });
});

function isYouTubeTab(tab) {
  if (!tab || typeof tab.url !== 'string') return false;
  try {
    const host = new URL(tab.url).hostname.toLowerCase();
    return host === 'youtube.com' || host.endsWith('.youtube.com');
  } catch (_) {
    return false;
  }
}

function findYouTubeTab() {
  chrome.tabs.query({}, function (tabs) {
    if (chrome.runtime.lastError) {
      showError('Could not read browser tabs: ' + chrome.runtime.lastError.message);
      return;
    }

    const tab = (tabs || []).find(isYouTubeTab);
    if (!tab) {
      showError('No YouTube tab found. Open a YouTube video or Short first.');
      return;
    }
    activateTab(tab);
  });
}
