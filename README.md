# 🌱 Anvi's Little Seed Story

An interactive, kid-friendly storytelling practice web app built for Junior KG competition preparation.

## Features

- **11-Part Story Narration**: Dedicated voice audio and illustrations for each part of the story.
- **3-Step Text Mode**: Switch between **Full Text** (with highlighted key words), **Cue Words** (emoji memory triggers), and **Picture Only** (stage practice).
- **Action & Gesture Prompts**: Animated emoji cues paired with stage hints for muscle memory.
- **Auto-Pause & Speed Control**: Practice at `0.85x` or `1x` speed, or enable **Auto-Pause** to repeat each line aloud.
- **Voice Recorder**: Record Anvi's voice and play it back immediately to practice clarity and confidence.
- **Story Order Mini-Game**: Tap the 6 story picture cards (`🌱 Seed → ☀️ Sun → 🌧️ Rain → 🍃 Leaves → 🌼 Flower → 🐝 Friends`) in order to reinforce the story sequence.
- **Stars & Celebration**: Tracks parts practiced (`⭐`) and celebrates completion with confetti.
- **Keyboard Shortcuts**: `Space` to Play/Pause, `←` / `→` to move between parts, and **Fullscreen** mode.

## Project Structure

- `index.html`, `styles.css`, `app.js` — Multi-file static web app
- `assets/images/` — 6 story illustrations
- `assets/audio/` — Part-wise MP3 files (`part_01_...` to `part_11_...`)
- `anvistory.html` — Self-contained single-file HTML bundle with all CSS, JS, images, and audio embedded for offline use

## Usage

- **Multi-file**: Serve the folder with any static server (or open `index.html` in a browser).
- **Single-file offline**: Open `anvistory.html` directly in any browser.
