(() => {
  if (window.__ytHdLoaded) return;
  window.__ytHdLoaded = true;

  const DATA_EVENT = "__ytHdData";
  const REQ_EVENT = "__ytHdRequest";

  const s = document.createElement("script");
  s.textContent = `
    (function(){
      if (window.__ytHdHook) return;
      window.__ytHdHook = true;
      window.addEventListener("__ytHdRequest", function(){
        try {
          var pr = null;
          if (window.ytInitialPlayerResponse && window.ytInitialPlayerResponse.streamingData) {
            pr = window.ytInitialPlayerResponse;
          } else {
            var el = document.getElementById("movie_player");
            if (el && el.getPlayerResponse) {
              var r = el.getPlayerResponse();
              if (r && r.streamingData) pr = r;
            }
          }
          if (!pr) {
            window.dispatchEvent(new CustomEvent("__ytHdData", { detail: { ok: false, reason: "no-player-response" } }));
            return;
          }
          var vd = pr.videoDetails || {};
          var pick = function(f){ var mt = f.mimeType || ""; var codec = (mt.split(";")[1] || "").replace(/codecs="?/,"").toLowerCase(); return {
            itag: f.itag, mime: mt, quality: f.qualityLabel || f.quality || "",
            bitrate: f.bitrate || 0, width: f.width, height: f.height, fps: f.fps,
            hasVideo: mt.indexOf("video") === 0 || /avc1|vp9|av01|vp8|h264|mp4v/.test(codec),
            hasAudio: mt.indexOf("audio") === 0 || /mp4a|opus|vorbis|aac|ac-3|ec-3/.test(codec),
            url: f.url || "",
            contentLength: f.contentLength || 0,
            hasCipher: !!(f.signatureCipher || f.cipher)
          }; };
          window.dispatchEvent(new CustomEvent("__ytHdData", { detail: {
            ok: true, title: vd.title || "", author: vd.author || "",
            length: vd.lengthSeconds || 0, videoId: vd.videoId || "",
            formats: (pr.streamingData.formats || []).map(pick),
            adaptive: (pr.streamingData.adaptiveFormats || []).map(pick),
            expiresIn: pr.streamingData.expiresInSeconds || 0,
            canDownload: pr.playabilityStatus && pr.playabilityStatus.status === "OK"
          }}));
        } catch (e) {
          window.dispatchEvent(new CustomEvent("__ytHdData", { detail: { ok: false, reason: String(e) } }));
        }
      });
    })();
  `;
  (document.head || document.documentElement).appendChild(s);
  s.remove();

  let pending = null;
  window.addEventListener(DATA_EVENT, (e) => {
    if (pending) {
      pending(e.detail);
      pending = null;
    }
  });

  function request() {
    return new Promise((resolve) => {
      pending = resolve;
      window.dispatchEvent(new CustomEvent(REQ_EVENT));
      setTimeout(() => {
        if (pending) {
          const p = pending;
          pending = null;
          p({ ok: false, reason: "timeout" });
        }
      }, 3000);
    });
  }

  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg && msg.type === "ytHd:get") {
      request().then(sendResponse);
      return true;
    }
  });

  const isWatch = () => window.location.pathname === "/watch";
  const fire = () => { window.dispatchEvent(new CustomEvent(REQ_EVENT)); };

  if (isWatch()) {
    fire();
  } else {
    const observer = new MutationObserver(() => {
      if (isWatch()) {
        observer.disconnect();
        setTimeout(fire, 500);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
