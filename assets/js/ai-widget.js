/**
 * ai-widget.js — Floating EcoReligi AI Assistant (UI layer)
 *
 * INDEPENDENT FEATURE NOTICE: this widget is a smart-tourism companion
 * available on every page. It does NOT participate in the Booking flow
 * or the QR Journey / Track Journey workflow — it only answers Gresik
 * tourism questions and links out to those flows via plain buttons.
 *
 * Talks exclusively to `AIService.ask()` — see aiService.js for the
 * JSON knowledge base, domain guardrail, and provider-swap architecture.
 * This file only owns rendering, conversation history, action buttons,
 * related-destination chips, copy/clear, and the launcher button.
 */
const AIWidget = (() => {
  const HISTORY_KEY = window.APP_CONFIG?.storageKeys?.aiHistory || "ejg_ai_history";
  let panel, log, form, input, launcher, thinkingEl, clearBtn;
  let history = [];

  function loadHistory() {
    try {
      history = JSON.parse(sessionStorage.getItem(HISTORY_KEY)) || [];
    } catch {
      history = [];
    }
  }

  function saveHistory() {
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-20)));
  }

  function escapeHtml(str) {
    const d = document.createElement("div");
    d.textContent = str;
    return d.innerHTML;
  }

  function t(key, fallback) {
    return window.I18N ? I18N.t?.(key) || fallback : fallback;
  }

  /** Renders one chat bubble. `msg` = { role, text, actions?, related? } */
  function bubble(msg) {
    const { role, text, actions = [], related = [] } = msg;
    const div = document.createElement("div");
    div.className = `ai-bubble ai-bubble-${role}`;

    const content = document.createElement("div");
    content.className = "ai-bubble-content";
    content.innerHTML = text
      .split("\n")
      .map((line) => (line.trim() ? `<p>${escapeHtml(line).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>` : ""))
      .join("");
    div.appendChild(content);

    if (role === "ai" && actions.length) {
      const wrap = document.createElement("div");
      wrap.className = "ai-actions";
      actions.forEach((a) => {
        const btn = document.createElement("a");
        btn.className = "ai-action-btn";
        btn.href = a.url;
        if (/^https?:\/\//.test(a.url)) {
          btn.target = "_blank";
          btn.rel = "noopener";
        }
        btn.dataset.aiActionType = a.type;
        btn.innerHTML = `<i data-lucide="${actionIcon(a.type)}" class="w-3.5 h-3.5"></i><span>${escapeHtml(a.label)}</span>`;
        wrap.appendChild(btn);
      });
      div.appendChild(wrap);
    }

    if (role === "ai" && related.length) {
      const wrap = document.createElement("div");
      wrap.className = "ai-related";
      const label = document.createElement("p");
      label.className = "ai-related-title";
      label.textContent = t("ai_related_title", "Related destinations");
      wrap.appendChild(label);
      const chips = document.createElement("div");
      chips.className = "ai-related-chips";
      related.forEach((r) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "ai-related-chip";
        chip.textContent = r.name;
        chip.dataset.aiSuggestion = r.question;
        chips.appendChild(chip);
      });
      wrap.appendChild(chips);
      div.appendChild(wrap);
    }

    if (role === "ai" && text) {
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "ai-copy-btn";
      copyBtn.title = t("ai_copy", "Copy answer");
      copyBtn.innerHTML = `<i data-lucide="copy" class="w-3 h-3"></i>`;
      copyBtn.addEventListener("click", () => copyAnswer(copyBtn, text));
      div.appendChild(copyBtn);
    }

    return div;
  }

  function actionIcon(type) {
    return (
      {
        destination: "map-pin",
        culinary: "utensils",
        product: "shopping-bag",
        maps: "navigation",
        booking: "calendar-check",
        history: "book-open",
      }[type] || "external-link"
    );
  }

  async function copyAnswer(btn, text) {
    try {
      await navigator.clipboard.writeText(text.replace(/\*\*/g, ""));
      const original = btn.innerHTML;
      btn.innerHTML = `<i data-lucide="check" class="w-3 h-3"></i>`;
      if (window.lucide) lucide.createIcons();
      setTimeout(() => {
        btn.innerHTML = original;
        if (window.lucide) lucide.createIcons();
      }, 1500);
    } catch {
      /* clipboard unavailable — fail silently, non-critical UX affordance */
    }
  }

  function scrollToBottom() {
    log.scrollTop = log.scrollHeight;
  }

  function renderHistory() {
    log.innerHTML = "";
    if (!history.length) {
      const lang = window.I18N ? I18N.getLang() : "id";
      const greet =
        lang === "id"
          ? "Halo! 👋 Saya EcoReligi AI, asisten wisata digital Gresik. Tanyakan apa saja soal wisata religi, sejarah, kuliner, budaya, atau UMKM Gresik."
          : "Hi! 👋 I'm EcoReligi AI, your digital tourism guide for Gresik. Ask me anything about religious tourism, history, culinary, culture, or UMKM.";
      log.appendChild(bubble({ role: "ai", text: greet }));
      if (window.lucide) lucide.createIcons();
      return;
    }
    history.forEach((m) => log.appendChild(bubble(m)));
    if (window.lucide) lucide.createIcons();
    scrollToBottom();
  }

  function setThinking(on) {
    if (on) {
      thinkingEl = document.createElement("div");
      thinkingEl.className = "ai-bubble ai-bubble-ai ai-thinking";
      thinkingEl.innerHTML = `<span class="ai-dot"></span><span class="ai-dot"></span><span class="ai-dot"></span>`;
      log.appendChild(thinkingEl);
      scrollToBottom();
    } else if (thinkingEl) {
      thinkingEl.remove();
      thinkingEl = null;
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    input.disabled = true;

    history.push({ role: "user", text });
    log.appendChild(bubble({ role: "user", text }));
    scrollToBottom();
    setThinking(true);

    const lang = window.I18N ? I18N.getLang() : "id";
    const res = await AIService.ask(text, { lang, history });

    setThinking(false);
    const aiMsg = { role: "ai", text: res.text, actions: res.actions || [], related: res.related || [] };
    history.push(aiMsg);
    log.appendChild(bubble(aiMsg));
    if (window.lucide) lucide.createIcons();
    scrollToBottom();
    saveHistory();
    input.disabled = false;
    input.focus();
  }

  function clearConversation() {
    history = [];
    saveHistory();
    renderHistory();
  }

  function open() {
    panel.classList.add("show");
    launcher.classList.add("ai-open");
    document.body.classList.add("ai-modal-open");
    setTimeout(() => input?.focus(), 200);
  }

  function close() {
    panel.classList.remove("show");
    launcher.classList.remove("ai-open");
    document.body.classList.remove("ai-modal-open");
  }

  function toggle() {
    panel.classList.contains("show") ? close() : open();
  }

  function init() {
    if (window.APP_CONFIG && APP_CONFIG.features && !APP_CONFIG.features.aiAssistant) return;
    panel = document.getElementById("ai-panel");
    log = document.getElementById("ai-log");
    form = document.getElementById("ai-form");
    input = document.getElementById("ai-input");
    launcher = document.getElementById("ai-launcher");
    clearBtn = document.querySelector("[data-ai-clear]");
    if (!panel || !launcher) return;

    // Warm the knowledge base in the background so the first answer is fast.
    if (window.AIService?.loadKB) AIService.loadKB();

    loadHistory();
    renderHistory();

    launcher.addEventListener("click", toggle);
    panel.querySelectorAll("[data-ai-close]").forEach((b) => b.addEventListener("click", close));
    form.addEventListener("submit", handleSubmit);
    clearBtn?.addEventListener("click", clearConversation);

    panel.querySelectorAll("[data-ai-suggestion]").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.dataset.aiSuggestion;
        form.dispatchEvent(new Event("submit"));
      });
    });

    // Related-destination chips and future suggestion chips are rendered
    // dynamically inside `log`, so delegate the click handler there too.
    log.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-ai-suggestion]");
      if (!chip) return;
      input.value = chip.dataset.aiSuggestion;
      form.dispatchEvent(new Event("submit"));
    });

    document.addEventListener("ejg:lang-changed", () => {
      if (!history.length) renderHistory();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("show")) close();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
  return { open, close, toggle, clearConversation };
})();

if (typeof window !== "undefined") window.AIWidget = AIWidget;
