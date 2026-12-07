(() => {
  if (window.top !== window || window.__seifPictureLoaded) return;
  window.__seifPictureLoaded = true;
  const css=document.createElement('style');
  css.textContent='#seif-picture-launcher{position:fixed;left:8px;top:48%;z-index:2147483647;width:34px;height:34px;border:1px solid #5b6674;border-radius:12px;background:#111923;color:#fff;box-shadow:0 5px 20px #0008;display:grid;place-items:center;cursor:pointer;font:700 15px Arial;opacity:.78;transition:.18s}#seif-picture-launcher:hover{opacity:1;transform:scale(1.08);border-color:#7fb8ff}#seif-picture-launcher svg{width:17px;height:17px;fill:currentColor}';
  document.documentElement.appendChild(css);
  const button=document.createElement('button');button.id='seif-picture-launcher';button.type='button';button.title='Open SEIF PICTURE';
  button.innerHTML='<svg viewBox="0 0 24 24"><path d="M19 7H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zm0 10h-7v-5h7zM7 4h10v2H7z"/></svg>';
  button.addEventListener('click',async()=>{const video=document.querySelector('video');if(!video){button.title='No video detected';return;}try{await video.requestPictureInPicture();chrome.runtime.sendMessage({type:'SEIF_PICTURE_OPENED',url:location.href,isShort:location.pathname.startsWith('/shorts/')});}catch(e){button.title='PiP unavailable: '+e.message;}});
  document.documentElement.appendChild(button);
  const sync=()=>button.style.display=document.querySelector('video')?'grid':'none';
  new MutationObserver(sync).observe(document.documentElement,{childList:true,subtree:true});sync();
})();