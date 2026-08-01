chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.type === "ytHd:get") {
    chrome.tabs.sendMessage(msg.tabId, { type: "ytHd:get" }, (res) => {
      sendResponse(res);
    });
    return true;
  }
});
