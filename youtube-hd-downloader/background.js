function readPlayerData() {
  const pick = (f) => {
    const mt = f.mimeType || "";
    const codec = (mt.split(";")[1] || "").replace(/codecs="?/, "").toLowerCase();
    return {
      itag: f.itag,
      mime: mt,
      quality: f.qualityLabel || f.quality || "",
      bitrate: f.bitrate || 0,
      width: f.width,
      height: f.height,
      fps: f.fps,
      hasVideo: mt.indexOf("video") === 0 || /avc1|vp9|av01|vp8|h264|mp4v/.test(codec),
      hasAudio: mt.indexOf("audio") === 0 || /mp4a|opus|vorbis|aac|ac-3|ec-3/.test(codec),
      url: f.url || "",
      contentLength: f.contentLength || 0,
      hasCipher: !!(f.signatureCipher || f.cipher)
    };
  };
  try {
    let pr = null;
    if (window.ytInitialPlayerResponse && window.ytInitialPlayerResponse.streamingData) {
      pr = window.ytInitialPlayerResponse;
    } else {
      const el = document.getElementById("movie_player");
      if (el && el.getPlayerResponse) {
        const r = el.getPlayerResponse();
        if (r && r.streamingData) pr = r;
      }
    }
    if (!pr) return { ok: false, reason: "no-player-response" };
    const vd = pr.videoDetails || {};
    return {
      ok: true,
      title: vd.title || "",
      author: vd.author || "",
      length: vd.lengthSeconds || 0,
      videoId: vd.videoId || "",
      formats: (pr.streamingData.formats || []).map(pick),
      adaptive: (pr.streamingData.adaptiveFormats || []).map(pick),
      expiresIn: pr.streamingData.expiresInSeconds || 0,
      canDownload: pr.playabilityStatus && pr.playabilityStatus.status === "OK"
    };
  } catch (e) {
    return { ok: false, reason: String(e) };
  }
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.type === "ytHd:get") {
    chrome.scripting.executeScript({
      target: { tabId: msg.tabId },
      world: "MAIN",
      func: readPlayerData
    }).then((results) => {
      const res = results && results[0] && results[0].result;
      sendResponse(res || { ok: false, reason: "no-result" });
    }).catch((err) => {
      sendResponse({ ok: false, reason: err.message });
    });
    return true;
  }
});
