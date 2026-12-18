(() => {
  const BG_LAYER_ID = 'game-bg-layer';
  const CHARA_LAYER_ID = 'game-chara-wrap';
  const CHARA_ID = 'game-right-chara';

  const BG_ASSET_PATH = 'assets/bg.png';
  const CHARA_ASSET_PATH = 'assets/base_body.png';

  function mountGalgameOverlay() {
    const host = document.querySelector('bard-sidenav-content') || document.body;
    if (!host) return;

    const bgUrl = chrome.runtime.getURL(BG_ASSET_PATH);
    const charaUrl = chrome.runtime.getURL(CHARA_ASSET_PATH);

    if (!document.getElementById(BG_LAYER_ID)) {
      const bg = document.createElement('div');
      bg.id = BG_LAYER_ID;
      bg.style.backgroundImage = `url("${bgUrl}")`;
      host.appendChild(bg);
    }

    if (!document.getElementById(CHARA_LAYER_ID)) {
      const rightWrap = document.createElement('div');
      rightWrap.id = CHARA_LAYER_ID;

      const chara = document.createElement('img');
      chara.id = CHARA_ID;
      chara.alt = 'Right character sprite';

      chara.addEventListener('load', () => {
        console.log(
          '[Game Skin] Character loaded:',
          chara.naturalWidth,
          'x',
          chara.naturalHeight
        );
      });

      chara.addEventListener('error', () => {
        console.error('[Game Skin] Failed to load character image:', charaUrl);
      });

      chara.src = charaUrl;
      rightWrap.appendChild(chara);
      host.appendChild(rightWrap);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountgameOverlay, { once: true });
  } else {
    mountgameOverlay();
  }

  const observer = new MutationObserver(() => {
    mountgameOverlay();
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();