'use strict';

chrome.runtime.onMessage.addListener((message, sender) => {
  if (message?.type !== 'SEIF_PICTURE_OPENED' || !Number.isInteger(sender.tab?.id)) {
    return;
  }

  chrome.storage.local.set({
    seifPictureTabId: sender.tab.id,
    seifPictureUrl: typeof message.url === 'string' ? message.url : '',
    isShort: Boolean(message.isShort)
  });
});

chrome.tabs.onRemoved.addListener((tabId) => {
  chrome.storage.local.get('seifPictureTabId', (state) => {
    if (state.seifPictureTabId === tabId) {
      chrome.storage.local.remove(['seifPictureTabId', 'seifPictureUrl', 'isShort']);
    }
  });
});
