const SILENT_WAV =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA";

let player = null;
let unlockPromise = null;
let requestId = 0;

function getPlayer() {
  if (!player) {
    player = new Audio();
    player.preload = "auto";
    player.playsInline = true;
  }

  return player;
}

function stopAudio() {
  const audio = player;
  if (!audio) return;

  audio.pause();
  try {
    audio.currentTime = 0;
  } catch {
    // Older WebKit can reject seeking before media metadata is available.
  }
}

function unlockAudio() {
  if (unlockPromise) return;

  ["pointerdown", "touchstart", "keydown"].forEach((eventName) => {
    document.removeEventListener(eventName, unlockAudio, true);
  });

  const audio = getPlayer();
  audio.src = SILENT_WAV;
  try {
    unlockPromise = Promise.resolve(audio.play())
      .catch(() => {
        // Playback still has a manual fallback through the speaker button.
      })
      .then(stopAudio);
  } catch {
    // Some older browsers throw synchronously instead of returning a rejected
    // promise. Let the next direct speaker-button tap try again.
    unlockPromise = Promise.resolve();
  }
}

export function initializeAudio() {
  // iPadOS 16 unlocks media only during a user gesture. Installing these
  // listeners before React navigation lets the level-selection tap unlock the
  // persistent players used by the game that mounts immediately afterwards.
  ["pointerdown", "touchstart", "keydown"].forEach((eventName) => {
    document.addEventListener(eventName, unlockAudio, {
      capture: true,
      once: true,
      passive: true,
    });
  });
}

async function playAudio(source) {
  if (!source) return;

  const thisRequest = ++requestId;
  if (unlockPromise) await unlockPromise;
  if (thisRequest !== requestId) return;

  const audio = getPlayer();
  stopAudio();
  audio.src = source;
  audio.load();
  await audio.play();
}

export function playPromptAudio(source) {
  return playAudio(source);
}

export function playEffectAudio(source) {
  return playAudio(source);
}

export function stopAllAudio() {
  requestId += 1;
  stopAudio();
}
