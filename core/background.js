function changeShortToWatch(url) {
  try {
    const u = new URL(url);

    if (
      u.hostname.includes("youtube.com") &&
      u.pathname.startsWith("/shorts/")
    ) {
      const videoId = u.pathname.split("/shorts/")[1].split("/")[0];
      return `https://www.youtube.com/watch?v=${videoId}`;
    }
  } catch (e) {}

  return null;
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!changeInfo.url) return;

  const newUrl = changeShortToWatch(changeInfo.url);
  if (newUrl) {
    chrome.tabs.update(tabId, { url: newUrl });
  }
});

chrome.tabs.onActivated.addListener(async ({ tabId }) => {
  const tab = await chrome.tabs.get(tabId);
  if (!tab.url) return;

  const newUrl = changeShortToWatch(tab.url);
  if (newUrl) {
    chrome.tabs.update(tabId, { url: newUrl });
  }
});
