(() => {
  const STORAGE_KEY = "yess-free-gemini-ultra";
  const POST_RE =
    /^(https?:\/\/)?(www\.|mobile\.)?(x|twitter)\.com\/iiamjeph\/status\/\d+([\/?#]\S*)?$/i;
  const AWAY_MS = 5000;
  const NEXT_FALLBACK_MS = 8000;
  const POPUP_DELAY_MS = 1200;

  const I18N = {
    en: {
      langName: "English",
      headline: "Open the drop.",
      subtitle:
        "Paste any @iiamjeph post link, follow on X, and your Free Gemini Ultra link opens.",
      step1Short: "Step 1",
      step1Title: "Paste a post link",
      step2Short: "Step 2",
      step2Title: "Follow @iiamjeph",
      unlockShort: "Unlock",
      unlockTitle: "Open the link",
      howItWorks: "How it works",
      step1Badge: "Step 1 of 2: Paste a post link",
      step1Heading: "Paste a post link",
      step1Copy: "Paste any @iiamjeph X post URL to start the drop.",
      postLinkLabel: "@iiamjeph post link",
      paste: "Paste",
      step1Accepted: "Post link accepted",
      step1Hint:
        "Use a link like https://x.com/iiamjeph/status/… from @iiamjeph.",
      pasteBlocked:
        "Clipboard access is blocked. Paste the link into the field.",
      step2Badge: "Step 2 of 2: Follow @iiamjeph",
      followJeph: "Follow Jeph",
      step2Copy:
        "Tap the button, follow @iiamjeph on X, then come back to this page.",
      followOnX: "Follow on X",
      tooFast: "You came back too fast. Follow on X first, then return.",
      followWaiting: "Follow on X, then return to this page.",
      followDone: "Follow confirmed. You can continue.",
      unlockBadge: "Unlock: Open your link",
      unlockHeading: "Open your link",
      unlockReady: "Unlocked. Tap the button below.",
      unlockLocked: "Complete both steps to unlock.",
      openGemini: "Open Free Gemini Ultra",
      back: "Back",
      next: "Next",
      statusZero: "0 of 2 steps done",
      statusOne: "1 of 2 steps done",
      statusTwo: "2 of 2 steps done",
      popupLine: "Daily AI drops, free tools & builds.",
      maybeLater: "Maybe later",
      dismiss: "Dismiss",
      done: "Done",
      pending: "Pending",
    },
    es: {
      langName: "Español",
      headline: "Abre el drop.",
      subtitle:
        "Pega cualquier enlace de un post de @iiamjeph, sigue en X y se abre tu enlace de Free Gemini Ultra.",
      step1Short: "Paso 1",
      step1Title: "Pega un enlace de post",
      step2Short: "Paso 2",
      step2Title: "Sigue a @iiamjeph",
      unlockShort: "Desbloqueo",
      unlockTitle: "Abre el enlace",
      howItWorks: "Cómo funciona",
      step1Badge: "Paso 1 de 2: Pega un enlace de post",
      step1Heading: "Pega un enlace de post",
      step1Copy: "Pega cualquier URL de un post de @iiamjeph en X para empezar.",
      postLinkLabel: "Enlace del post de @iiamjeph",
      paste: "Pegar",
      step1Accepted: "Enlace del post aceptado",
      step1Hint:
        "Usa un enlace como https://x.com/iiamjeph/status/… de @iiamjeph.",
      pasteBlocked:
        "El acceso al portapapeles está bloqueado. Pega el enlace en el campo.",
      step2Badge: "Paso 2 de 2: Sigue a @iiamjeph",
      followJeph: "Sigue a Jeph",
      step2Copy:
        "Toca el botón, sigue a @iiamjeph en X y vuelve a esta página.",
      followOnX: "Seguir en X",
      tooFast: "Volviste demasiado rápido. Sigue en X primero y luego regresa.",
      followWaiting: "Sigue en X y luego vuelve a esta página.",
      followDone: "Seguimiento confirmado. Puedes continuar.",
      unlockBadge: "Desbloqueo: Abre tu enlace",
      unlockHeading: "Abre tu enlace",
      unlockReady: "Desbloqueado. Toca el botón de abajo.",
      unlockLocked: "Completa ambos pasos para desbloquear.",
      openGemini: "Abrir Free Gemini Ultra",
      back: "Atrás",
      next: "Siguiente",
      statusZero: "0 de 2 pasos listos",
      statusOne: "1 de 2 pasos listos",
      statusTwo: "2 de 2 pasos listos",
      popupLine: "Drops diarios de IA, herramientas gratis y builds.",
      maybeLater: "Quizá después",
      dismiss: "Cerrar",
      done: "Listo",
      pending: "Pendiente",
    },
    fr: {
      langName: "Français",
      headline: "Ouvre le drop.",
      subtitle:
        "Colle n’importe quel lien de post @iiamjeph, suis sur X, et ton lien Free Gemini Ultra s’ouvre.",
      step1Short: "Étape 1",
      step1Title: "Colle un lien de post",
      step2Short: "Étape 2",
      step2Title: "Suis @iiamjeph",
      unlockShort: "Déblocage",
      unlockTitle: "Ouvre le lien",
      howItWorks: "Comment ça marche",
      step1Badge: "Étape 1 sur 2 : Colle un lien de post",
      step1Heading: "Colle un lien de post",
      step1Copy: "Colle n’importe quelle URL de post @iiamjeph sur X pour commencer.",
      postLinkLabel: "Lien du post @iiamjeph",
      paste: "Coller",
      step1Accepted: "Lien du post accepté",
      step1Hint:
        "Utilise un lien comme https://x.com/iiamjeph/status/… de @iiamjeph.",
      pasteBlocked:
        "L’accès au presse-papiers est bloqué. Colle le lien dans le champ.",
      step2Badge: "Étape 2 sur 2 : Suis @iiamjeph",
      followJeph: "Suis Jeph",
      step2Copy:
        "Touche le bouton, suis @iiamjeph sur X, puis reviens sur cette page.",
      followOnX: "Suivre sur X",
      tooFast:
        "Tu es revenu trop vite. Suis d’abord sur X, puis reviens.",
      followWaiting: "Suis sur X, puis reviens sur cette page.",
      followDone: "Abonnement confirmé. Tu peux continuer.",
      unlockBadge: "Déblocage : Ouvre ton lien",
      unlockHeading: "Ouvre ton lien",
      unlockReady: "Débloqué. Touche le bouton ci-dessous.",
      unlockLocked: "Termine les deux étapes pour débloquer.",
      openGemini: "Ouvrir Free Gemini Ultra",
      back: "Retour",
      next: "Suivant",
      statusZero: "0 étape sur 2 terminée",
      statusOne: "1 étape sur 2 terminée",
      statusTwo: "2 étapes sur 2 terminées",
      popupLine: "Drops IA quotidiens, outils gratuits et builds.",
      maybeLater: "Plus tard",
      dismiss: "Fermer",
      done: "Fait",
      pending: "En attente",
    },
    hi: {
      langName: "हिन्दी",
      headline: "ड्रॉप खोलें.",
      subtitle:
        "@iiamjeph की कोई भी पोस्ट लिंक पेस्ट करें, X पर फ़ॉलो करें, और आपका Free Gemini Ultra लिंक खुल जाएगा.",
      step1Short: "चरण 1",
      step1Title: "पोस्ट लिंक पेस्ट करें",
      step2Short: "चरण 2",
      step2Title: "@iiamjeph को फ़ॉलो करें",
      unlockShort: "अनलॉक",
      unlockTitle: "लिंक खोलें",
      howItWorks: "यह कैसे काम करता है",
      step1Badge: "चरण 1 / 2: पोस्ट लिंक पेस्ट करें",
      step1Heading: "पोस्ट लिंक पेस्ट करें",
      step1Copy: "शुरू करने के लिए @iiamjeph की कोई भी X पोस्ट URL पेस्ट करें.",
      postLinkLabel: "@iiamjeph पोस्ट लिंक",
      paste: "पेस्ट",
      step1Accepted: "पोस्ट लिंक स्वीकार हो गया",
      step1Hint:
        "@iiamjeph का लिंक इस तरह दें: https://x.com/iiamjeph/status/…",
      pasteBlocked:
        "क्लिपबोर्ड अनुमति बंद है. लिंक को फ़ील्ड में पेस्ट करें.",
      step2Badge: "चरण 2 / 2: @iiamjeph को फ़ॉलो करें",
      followJeph: "Jeph को फ़ॉलो करें",
      step2Copy:
        "बटन दबाएँ, X पर @iiamjeph को फ़ॉलो करें, फिर इस पेज पर वापस आएँ.",
      followOnX: "X पर फ़ॉलो करें",
      tooFast:
        "आप बहुत जल्दी वापस आ गए. पहले X पर फ़ॉलो करें, फिर लौटें.",
      followWaiting: "X पर फ़ॉलो करें, फिर इस पेज पर वापस आएँ.",
      followDone: "फ़ॉलो पुष्टि हो गई. आप आगे बढ़ सकते हैं.",
      unlockBadge: "अनलॉक: अपना लिंक खोलें",
      unlockHeading: "अपना लिंक खोलें",
      unlockReady: "अनलॉक हो गया. नीचे वाला बटन दबाएँ.",
      unlockLocked: "अनलॉक करने के लिए दोनों चरण पूरे करें.",
      openGemini: "Free Gemini Ultra खोलें",
      back: "वापस",
      next: "आगे",
      statusZero: "2 में से 0 चरण पूरे",
      statusOne: "2 में से 1 चरण पूरा",
      statusTwo: "2 में से 2 चरण पूरे",
      popupLine: "रोज़ AI ड्रॉप्स, मुफ़्त टूल्स और बिल्ड्स.",
      maybeLater: "बाद में",
      dismiss: "बंद करें",
      done: "पूरा",
      pending: "बाकी",
    },
  };

  const els = {
    langToggle: document.getElementById("langToggle"),
    langMenu: document.getElementById("langMenu"),
    langCurrent: document.getElementById("langCurrent"),
    postUrl: document.getElementById("postUrl"),
    pasteBtn: document.getElementById("pasteBtn"),
    step1Note: document.getElementById("step1Note"),
    step2Note: document.getElementById("step2Note"),
    followBtn: document.getElementById("followBtn"),
    popupFollowBtn: document.getElementById("popupFollowBtn"),
    unlockBtn: document.getElementById("unlockBtn"),
    unlockCopy: document.getElementById("unlockCopy"),
    backBtn: document.getElementById("backBtn"),
    nextBtn: document.getElementById("nextBtn"),
    stepCounter: document.getElementById("stepCounter"),
    stepNumeral: document.getElementById("stepNumeral"),
    liveStatus: document.getElementById("liveStatus"),
    popupRoot: document.getElementById("popupRoot"),
    popupClose: document.getElementById("popupClose"),
    popupLater: document.getElementById("popupLater"),
    popupBackdrop: document.getElementById("popupBackdrop"),
  };

  const defaultState = () => ({
    lang: "en",
    screen: 1,
    postUrl: "",
    step1Done: false,
    step2Done: false,
    followClickedAt: 0,
    awayAt: 0,
  });

  let state = loadState();
  let popupTimer = 0;
  let nextFallbackTimer = 0;
  let ignoreReturnUntil = 0;
  let popupDismissed = false;

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        lang: state.lang,
        screen: state.screen,
        postUrl: state.postUrl,
        step1Done: state.step1Done,
        step2Done: state.step2Done,
        followClickedAt: state.followClickedAt,
        awayAt: state.awayAt,
      })
    );
  }

  function stepsDone() {
    return Number(state.step1Done) + Number(state.step2Done);
  }

  function bothDone() {
    return state.step1Done && state.step2Done;
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key) node.textContent = t(key);
    });
    els.langCurrent.textContent = t("langName");
    els.popupClose.setAttribute("aria-label", t("dismiss"));
    document.querySelectorAll("#langMenu [data-lang]").forEach((btn) => {
      btn.setAttribute(
        "aria-selected",
        btn.getAttribute("data-lang") === state.lang ? "true" : "false"
      );
    });
  }

  function setNote(el, text, kind) {
    el.textContent = text || "";
    el.classList.toggle("is-ok", kind === "ok");
    el.classList.toggle("is-warn", kind === "warn");
  }

  function validatePost(value) {
    return POST_RE.test(String(value || "").trim());
  }

  function syncStep1FromInput() {
    const value = els.postUrl.value.trim();
    state.postUrl = value;
    if (!value) {
      state.step1Done = false;
      setNote(els.step1Note, "", "");
    } else if (validatePost(value)) {
      state.step1Done = true;
      setNote(els.step1Note, t("step1Accepted"), "ok");
    } else {
      state.step1Done = false;
      setNote(els.step1Note, t("step1Hint"), "warn");
    }
    saveState();
    render();
  }

  function markAway() {
    if (!state.followClickedAt || state.step2Done) return;
    if (!state.awayAt) {
      state.awayAt = Date.now();
      saveState();
    }
  }

  function completeStep2() {
    state.step2Done = true;
    state.awayAt = 0;
    saveState();
    setNote(els.step2Note, t("followDone"), "ok");
    hidePopup();
    render();
  }

  function evaluateReturn() {
    if (state.step2Done || !state.followClickedAt) return;
    if (Date.now() < ignoreReturnUntil) return;

    const now = Date.now();
    if (state.awayAt) {
      const awayMs = now - state.awayAt;
      if (awayMs >= AWAY_MS) {
        completeStep2();
        return;
      }
      if (awayMs > 350) {
        setNote(els.step2Note, t("tooFast"), "warn");
      }
      state.awayAt = 0;
      saveState();
      render();
      return;
    }

    if (now - state.followClickedAt >= AWAY_MS) {
      completeStep2();
    }
  }

  function startFollowTimer() {
    state.followClickedAt = Date.now();
    state.awayAt = 0;
    ignoreReturnUntil = Date.now() + 700;
    saveState();
    setNote(els.step2Note, t("followWaiting"), "");
    render();
  }

  function canAdvance() {
    if (state.screen === 1) return state.step1Done;
    if (state.screen === 2) return state.step2Done || Boolean(state.followClickedAt);
    return false;
  }

  function goTo(screen) {
    state.screen = Math.min(3, Math.max(1, screen));
    saveState();
    render();
  }

  function tryNext() {
    if (state.screen === 1) {
      if (state.step1Done) goTo(2);
      return;
    }
    if (state.screen !== 2) return;
    if (state.step2Done) {
      goTo(3);
      return;
    }
    if (!state.followClickedAt) return;

    const elapsed = Date.now() - state.followClickedAt;
    if (elapsed >= NEXT_FALLBACK_MS) {
      completeStep2();
      goTo(3);
      return;
    }

    els.nextBtn.disabled = true;
    window.clearTimeout(nextFallbackTimer);
    nextFallbackTimer = window.setTimeout(() => {
      if (!state.step2Done && state.followClickedAt) {
        completeStep2();
        goTo(3);
      }
    }, NEXT_FALLBACK_MS - elapsed);
  }

  function renderChecklist() {
    const currentKey =
      state.screen === 1 ? "1" : state.screen === 2 ? "2" : "unlock";
    document.querySelectorAll("[data-check]").forEach((item) => {
      const key = item.getAttribute("data-check");
      const done =
        key === "1"
          ? state.step1Done
          : key === "2"
            ? state.step2Done
            : bothDone();
      item.classList.toggle("is-done", done);
      item.classList.toggle("is-current", key === currentKey && !done);
      const stateEl = item.querySelector("[data-check-state]");
      if (stateEl) stateEl.textContent = done ? t("done") : t("pending");
    });
  }

  function render() {
    applyI18n();

    document.querySelectorAll("[data-screen]").forEach((screen) => {
      const id = Number(screen.getAttribute("data-screen"));
      const active = id === state.screen;
      screen.hidden = !active;
      screen.classList.toggle("is-active", active);
    });

    els.stepCounter.textContent = `${state.screen} / 3`;
    els.stepNumeral.textContent = String(state.screen).padStart(2, "0");

    document.querySelectorAll("[data-seg]").forEach((seg) => {
      const id = Number(seg.getAttribute("data-seg"));
      seg.classList.toggle("is-active", id === state.screen);
      seg.classList.toggle("is-done", id < state.screen);
    });

    document.querySelectorAll("[data-dot]").forEach((dot) => {
      const id = Number(dot.getAttribute("data-dot"));
      dot.classList.toggle("is-active", id === state.screen);
    });

    els.backBtn.disabled = state.screen === 1;
    els.nextBtn.hidden = state.screen === 3;
    els.nextBtn.disabled = !canAdvance();

    const doneCount = stepsDone();
    els.liveStatus.textContent =
      doneCount === 2 ? t("statusTwo") : doneCount === 1 ? t("statusOne") : t("statusZero");

    if (bothDone()) {
      els.unlockCopy.textContent = t("unlockReady");
      els.unlockBtn.classList.remove("is-disabled");
      els.unlockBtn.setAttribute("aria-disabled", "false");
      els.unlockBtn.removeAttribute("tabindex");
    } else {
      els.unlockCopy.textContent = t("unlockLocked");
      els.unlockBtn.classList.add("is-disabled");
      els.unlockBtn.setAttribute("aria-disabled", "true");
      els.unlockBtn.setAttribute("tabindex", "-1");
    }

    if (state.step2Done) {
      setNote(els.step2Note, t("followDone"), "ok");
    }

    renderChecklist();
  }

  function hidePopup() {
    els.popupRoot.hidden = true;
    popupDismissed = true;
  }

  function showPopup() {
    if (state.step2Done) return;
    if (popupDismissed) return;
    els.popupRoot.hidden = false;
  }

  function schedulePopup() {
    window.clearTimeout(popupTimer);
    popupTimer = window.setTimeout(showPopup, POPUP_DELAY_MS);
  }

  function setLang(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    saveState();
    if (state.postUrl) {
      if (state.step1Done) setNote(els.step1Note, t("step1Accepted"), "ok");
      else setNote(els.step1Note, t("step1Hint"), "warn");
    }
    render();
  }

  els.langToggle.addEventListener("click", () => {
    const open = els.langMenu.hidden;
    els.langMenu.hidden = !open;
    els.langToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.querySelectorAll("#langMenu [data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLang(btn.getAttribute("data-lang"));
      els.langMenu.hidden = true;
      els.langToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("#lang")) {
      els.langMenu.hidden = true;
      els.langToggle.setAttribute("aria-expanded", "false");
    }
  });

  els.postUrl.addEventListener("input", syncStep1FromInput);
  els.postUrl.addEventListener("change", syncStep1FromInput);

  els.pasteBtn.addEventListener("click", async () => {
    try {
      if (!navigator.clipboard || !navigator.clipboard.readText) {
        throw new Error("clipboard unavailable");
      }
      const text = await navigator.clipboard.readText();
      els.postUrl.value = String(text || "").trim();
      syncStep1FromInput();
    } catch {
      setNote(els.step1Note, t("pasteBlocked"), "warn");
      els.postUrl.focus();
    }
  });

  function onFollowClick() {
    startFollowTimer();
  }

  els.followBtn.addEventListener("click", onFollowClick);
  els.popupFollowBtn.addEventListener("click", onFollowClick);

  els.backBtn.addEventListener("click", () => goTo(state.screen - 1));
  els.nextBtn.addEventListener("click", tryNext);

  document.querySelectorAll("[data-dot]").forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = Number(dot.getAttribute("data-dot"));
      if (target === 1) goTo(1);
      if (target === 2 && state.step1Done) goTo(2);
      if (target === 3 && state.step1Done && (state.step2Done || state.followClickedAt)) {
        goTo(3);
      }
    });
  });

  els.unlockBtn.addEventListener("click", (event) => {
    if (!bothDone()) event.preventDefault();
  });

  els.popupClose.addEventListener("click", hidePopup);
  els.popupLater.addEventListener("click", hidePopup);
  els.popupBackdrop.addEventListener("click", hidePopup);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") markAway();
    if (document.visibilityState === "visible") evaluateReturn();
  });
  window.addEventListener("blur", markAway);
  window.addEventListener("focus", evaluateReturn);
  window.addEventListener("pageshow", evaluateReturn);

  if (state.postUrl) els.postUrl.value = state.postUrl;
  if (state.step1Done && state.postUrl && !validatePost(state.postUrl)) {
    state.step1Done = false;
  }
  if (state.screen === 2 && !state.step1Done) state.screen = 1;
  if (state.screen === 3 && !state.step1Done) state.screen = 1;

  render();
  if (state.postUrl) syncStep1FromInput();
  evaluateReturn();
  schedulePopup();
})();
