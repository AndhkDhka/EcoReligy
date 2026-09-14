/**
 * aiService.js
 * ─────────────────────────────────────────────────────────────
 * AI SERVICE LAYER — the only file the AI Assistant UI talks to.
 *
 * EcoReligi AI Assistant is an INDEPENDENT smart-tourism feature.
 * It is NOT part of the booking flow and NOT part of the QR Journey /
 * Track Journey workflow — it is a floating digital guide available on
 * every page, purely for answering questions about Gresik tourism.
 *
 * Why this file exists:
 * The frontend must stay ready for a real backend (OpenAI / Gemini /
 * a local LLM / RAG service) without a UI rewrite. The pattern used
 * here is a small strategy interface:
 *
 *     AIService.ask(userMessage, context) -> Promise<AIResponse>
 *
 * `ai-widget.js` (the UI) only ever calls `AIService.ask(...)`. It has
 * no idea whether the answer came from the local JSON knowledge base,
 * a fetch() to OpenAI, or a local Ollama server. Swapping providers is
 * a one-line change: `AIService.setProvider("openai")`.
 *
 * KNOWLEDGE BASE
 * Answers are NOT hardcoded in this file. They are loaded from JSON
 * documents in `assets/data/knowledge/`:
 *   history.json · tourism.json · culinary.json · umkm.json ·
 *   culture.json · events.json · faq.json
 * This file only contains the SEARCH/RANKING logic and the response
 * formatting — the actual facts live in data files a non-developer
 * (or a future CMS) can edit without touching JavaScript.
 * ─────────────────────────────────────────────────────────────
 */

const AIService = (() => {
  const KB_BASE_PATH = "assets/data/knowledge/";
  const KB_FILES = ["history", "tourism", "culinary", "umkm", "culture", "events", "faq"];

  /* ================================================================
   * 1. DOMAIN GUARDRAIL
   * The assistant must ONLY discuss Gresik. This keyword gate runs
   * BEFORE any provider is called, so even a future GPT/Gemini
   * backend inherits the same refusal behaviour for free — the
   * system prompt below is what you'd send as the `system` field to
   * a real LLM provider.
   * ================================================================ */
  const SYSTEM_PROMPT = `You are EcoReligi AI, a warm and knowledgeable digital tourism guide for Kabupaten Gresik, East Java, Indonesia.
You ONLY answer questions about Gresik — its religious tourism (Wali Songo tombs), heritage sites, history, culinary, UMKM/local products, culture, events, travel tips, transportation, routes, opening hours, and ticket information.
If a question is unrelated to Gresik, politely decline and redirect the visitor back to what you can help with.
Keep answers concise, warm, and specific to Gresik. Never invent facts about places outside Gresik.
You are an independent smart-tourism feature — never claim to be part of the booking flow or the QR Journey/Track Journey system.`;

  const TOPIC_KEYWORDS = [
    "gresik", "wali songo", "walisongo", "sunan giri", "sunan", "malik ibrahim",
    "maulana", "maulana ishaq", "sunan prapen", "siti fatimah", "fatimah binti maimun",
    "bandar grissee", "grissee", "kampung kemasan", "kemasan", "kota lama", "museum sunan giri",
    "pudak", "nasi krawu", "krawu", "otak-otak", "otak otak", "otak bandeng", "bandeng",
    "sego menir", "rujak cingur", "cingur", "songkok", "batik", "damar kurung",
    "kerajinan", "oleh-oleh", "oleh oleh", "umkm", "produk lokal",
    "ziarah", "wisata religi", "wisata", "kuliner", "religi", "makam", "masjid", "mosque",
    "santri", "islam java", "east java", "jawa timur", "trip gresik", "kunjungan",
    "passport", "paspor", "checkpoint", "booking", "wisata sejarah", "pelabuhan",
    "harbour", "harbor", "trip", "tour", "itinerary", "map", "peta", "event", "festival",
    "acara", "haul", "budaya", "culture", "history", "sejarah", "rute", "transportasi",
    "jam buka", "tiket", "opening hours", "ticket"
  ];

  function isOnTopic(message) {
    const m = message.toLowerCase();
    if (TOPIC_KEYWORDS.some((k) => m.includes(k))) return true;
    // Fallback: allow short greetings / generic travel questions to pass
    // through to the local KB, which will itself answer narrowly.
    const GENERIC_TRAVEL = ["hello", "hi", "halo", "hai", "help", "bantuan", "recommend", "rekomendasi", "itinerary", "jam buka", "open hours", "how to get", "cara ke", "dimana", "where is"];
    return GENERIC_TRAVEL.some((k) => m.includes(k));
  }

  const OFF_TOPIC_REPLY_ID =
    "Maaf, saya adalah EcoReligi AI yang hanya memberikan informasi mengenai wisata, sejarah, kuliner, budaya, UMKM, dan destinasi di Kabupaten Gresik.";
  const OFF_TOPIC_REPLY_EN =
    "Sorry, I'm EcoReligi AI and I can only provide information about tourism, history, culinary, culture, UMKM, and destinations in Kabupaten Gresik.";

  /* ================================================================
   * 2. KNOWLEDGE BASE LOADER
   * Fetches every JSON file once, caches the merged list, and never
   * blocks the UI thread — ai-widget.js just awaits AIService.ask().
   * ================================================================ */
  let kbEntries = null; // merged array once loaded
  let kbPromise = null;

  async function loadKB() {
    if (kbEntries) return kbEntries;
    if (kbPromise) return kbPromise;

    kbPromise = (async () => {
      const results = await Promise.allSettled(
        KB_FILES.map((f) => fetch(`${KB_BASE_PATH}${f}.json`).then((r) => {
          if (!r.ok) throw new Error(`Failed to load ${f}.json`);
          return r.json();
        }))
      );
      let merged = [];
      results.forEach((res, i) => {
        if (res.status === "fulfilled" && Array.isArray(res.value)) {
          merged = merged.concat(res.value);
        } else {
          console.warn(`AIService: could not load knowledge file "${KB_FILES[i]}.json"`, res.reason);
        }
      });
      kbEntries = merged;
      return merged;
    })();

    return kbPromise;
  }

  /* ================================================================
   * 3. SEARCH / RANKING ENGINE
   * Scores every KB entry against the user's message using keyword
   * phrase matches (weighted by phrase length) plus loose word
   * overlap with the entry name. No answers are generated here —
   * only which entry (or entries) best answer the question.
   * ================================================================ */
  function normalize(str) {
    return (str || "").toLowerCase().trim();
  }

  function scoreEntry(message, entry) {
    const m = normalize(message);
    let score = 0;

    (entry.keywords || []).forEach((kw) => {
      const k = normalize(kw);
      if (k && m.includes(k)) {
        // Longer, more specific phrases score higher than generic single words.
        score += 5 + k.split(" ").length * 2;
      }
    });

    const nameWords = normalize(tr(entry.name)).split(/\s+/).filter((w) => w.length > 3);
    const msgWords = m.split(/\s+/);
    nameWords.forEach((w) => {
      if (msgWords.includes(w)) score += 2;
    });

    return score;
  }

  function search(message, entries, limit = 1) {
    const scored = entries
      .map((entry) => ({ entry, score: scoreEntry(message, entry) }))
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map((s) => s.entry);
  }

  /* ================================================================
   * 4. LOOKUP HELPERS
   * Resolve related destination / culinary / UMKM ids to display
   * names, so the UI can render "Suggested related destinations"
   * chips without needing to know the KB's internal shape.
   * ================================================================ */
  function buildNameIndex(entries) {
    const idx = {};
    entries.forEach((e) => {
      if (e.type === "tourism") idx[e.id] = tr(e.name);
    });
    // Also index by destinationId / culinaryId / productId so cross-
    // references from other entry types resolve to the same names.
    entries.forEach((e) => {
      if (e.destinationId && !idx[e.destinationId]) idx[e.destinationId] = e.name;
      if (e.culinaryId && !idx[e.culinaryId]) idx[e.culinaryId] = e.name;
      if (e.productId && !idx[e.productId]) idx[e.productId] = e.name;
    });
    return idx;
  }

  /* ================================================================
   * 5. ANSWER + ACTIONS + RELATED BUILDER
   * Turns a matched KB entry into { text, actions, related }.
   * `actions` powers the action buttons ("Open Destination Page",
   * "Open Google Maps", "Book This Journey", "Read Full History").
   * `related` powers the "suggested related destinations" chips.
   * ================================================================ */
  const ACTION_LABELS = {
    destination: { id: "Buka Halaman Destinasi", en: "Open Destination Page" },
    culinary: { id: "Lihat Halaman Kuliner", en: "View Culinary Page" },
    product: { id: "Lihat Halaman Produk", en: "View Product Page" },
    maps: { id: "Buka Google Maps", en: "Open Google Maps" },
    booking: { id: "Pesan Perjalanan Ini", en: "Book This Journey" },
    history: { id: "Baca Sejarah Lengkap", en: "Read Full History" },
  };

  function googleMapsUrl(query) {
    const base = window.APP_CONFIG?.maps?.googleMapsSearchBase || "https://www.google.com/maps/search/?api=1&query=";
    return base + encodeURIComponent(query);
  }

  function buildActions(entry, lang) {
    const wanted = entry.actions || [];
    const actions = [];

    if (wanted.includes("destination") && entry.destinationId) {
      actions.push({ type: "destination", label: ACTION_LABELS.destination[lang], url: `destination.html?id=${entry.destinationId}` });
    }
    if (wanted.includes("culinary") && entry.culinaryId) {
      actions.push({ type: "culinary", label: ACTION_LABELS.culinary[lang], url: `culinary.html#${entry.culinaryId}` });
    }
    if (wanted.includes("product") && entry.productId) {
      actions.push({ type: "product", label: ACTION_LABELS.product[lang], url: `products.html#${entry.productId}` });
    }
    if (wanted.includes("maps") && entry.location?.mapsQuery) {
      actions.push({ type: "maps", label: ACTION_LABELS.maps[lang], url: googleMapsUrl(entry.location.mapsQuery) });
    }
    if (wanted.includes("booking")) {
      actions.push({ type: "booking", label: ACTION_LABELS.booking[lang], url: "booking.html" });
    }
    if (wanted.includes("history")) {
      const url = entry.destinationId ? `destination.html?id=${entry.destinationId}` : "timeline.html";
      actions.push({ type: "history", label: ACTION_LABELS.history[lang], url });
    }
    return actions;
  }

  function buildRelated(entry, nameIndex, lang) {
    const ids = [
      ...(entry.relatedDestinations || []),
      ...(entry.relatedCulinary || []),
      ...(entry.relatedUmkm || []),
    ];
    const seen = new Set();
    const related = [];
    ids.forEach((id) => {
      const name = nameIndex[id];
      if (name && !seen.has(name)) {
        seen.add(name);
        related.push({
          id,
          name,
          question: lang === "id" ? `Ceritakan tentang ${name}` : `Tell me about ${name}`,
        });
      }
    });
    return related.slice(0, 4);
  }

  function formatAnswer(entry, lang) {
    const parts = [];
    if (entry.summary?.[lang]) parts.push(entry.summary[lang]);
    if (entry.details?.[lang]) parts.push(entry.details[lang]);
    if (entry.facts?.[lang]?.length) {
      const bullets = entry.facts[lang].map((f) => `• ${f}`).join("\n");
      parts.push(bullets);
    }
    if (entry.type === "events" && entry.month?.[lang]) {
      const when = lang === "id" ? `Waktu: ${entry.month[lang]}` : `When: ${entry.month[lang]}`;
      parts.splice(1, 0, when);
    }
    if (entry.priceRange) {
      parts.push(lang === "id" ? `Kisaran harga: ${entry.priceRange}` : `Price range: ${entry.priceRange}`);
    }
    if (entry.price) {
      parts.push(lang === "id" ? `Harga: ${entry.price}` : `Price: ${entry.price}`);
    }
    return parts.join("\n\n");
  }

  function noMatchAnswer(lang) {
    return lang === "id"
      ? "Saya belum punya jawaban pasti untuk itu, tapi saya bisa cerita tentang Sunan Giri, Maulana Malik Ibrahim, Bandar Grissee, Kampung Kemasan, kuliner khas, atau produk UMKM Gresik. Mau tanya yang mana?"
      : "I don't have a confident answer for that yet, but I can tell you about Sunan Giri, Maulana Malik Ibrahim, Bandar Grissee, Kampung Kemasan, local culinary, or Gresik's UMKM products. What would you like to know?";
  }

  async function localAnswer(message, lang) {
    const entries = await loadKB();
    if (!entries.length) {
      // KB failed to load (e.g. opened via file:// without a local server).
      return {
        text:
          lang === "id"
            ? "Basis pengetahuan sedang tidak tersedia. Pastikan situs ini dijalankan lewat server lokal (bukan dibuka langsung dari file) agar data JSON dapat dimuat."
            : "The knowledge base is unavailable right now. Please make sure this site is served from a local server (not opened directly as a file) so the JSON data can load.",
        actions: [],
        related: [],
      };
    }

    const greeting = /^(hi|hello|halo+|hai|hey|assalamualaikum)\b/i.test(message.trim());
    const matches = greeting ? entries.filter((e) => e.id === "greeting") : search(message, entries, 1);

    if (!matches.length) {
      return { text: noMatchAnswer(lang), actions: [], related: [] };
    }

    const entry = matches[0];
    const nameIndex = buildNameIndex(entries);
    return {
      text: formatAnswer(entry, lang),
      actions: buildActions(entry, lang),
      related: buildRelated(entry, nameIndex, lang),
    };
  }

  /* ================================================================
   * 6. PROVIDER REGISTRY
   * Each provider implements: async send(message, context) -> AIReply
   * `context` = { lang, history: [{role, text}] }
   * `AIReply` = { text, actions?, related? }
   * ================================================================ */
  const providers = {
    local: {
      name: "Local Knowledge Base",
      async send(message, context) {
        // Simulate a small thinking delay so the UI's typing indicator
        // reads naturally — remove once a real network call exists.
        await new Promise((r) => setTimeout(r, 350 + Math.random() * 350));
        return localAnswer(message, context.lang);
      },
    },

    // ---- Stubs below show EXACTLY how to wire a real backend later ----
    // Each stub is intentionally minimal: same signature as `local`,
    // so `ai-widget.js` never needs to change. A real backend can also
    // return `actions`/`related` (e.g. from a RAG source) if desired.
    openai: {
      name: "OpenAI",
      async send(message, context) {
        const res = await fetch("/api/ai/openai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system: SYSTEM_PROMPT,
            message,
            history: context.history,
            lang: context.lang,
          }),
        });
        if (!res.ok) throw new Error("OpenAI backend error");
        const data = await res.json();
        return { text: data.reply, actions: data.actions || [], related: data.related || [] };
      },
    },
    gemini: {
      name: "Google Gemini",
      async send(message, context) {
        const res = await fetch("/api/ai/gemini", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ system: SYSTEM_PROMPT, message, history: context.history, lang: context.lang }),
        });
        if (!res.ok) throw new Error("Gemini backend error");
        const data = await res.json();
        return { text: data.reply, actions: data.actions || [], related: data.related || [] };
      },
    },
    ollama: {
      name: "Ollama (local LLM)",
      async send(message, context) {
        const res = await fetch("http://localhost:11434/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "llama3",
            prompt: `${SYSTEM_PROMPT}\n\nUser: ${message}`,
            stream: false,
          }),
        });
        if (!res.ok) throw new Error("Ollama backend error");
        const data = await res.json();
        return { text: data.response, actions: [], related: [] };
      },
    },
    "local-rag": {
      name: "Local RAG Service",
      async send(message, context) {
        const res = await fetch("/api/ai/rag", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message, history: context.history, lang: context.lang }),
        });
        if (!res.ok) throw new Error("RAG backend error");
        const data = await res.json();
        return { text: data.reply, actions: data.actions || [], related: data.related || [] };
      },
    },
  };

  let currentProvider = "local";

  function setProvider(name) {
    if (!providers[name]) throw new Error(`Unknown AI provider: ${name}`);
    currentProvider = name;
  }

  function getProvider() {
    return currentProvider;
  }

  /**
   * Public entry point used by ai-widget.js.
   * Applies the domain guardrail, then delegates to the active provider.
   * Returns: { text, refused, provider, actions, related, error? }
   */
  async function ask(message, context = {}) {
    const lang = context.lang || (window.I18N ? window.I18N.getLang() : "id");
    const history = context.history || [];

    if (!message || !message.trim()) {
      return { text: "", refused: false, actions: [], related: [] };
    }

    if (!isOnTopic(message)) {
      const text = lang === "id" ? OFF_TOPIC_REPLY_ID : OFF_TOPIC_REPLY_EN;
      return { text, refused: true, provider: "guardrail", actions: [], related: [] };
    }

    try {
      const reply = await providers[currentProvider].send(message, { lang, history });
      return {
        text: reply.text,
        refused: false,
        provider: currentProvider,
        actions: reply.actions || [],
        related: reply.related || [],
      };
    } catch (err) {
      console.error("AIService error:", err);
      const fallback =
        lang === "id"
          ? "Maaf, asisten sedang mengalami gangguan. Silakan coba lagi sebentar lagi."
          : "Sorry, the assistant is having trouble right now. Please try again shortly.";
      return { text: fallback, refused: false, provider: currentProvider, error: true, actions: [], related: [] };
    }
  }

  return { ask, setProvider, getProvider, SYSTEM_PROMPT, providers, loadKB };
})();

if (typeof window !== "undefined") window.AIService = AIService;
