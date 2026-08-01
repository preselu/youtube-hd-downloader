const statusEl = document.getElementById("status");
const videoInfoEl = document.getElementById("videoInfo");
const sectionsEl = document.getElementById("sections");
const noteEl = document.getElementById("note");

function fmtBytes(n) {
  if (!n) return "";
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  let v = Number(n);
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return v.toFixed(i > 1 ? 1 : 0) + " " + units[i];
}

function fmtDuration(sec) {
  sec = Number(sec) || 0;
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const pad = (x) => String(x).padStart(2, "0");
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

function safeName(name) {
  return String(name || "youtube-video")
    .replace(/[\\/:*?"<>|]/g, "_")
    .slice(0, 120);
}

function extFromMime(mime) {
  const m = mime || "";
  if (m.includes("mp4")) return "mp4";
  if (m.includes("webm")) return "webm";
  if (m.includes("m4a")) return "m4a";
  return "mp4";
}

function sanitizeUrl(url) {
  return url.replace(/^["']|["']$/g, "");
}

function renderGroup(title, list, kind) {
  if (!list.length) return "";
  const rows = list.map((f, i) => {
    const isAudio = kind === "audio";
    const label = f.quality || `itag ${f.itag}`;
    const size = f.contentLength ? " · " + fmtBytes(f.contentLength) : "";
    const disabled = f.hasCipher || !f.url ? "disabled" : "";
    const tip = f.hasCipher ? " (requires signature)" : "";    return `
      <div class="fmt">
        <div>
          <div class="q">${label}${tip}</div>
          <div class="d">${f.mime.split(";")[0]}${size}</div>
        </div>
        <button data-url="${encodeURIComponent(sanitizeUrl(f.url || ""))}"
                data-name="${encodeURIComponent(safeName(title))}"
                data-ext="${extFromMime(f.mime)}"
                data-kind="${isAudio ? "audio" : "video"}"
                data-itag="${f.itag}" ${disabled}>Download</button>
      </div>`;
  }).join("");
  return `<div class="section"><h2>${title}</h2>${rows}</div>`;
}

async function getData() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.url || !tab.url.includes("youtube.com/watch")) {
    statusEl.className = "status error";
    statusEl.textContent = "Open a YouTube video page first, then click the extension icon.";
    return;
  }
  try {
    const res = await chrome.runtime.sendMessage({ type: "ytHd:get", tabId: tab.id });
    renderData(res);
  } catch (e) {
    statusEl.className = "status error";
    statusEl.textContent = "Content script not ready. Refresh the YouTube page and try again.";
  }
}

function renderData(data) {
  if (!data || !data.ok) {
    statusEl.className = "status error";
    statusEl.textContent = "Could not load video data: " + ((data && data.reason) || "unknown");
    return;
  }
  statusEl.className = "status";
  statusEl.textContent = data.canDownload ? "Video data loaded." : "Warning: playability status is not OK, download may fail.";

  videoInfoEl.innerHTML = `
    <div class="video-info">
      <div class="title">${data.title || "Untitled"}</div>
      <div class="meta">${data.author || ""} · ${fmtDuration(data.length)}${data.expiresIn ? ` · stream expires in ${Math.round(data.expiresIn / 60)} min` : ""}</div>
    </div>`;

  const videos = (data.formats || []).filter((f) => f.hasVideo !== false);
  const videoOnly = (data.adaptive || []).filter((f) => f.hasVideo && !f.hasAudio);
  const audioOnly = (data.adaptive || []).filter((f) => f.hasAudio && !f.hasVideo);
  const full = (data.adaptive || []).filter((f) => f.hasVideo && f.hasAudio);

  const fullVideos = videos.map((f) => ({ ...f, hasAudio: true })).concat(full);
  const byItag = {};
  fullVideos.forEach((f) => { byItag[f.itag] = f; });

  let html = "";
  html += renderGroup("Video + Audio (combined)", Object.values(byItag), "video");
  html += renderGroup("Video only (HD, up to 4K) — needs audio merge", videoOnly, "video");
  html += renderGroup("Audio only (m4a / webm)", audioOnly, "audio");
  sectionsEl.innerHTML = html || `<div class="empty">No downloadable streams found.</div>`;

  const all = [...Object.values(byItag), ...videoOnly, ...audioOnly];
  const anyCipher = all.some((f) => f.hasCipher);
  noteEl.innerHTML = `
    Downloads use the URL provided by YouTube for this session; the link expires shortly, so download promptly.
    HD video and audio are separate streams. To merge them, download both then run:
    <code>ffmpeg -i video.mp4 -i audio.m4a -c copy output.mp4</code>
    ${anyCipher ? "<br>Some streams require signature decryption and are disabled in this build." : ""}`;
}

document.addEventListener("click", async (e) => {
  const btn = e.target.closest("button[data-url]");
  if (!btn) return;
  const url = decodeURIComponent(btn.dataset.url);
  const base = decodeURIComponent(btn.dataset.name);
  const kind = btn.dataset.kind;
  const itag = btn.dataset.itag;
  const ext = btn.dataset.ext;
  if (!url) {
    statusEl.className = "status error";
    statusEl.textContent = "This stream is not directly downloadable.";
    return;
  }
  btn.disabled = true;
  const filename = `${base}_${kind}${itag}.${ext}`;
  try {
    await chrome.downloads.download({ url, filename, conflictAction: "uniquify" });
    btn.textContent = "Started";
  } catch (err) {
    btn.textContent = "Download";
    btn.disabled = false;
    statusEl.className = "status error";
    statusEl.textContent = "Download failed: " + err.message;
  }
});

getData();
