const AtomStorage = {
  getPayload() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith("at")) {
        data[key] = localStorage.getItem(key);
      }
    }
    return btoa(encodeURIComponent(JSON.stringify(data)));
  },

  applyPayload(code) {
    try {
      const clean = code.trim().split("#save=").pop();
      const parsed = JSON.parse(decodeURIComponent(atob(clean)));
      if (!parsed || typeof parsed !== "object") throw new Error("Invalid code");

      Object.entries(parsed).forEach(([k, v]) => {
        if (k.startsWith("at")) localStorage.setItem(k, v);
      });
      return true;
    } catch (e) {
      return false;
    }
  },

  copySyncCode() {
    const code = this.getPayload();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => {
        alert("Save code copied to clipboard! Paste it anytime to restore your favorites & settings.");
      }).catch(() => {
        prompt("Copy your AtomTools save code:", code);
      });
    } else {
      prompt("Copy your AtomTools save code:", code);
    }
  },

  restoreSyncCode() {
    const code = prompt("Paste your AtomTools save code:");
    if (!code) return;
    if (this.applyPayload(code)) {
      alert("Progress restored!");
      location.reload();
    } else {
      alert("Invalid save code. Please double-check and try again.");
    }
  }
};

// Automatically restore if opened with a #save= link
if (location.hash.startsWith("#save=")) {
  if (AtomStorage.applyPayload(location.hash)) {
    history.replaceState(null, "", location.pathname + location.search);
  }
}
