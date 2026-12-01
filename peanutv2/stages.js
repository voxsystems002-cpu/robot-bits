const stagePeanut = { type: "peanut", copy: "payloadText", title: "Peanut Stage", hint: "tap to continue" };
const stageMedia = { type: "media", copy: "voxMediaPayload", title: "MEDIA Stream Active", hint: "tap to reset" };
const stages = [stagePeanut, stageMedia];
const frame = document.getElementById("picture-frame");
let cardData;
let currentStage = 0;

function robotMarkup() {
  return `<div class="robot" role="img" aria-label="Animated robot"><svg viewBox="0 0 200 200" aria-hidden="true">
    <ellipse cx="100" cy="182" rx="35" ry="6" fill="#38bdf840"/>
    <path d="M68 105 C68 85 132 85 132 105 L124 155 C120 172 80 172 76 155 Z" fill="#f8fafc"/>
    <path d="M64 108 Q35 95 30 75" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round" fill="none"/>
    <path d="M136 108 Q165 95 170 75" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round" fill="none"/>
    <rect x="52" y="25" width="96" height="68" rx="22" fill="#f8fafc"/><rect x="60" y="33" width="80" height="52" rx="15" fill="#0f172a"/>
    <path d="M74 55 Q82 45 90 55 M110 55 Q118 45 126 55" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M88 68 Q100 78 112 68" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" fill="none"/>
  </svg></div>`;
}

function render() {
  const stage = stages[currentStage];
  const scene = cardData.scenes[stage.type === "media" ? 1 : 0];
  const content = stage.type === "peanut" ? `${robotMarkup()}<h1>${stage.title}</h1><p>${scene.dialogue}</p>` : `<span class="media-mark">${stage.title}</span><p>${scene.dialogue}</p><p>${cardData.robot.name} · ${scene.media_type}</p>`;
  frame.innerHTML = `<header class="card-header"><span>${cardData.project}</span><span class="tag">${cardData.tag}</span></header><section class="card-content"><span class="timestamp">${scene.timestamp}</span>${content}<span class="hint">${stage.hint}</span></section><footer class="card-footer"><span class="hint">Stage ${currentStage + 1} / ${stages.length}</span><div class="controls"><button id="copy-button" type="button">Copy payload</button><button id="advance-button" class="primary" type="button">${currentStage === 0 ? "Continue" : "Reset"}</button></div></footer>`;
  document.getElementById("advance-button").addEventListener("click", () => { currentStage = currentStage === 0 ? 1 : 0; render(); });
  document.getElementById("copy-button").addEventListener("click", copyPayload);
}

async function copyPayload() {
  const stage = stages[currentStage];
  const text = stage.type === "media" ? JSON.stringify(cardData, null, 2) : cardData.scenes[0].dialogue;
  const button = document.getElementById("copy-button");
  try { await navigator.clipboard.writeText(text); button.textContent = "Copied!"; }
  catch (error) { button.textContent = "Copy unavailable"; console.error(error); }
  window.setTimeout(() => { if (button.isConnected) button.textContent = "Copy payload"; }, 1400);
}

fetch("data/vox-media.json").then(response => { if (!response.ok) throw new Error(`Could not load scene data (${response.status})`); return response.json(); }).then(data => { cardData = data; render(); }).catch(error => { frame.innerHTML = '<p class="error">Card data could not be loaded. Run this page from a local web server.</p>'; console.error(error); });
