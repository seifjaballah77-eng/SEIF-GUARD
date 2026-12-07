(() => {
  if (window.top !== window || window.__seifPictureLoaded) return;
  window.__seifPictureLoaded = true;

  const css = document.createElement('style');
  css.textContent = `
    #seif-picture-launcher {
      position: fixed; left: 8px; top: 48%; z-index: 2147483647;
      width: 36px; height: 36px; border: 1px solid #5b6674;
      border-radius: 12px; background: #111923; color: #fff;
      box-shadow: 0 5px 20px #0008; display: grid; place-items: center;
      cursor: pointer; font: 700 15px Arial; opacity: .82;
      transition: opacity .18s, transform .18s, border-color .18s;
    }
    #seif-picture-launcher:hover { opacity: 1; transform: scale(1.08); border-color: #7fb8ff; }
    #seif-picture-launcher svg { width: 18px; height: 18px; fill: currentColor; }
  `;
  (document.head || document.documentElement).appendChild(css);

  const button = document.createElement('button');
  button.id = 'seif-picture-launcher';
  button.type = 'button';
  button.title = 'Open current YouTube video in Picture-in-Picture';
  button.setAttribute('aria-label', 'Open SEIF PICTURE');
  button.innerHTML = '<svg viewBox="0 0 24 24"><path d="M19 7H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zm0 10h-7v-5h7zM7 4h10v2H7z"/></svg>';
  document.documentElement.appendChild(button);

  function getCurrentVideo() {
    const videos = [...document.querySelectorAll('video')];
    return videos.find(v => !v.paused && v.readyState >= 2 && v.getClientRects().length) ||
      videos.find(v => v.getClientRects().length && v.readyState >= 2) ||
      videos.find(v => v.getClientRects().length) || null;
  }

  function syncButton() {
    const video = getCurrentVideo();
    button.style.display = video ? 'grid' : 'none';
    button.title = video
      ? 'Open current YouTube video in Picture-in-Picture'
      : 'Waiting for a YouTube video';
  }

  button.addEventListener('click', async (event) => {
    event.preventDefault();
    event.stopPropagation();
    const video = getCurrentVideo();
    if (!video) {
      button.title = 'No YouTube video detected';
      return;
    }
    try {
      if (document.pictureInPictureElement === video) {
        await document.exitPictureInPicture();
        return;
      }
      await video.requestPictureInPicture();
      chrome.runtime.sendMessage({
        type: 'SEIF_PICTURE_OPENED',
        url: location.href,
        isShort: location.pathname.startsWith('/shorts/')
      });
    } catch (error) {
      button.title = 'Picture-in-Picture unavailable: ' + error.message;
    }
  });

  // YouTube is a single-page app: Shorts and watch pages can change
  // without a full reload. Keep the launcher synchronized with its video.
  const observer = new MutationObserver(syncButton);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('yt-navigate-finish', syncButton);
  window.addEventListener('popstate', syncButton);
  document.addEventListener('visibilitychange', syncButton);
  syncButton();
})();