// Allowed origins
const ALLOWED_ORIGINS = [
  "https://gemini.google.com",
  "https://aistudio.google.com"
];

// Set initial badge state on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get("rtlEnabled", (data) => {
    const enabled = data.rtlEnabled || false;
    updateBadge(enabled);
  });
});

// Handle extension icon click — toggle on/off
chrome.action.onClicked.addListener(async (tab) => {
  // Only operate on allowed sites
  if (!tab.url || !ALLOWED_ORIGINS.some((origin) => tab.url.startsWith(origin))) {
    return;
  }

  const data = await chrome.storage.local.get("rtlEnabled");
  const newState = !data.rtlEnabled;

  await chrome.storage.local.set({ rtlEnabled: newState });
  updateBadge(newState);

  // Send toggle message to the active tab's content script
  chrome.tabs.sendMessage(tab.id, { action: "toggle", enabled: newState });
});

// Update the badge text and title to reflect current state
function updateBadge(enabled) {
  const text = enabled ? "ON" : "OFF";
  const color = enabled ? "#4CAF50" : "#9E9E9E";
  const title = enabled ? "RTL Toggle (ON) — Click to disable" : "RTL Toggle (OFF) — Click to enable";

  chrome.action.setBadgeText({ text });
  chrome.action.setBadgeBackgroundColor({ color });
  chrome.action.setTitle({ title });
}
