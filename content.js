const STYLE_ID = "rtl-extension-style";

const RTL_CSS = `
  .markdown-main-panel,
  .chat-turn-container, .code-block-aligner
   {
    direction: rtl !important;
  }
`;

// Inject the RTL stylesheet
function enableRTL() {
  if (document.getElementById(STYLE_ID)) return; // already injected
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = RTL_CSS;
  document.head.appendChild(style);
}

// Remove the RTL stylesheet
function disableRTL() {
  const style = document.getElementById(STYLE_ID);
  if (style) style.remove();
}

// Listen for toggle messages from the background service worker
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === "toggle") {
    message.enabled ? enableRTL() : disableRTL();
  }
});

// On page load, check stored state and apply if enabled
chrome.storage.local.get("rtlEnabled", (data) => {
  if (data.rtlEnabled) {
    enableRTL();
  }
});
