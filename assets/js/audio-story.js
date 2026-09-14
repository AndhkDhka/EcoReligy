/**
 * audio-story.js — Audio Story Mode
 *
 * Design decision: the site has no backend and no audio asset pipeline,
 * so pre-recorded narration isn't feasible without a real production
 * budget. Instead this uses the browser's native SpeechSynthesis API to
 * narrate each destination's `story` paragraphs on demand — zero
 * additional payload, works offline after first load, and gracefully
 * disables itself on unsupported browsers. When real voice-over
 * recordings exist, swap `speakStory()`'s body for an <audio> element
 * pointed at the recorded file — the button wiring stays identical.
 */
const AudioStory = (() => {
  let utterance = null;
  let speaking = false;

  function supported() {
    return "speechSynthesis" in window;
  }

  function pickVoice(lang) {
    const voices = window.speechSynthesis.getVoices();
    const wanted = lang === "id" ? "id" : "en";
    return voices.find((v) => v.lang.toLowerCase().startsWith(wanted)) || voices[0];
  }

  function stop() {
    if (supported()) window.speechSynthesis.cancel();
    speaking = false;
    document.querySelectorAll("[data-story-toggle]").forEach(setButtonIdle);
  }

  function setButtonIdle(btn) {
    btn.classList.remove("is-playing");
    const label = btn.querySelector("[data-story-label]");
    if (label) label.textContent = window.I18N ? I18N.t("listen_story") : "Listen to Story";
    const icon = btn.querySelector("i[data-lucide]");
    if (icon) icon.setAttribute("data-lucide", "volume-2");
  }

  function setButtonPlaying(btn) {
    btn.classList.add("is-playing");
    const label = btn.querySelector("[data-story-label]");
    if (label) label.textContent = window.I18N ? I18N.t("stop_story") : "Stop";
    const icon = btn.querySelector("i[data-lucide]");
    if (icon) icon.setAttribute("data-lucide", "square");
  }

  function speak(text, btn) {
    if (!supported()) return;
    window.speechSynthesis.cancel();
    utterance = new SpeechSynthesisUtterance(text);
    const lang = window.I18N ? I18N.getLang() : "id";
    utterance.lang = lang === "id" ? "id-ID" : "en-US";
    const voice = pickVoice(lang);
    if (voice) utterance.voice = voice;
    utterance.rate = 0.95;
    utterance.pitch = 1;

    utterance.onstart = () => {
      speaking = true;
      if (btn) setButtonPlaying(btn);
    };
    utterance.onend = utterance.onerror = () => {
      speaking = false;
      if (btn) setButtonIdle(btn);
    };
    window.speechSynthesis.speak(utterance);
  }

  function bind(root = document) {
    root.querySelectorAll("[data-story-toggle]").forEach((btn) => {
      if (btn.dataset.storyBound) return;
      btn.dataset.storyBound = "1";
      if (!supported()) {
        btn.disabled = true;
        btn.title = "Audio narration isn't supported in this browser";
        btn.classList.add("opacity-40", "cursor-not-allowed");
        return;
      }
      btn.addEventListener("click", () => {
        if (speaking) {
          stop();
          return;
        }
        const text = btn.dataset.storyText || "";
        speak(text, btn);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => bind());
  document.addEventListener("ejg:content-rendered", () => bind());
  window.addEventListener("beforeunload", stop);

  return { bind, speak, stop, supported };
})();

if (typeof window !== "undefined") window.AudioStory = AudioStory;
