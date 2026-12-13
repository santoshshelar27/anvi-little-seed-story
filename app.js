const scenes = [
  {
    title: "Hello, everyone!",
    caption: "Good morning, respected judges, teachers and my dear friends!",
    keywords: ["Good morning", "judges", "dear friends"],
    cues: ["☀️ Good morning", "👩‍🏫 Judges & Teachers", "👋 Dear friends"],
    hint: "Stand tall and smile.",
    emoji: "😊",
    img: 0,
    audio: "assets/audio/part_01_hello_everyone.mp3",
  },
  {
    title: "Meet Anvi",
    caption:
      "My name is Anvi Pratidnya Santosh Shelar. I study in Junior KG at Utkarsha Vidyalaya. I am very happy to participate in this inter-school competition. Today, I am here to present a beautiful story.",
    keywords: ["Anvi", "Junior KG", "Utkarsha Vidyalaya", "beautiful story"],
    cues: ["👧 My name is Anvi", "🏫 Junior KG · Utkarsha", "📖 Present a story"],
    hint: "Say your name slowly and clearly.",
    emoji: "🙋‍♀️",
    img: 0,
    audio: "assets/audio/part_02_meet_anvi.mp3",
  },
  {
    title: "The little seed",
    caption:
      "Once upon a time, there was a little seed under the ground. The seed was scared. It said, “I am so small. Can I ever grow?”",
    keywords: ["little seed", "scared", "so small", "ever grow"],
    cues: ["🌱 Little seed", "😨 Scared", "🤏 So small… grow?"],
    hint: "Show a tiny seed with your fingers.",
    emoji: "🤏",
    img: 0,
    audio: "assets/audio/part_03_the_little_seed.mp3",
  },
  {
    title: "The smiling Sun",
    caption:
      "One morning, the Sun smiled at the seed and said, “Don't be afraid. I will give you warmth.”",
    keywords: ["Sun smiled", "Don't be afraid", "warmth"],
    cues: ["☀️ Sun smiled", "💛 Don't be afraid", "✨ Give you warmth"],
    hint: "Raise your hands like sunshine.",
    emoji: "☀️",
    img: 1,
    audio: "assets/audio/part_04_the_smiling_sun.mp3",
  },
  {
    title: "The gentle rain",
    caption: "Then, the clouds came and gave the seed some rain.",
    keywords: ["clouds came", "some rain"],
    cues: ["☁️ Clouds came", "🌧️ Gave some rain"],
    hint: "Wiggle your fingers like raindrops.",
    emoji: "🌧️",
    img: 2,
    audio: "assets/audio/part_05_the_gentle_rain.mp3",
  },
  {
    title: "Tiny green leaves",
    caption:
      "The little seed drank the water and slowly grew. First came a tiny green leaf. Then another leaf... and another!",
    keywords: ["drank the water", "slowly grew", "tiny green leaf"],
    cues: ["💧 Drank water", "🌿 Slowly grew", "🍃 Leaf… and another!"],
    hint: "Open your hands like little leaves.",
    emoji: "🍃",
    img: 3,
    audio: "assets/audio/part_06_tiny_green_leaves.mp3",
  },
  {
    title: "A beautiful flower",
    caption: "Soon, the little seed became a beautiful flower.",
    keywords: ["beautiful flower"],
    cues: ["✨ Soon…", "🌼 Beautiful flower!"],
    hint: "Open your arms like a flower blooming.",
    emoji: "🌼",
    img: 4,
    audio: "assets/audio/part_07_a_beautiful_flower.mp3",
  },
  {
    title: "Butterflies and bees",
    caption:
      "The butterflies came to see it. The bees came to drink its nectar. Everyone was happy!",
    keywords: ["butterflies", "bees", "nectar", "happy"],
    cues: ["🦋 Butterflies came", "🐝 Bees drank nectar", "😄 Everyone happy!"],
    hint: "Flutter your fingers like butterflies.",
    emoji: "🦋",
    img: 5,
    audio: "assets/audio/part_08_butterflies_and_bees.mp3",
  },
  {
    title: "The flower's message",
    caption:
      "The little flower smiled and said, “I was small, but with love, care and patience, I grew!”",
    keywords: ["love", "care", "patience", "I grew"],
    cues: ["🌼 Flower smiled", "❤️ Love, care, patience", "🌟 I grew!"],
    hint: "Smile and speak with confidence.",
    emoji: "🌟",
    img: 4,
    audio: "assets/audio/part_09_the_flowers_message.mp3",
  },
  {
    title: "Moral of the story",
    caption: "Be patient, take care of nature and never give up.",
    keywords: ["Be patient", "care of nature", "never give up"],
    cues: ["⏳ Be patient", "🌍 Care of nature", "💪 Never give up!"],
    hint: "Say the moral slowly.",
    emoji: "💪",
    img: 5,
    audio: "assets/audio/part_10_moral_of_the_story.mp3",
  },
  {
    title: "Thank you!",
    caption: "Thank you!",
    keywords: ["Thank you"],
    cues: ["🙏 Thank you!"],
    hint: "Finish with a big smile and a little bow.",
    emoji: "🙇‍♀️",
    img: 5,
    audio: "assets/audio/part_11_thank_you.mp3",
  },
];

const pictures = [
  "assets/images/seed.jpg",
  "assets/images/sun.jpg",
  "assets/images/rain.jpg",
  "assets/images/leaves.jpg",
  "assets/images/flower.jpg",
  "assets/images/friends.jpg",
];

const storyCards = [
  { id: 0, emoji: "🌱", label: "Seed" },
  { id: 1, emoji: "☀️", label: "Sun" },
  { id: 2, emoji: "🌧️", label: "Rain" },
  { id: 3, emoji: "🍃", label: "Leaves" },
  { id: 4, emoji: "🌼", label: "Flower" },
  { id: 5, emoji: "🐝", label: "Friends" },
];

const audio = document.getElementById("audio");
const preloadAudio = new Audio();
preloadAudio.preload = "auto";

const $ = (id) => document.getElementById(id);

let current = 0;
let playMode = "stopped";
let playbackRate = 1;
let viewMode = "full"; // "full" -> "cues" -> "picture"
let autoPause = false;
const practicedParts = new Set();

// Voice recorder state
let mediaRecorder = null;
let recordedChunks = [];
let recordedAudioUrl = null;
let recordedPlayer = null;

// Story order game state
let gameStep = 0;

function fmt(t) {
  if (!Number.isFinite(t)) return "0:00";
  t = Math.max(0, Math.floor(t));
  return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderHighlightedCaption(caption, keywords) {
  let html = escapeHtml(caption);
  keywords.forEach((word) => {
    const escaped = escapeHtml(word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    html = html.replace(new RegExp(`(${escaped})`, "gi"), '<span class="kw">$1</span>');
  });
  return html;
}

function renderCueCard(cues) {
  const el = $("cueCard");
  el.innerHTML = "";
  cues.forEach((cue) => {
    const span = document.createElement("span");
    span.className = "cue-pill";
    span.textContent = cue;
    el.appendChild(span);
  });
}

function applyViewMode() {
  $("caption").hidden = viewMode !== "full";
  $("cueCard").hidden = viewMode !== "cues";
  $("stagePlaceholder").hidden = viewMode !== "picture";

  const labels = {
    full: "📖 Text: Full",
    cues: "💡 Text: Cue Words",
    picture: "🎭 Text: Picture Only",
  };
  $("viewModeBtn").textContent = labels[viewMode];
  $("viewModeBtn").classList.toggle("active", viewMode !== "full");
}

function updateStars() {
  $("starsBadge").textContent = `⭐ ${practicedParts.size} / ${scenes.length}`;
}

function launchConfetti() {
  const canvas = $("confettiCanvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const colors = ["#ff7eaa", "#ffd166", "#6bcb77", "#4d96ff", "#b983ff"];
  const pieces = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: 7 + Math.random() * 6,
    h: 5 + Math.random() * 6,
    vy: 2.5 + Math.random() * 3.5,
    vx: -1.5 + Math.random() * 3,
    rot: Math.random() * Math.PI * 2,
    vr: -0.1 + Math.random() * 0.2,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  let frames = 0;
  function tick() {
    frames++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (frames < 120) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(tick);
}

function resetProgress() {
  $("fill").style.width = "0%";
  $("elapsed").textContent = "0:00";
  $("total").textContent = "0:00";
}

function setPracticeStatus(msg) {
  const el = $("practiceStatus");
  if (msg) {
    el.textContent = msg;
    el.hidden = false;
  } else {
    el.textContent = "";
    el.hidden = true;
  }
}

function updateMemoryStrip() {
  const imgIndex = scenes[current].img;
  document.querySelectorAll(".mem-btn").forEach((btn) => {
    const partIndex = Number(btn.dataset.part);
    btn.classList.toggle("active", scenes[partIndex].img === imgIndex);
  });
}

function preloadNextScene(index) {
  const next = scenes[index + 1];
  if (next && next.audio) {
    preloadAudio.src = next.audio;
    preloadAudio.load();
  }
}

function loadSceneAudio(scene) {
  audio.pause();
  audio.currentTime = 0;
  resetProgress();

  if (scene.audio) {
    audio.src = scene.audio;
    audio.playbackRate = playbackRate;
    audio.load();
  } else {
    audio.removeAttribute("src");
    audio.load();
  }
}

function show(i) {
  current = Math.max(0, Math.min(scenes.length - 1, i));
  const s = scenes[current];

  $("sceneImg").src = pictures[s.img];
  $("sceneImg").alt = s.title;
  $("visualTitle").textContent = s.title;
  $("sceneCount").textContent = `PART ${current + 1} / ${scenes.length}`;
  $("sceneNo").textContent =
    `PART ${current + 1} · ` +
    (current === 0 ? "INTRODUCTION" : current === 1 ? "MEET ANVI" : "THE STORY");
  $("heading").textContent =
    current === 0 ? "Welcome!" : current === 1 ? "A little introduction" : "The Little Seed";
  $("caption").innerHTML = renderHighlightedCaption(s.caption, s.keywords || []);
  renderCueCard(s.cues || []);
  applyViewMode();

  $("actionEmoji").textContent = s.emoji || "🎭";
  $("hint").textContent = s.hint;
  $("prev").disabled = current === 0;
  $("next").disabled = current === scenes.length - 1;
  $("playPart").disabled = !s.audio;

  setPracticeStatus("");
  updateMemoryStrip();
  loadSceneAudio(s);
  preloadNextScene(current);
}

function playCurrent(mode) {
  if (!scenes[current].audio) return;
  playMode = mode;
  setPracticeStatus("");
  audio.playbackRate = playbackRate;
  audio.play();
}

$("play").onclick = () => {
  if (audio.ended || audio.currentTime >= (audio.duration || 0) - 0.05) {
    audio.currentTime = 0;
  }
  playCurrent("all");
};

$("playPart").onclick = () => {
  audio.currentTime = 0;
  playCurrent("part");
};

$("pause").onclick = () => {
  playMode = "stopped";
  audio.pause();
};

$("restart").onclick = () => {
  show(0);
  playCurrent("all");
};

$("prev").onclick = () => {
  playMode = "stopped";
  show(current - 1);
};

$("next").onclick = () => {
  playMode = "stopped";
  show(current + 1);
};

$("viewModeBtn").onclick = () => {
  const order = ["full", "cues", "picture"];
  viewMode = order[(order.indexOf(viewMode) + 1) % order.length];
  applyViewMode();
};

$("speedBtn").onclick = () => {
  playbackRate = playbackRate === 1 ? 0.85 : 1;
  audio.playbackRate = playbackRate;
  const slow = playbackRate < 1;
  $("speedBtn").textContent = slow ? "🐢 Speed: 0.85x" : "🐢 Speed: 1x";
  $("speedBtn").classList.toggle("active", slow);
  $("speedBtn").setAttribute("aria-pressed", String(slow));
};

$("practiceBtn").onclick = () => {
  autoPause = !autoPause;
  $("practiceBtn").textContent = autoPause ? "🔁 Auto-Pause: On" : "🔁 Auto-Pause: Off";
  $("practiceBtn").classList.toggle("active", autoPause);
  $("practiceBtn").setAttribute("aria-pressed", String(autoPause));
  if (!autoPause) setPracticeStatus("");
};

$("fullscreenBtn").onclick = async () => {
  if (!document.fullscreenElement) {
    await document.documentElement.requestFullscreen?.();
  } else {
    await document.exitFullscreen?.();
  }
};

document.addEventListener("fullscreenchange", () => {
  $("fullscreenBtn").textContent = document.fullscreenElement ? "⛶ Exit Fullscreen" : "⛶ Fullscreen";
});

// Voice Recorder
$("recordBtn").onclick = async () => {
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    return;
  }

  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
    setPracticeStatus("🎙️ Voice recording is not supported in this browser.");
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recordedChunks = [];
    mediaRecorder = new MediaRecorder(stream);

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) recordedChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(recordedChunks, { type: "audio/webm" });
      if (recordedAudioUrl) URL.revokeObjectURL(recordedAudioUrl);
      recordedAudioUrl = URL.createObjectURL(blob);
      $("playRecordBtn").hidden = false;
      $("recordBtn").textContent = "🎙️ Record Again";
      $("recordBtn").classList.remove("recording");
      $("recordBtn").setAttribute("aria-pressed", "false");
      setPracticeStatus("✅ Great job! Tap 'Play My Voice' to listen.");
    };

    audio.pause();
    playMode = "stopped";
    mediaRecorder.start();
    $("recordBtn").textContent = "⏹️ Stop Recording";
    $("recordBtn").classList.add("recording");
    $("recordBtn").setAttribute("aria-pressed", "true");
    setPracticeStatus("🎙️ Listening... speak this part now!");
  } catch {
    setPracticeStatus("🎙️ Please allow microphone access to record your voice.");
  }
};

$("playRecordBtn").onclick = () => {
  if (!recordedAudioUrl) return;
  if (recordedPlayer) recordedPlayer.pause();
  recordedPlayer = new Audio(recordedAudioUrl);
  recordedPlayer.play();
};

// Story Order Mini-Game
function toggleGame(showGame) {
  $("storyView").hidden = showGame;
  $("timelineBar").hidden = showGame;
  $("gameView").hidden = !showGame;
  $("gameBtn").classList.toggle("active", showGame);
  $("gameBtn").setAttribute("aria-pressed", String(showGame));
  if (showGame) {
    playMode = "stopped";
    audio.pause();
    initGame();
  }
}

function initGame() {
  gameStep = 0;
  $("gameFeedback").textContent = "";
  $("gamePrompt").innerHTML = `Tap picture <strong>1 of ${storyCards.length}</strong> to build the story!`;

  const slots = $("gameSlots");
  slots.innerHTML = "";
  storyCards.forEach((_, idx) => {
    const slot = document.createElement("div");
    slot.className = "game-slot";
    slot.id = `slot-${idx}`;
    slot.textContent = `Step ${idx + 1}`;
    slots.appendChild(slot);
  });

  const shuffled = [...storyCards].sort(() => Math.random() - 0.5);
  const choices = $("gameChoices");
  choices.innerHTML = "";
  shuffled.forEach((card) => {
    const btn = document.createElement("button");
    btn.className = "game-card";
    btn.innerHTML = `<span class="card-emoji">${card.emoji}</span>${card.label}`;
    btn.onclick = () => handleGamePick(card, btn);
    choices.appendChild(btn);
  });
}

function handleGamePick(card, btn) {
  if (card.id === gameStep) {
    const slot = $(`slot-${gameStep}`);
    slot.classList.add("filled");
    slot.innerHTML = `<span class="slot-emoji">${card.emoji}</span>${card.label}`;
    btn.disabled = true;
    gameStep++;

    if (gameStep === storyCards.length) {
      $("gamePrompt").innerHTML = "🎉 <strong>Yay! You know the whole story!</strong>";
      $("gameFeedback").textContent = "⭐ Amazing memory, Anvi!";
      launchConfetti();
    } else {
      $("gamePrompt").innerHTML = `Great! Now tap picture <strong>${gameStep + 1} of ${storyCards.length}</strong>!`;
      $("gameFeedback").textContent = `✅ Yes! ${card.emoji} ${card.label}!`;
    }
  } else {
    btn.classList.remove("shake");
    void btn.offsetWidth;
    btn.classList.add("shake");
    $("gameFeedback").textContent = "💡 Try again! Think what comes next in the story.";
  }
}

$("gameBtn").onclick = () => toggleGame($("gameView").hidden);
$("gameResetBtn").onclick = initGame;
$("gameBackBtn").onclick = () => toggleGame(false);

document.querySelectorAll(".mem-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    toggleGame(false);
    playMode = "stopped";
    show(Number(btn.dataset.part));
  });
});

document.addEventListener("keydown", (e) => {
  if (!$("gameView").hidden) return;
  if (e.target && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;

  if (e.code === "Space") {
    e.preventDefault();
    if (audio.paused) {
      playCurrent(playMode === "part" ? "part" : "all");
    } else {
      playMode = "stopped";
      audio.pause();
    }
  } else if (e.code === "ArrowLeft" && current > 0) {
    e.preventDefault();
    playMode = "stopped";
    show(current - 1);
  } else if (e.code === "ArrowRight" && current < scenes.length - 1) {
    e.preventDefault();
    playMode = "stopped";
    show(current + 1);
  }
});

audio.addEventListener("timeupdate", () => {
  const t = audio.currentTime;
  const duration = audio.duration;
  if (Number.isFinite(duration) && duration > 0) {
    $("fill").style.width = (t / duration) * 100 + "%";
  }
  $("elapsed").textContent = fmt(t);
});

audio.addEventListener("loadedmetadata", () => {
  $("total").textContent = fmt(audio.duration);
});

audio.addEventListener("ended", () => {
  $("fill").style.width = "100%";
  $("elapsed").textContent = $("total").textContent;

  practicedParts.add(current);
  updateStars();

  if (current === scenes.length - 1) {
    launchConfetti();
  }

  if (playMode === "all" && current < scenes.length - 1) {
    if (autoPause) {
      playMode = "stopped";
      setPracticeStatus("⏸ Your turn to repeat this part! Press Next → when ready.");
      return;
    }
    show(current + 1);
    playCurrent("all");
    return;
  }

  playMode = "stopped";
});

updateStars();
show(0);
