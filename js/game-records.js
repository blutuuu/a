/* Blutu — Sistema de Récords por Modo de Juego (Carga Diferida Bajo Demanda)
   Nunca se importa ni consulta Firestore hasta que el usuario abre o juega un minijuego. */

const LOCAL_RECORDS_CACHE_KEY = "blutu_game_records_cache_v1";
const LAST_PLAYER_NAME_KEY = "blutu_last_record_player_name";
const COLLECTION_NAME = "game_records";
const SERVER_CHECK_TIMEOUT_MS = 2400;

export const GAME_MODES_BY_GAME = {
  memorama: ["memorama_solo", "memorama_vspc_easy", "memorama_vspc_hard"],
  sixbysix: ["sixbysix_easy"],
  wordhunt: ["wordhunt_repeated", "wordhunt_decoys"]
};

const ALL_MODE_IDS = new Set([
  "memorama_solo",
  "memorama_vspc_easy",
  "memorama_vspc_hard",
  "sixbysix_easy",
  "wordhunt_repeated",
  "wordhunt_decoys"
]);

const recordsMemoryCache = new Map();
let localCacheHydrated = false;

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizePlayerName(raw) {
  return String(raw ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, 24);
}

export function formatRecordTime(ms) {
  const totalTenths = Math.max(0, Math.floor((Number(ms) || 0) / 100));
  const tenths = totalTenths % 10;
  const totalSecs = Math.floor(totalTenths / 10);
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  if (mins > 0) {
    return `${mins}:${String(secs).padStart(2, "0")}.${tenths} s`;
  }
  return `${secs}.${tenths} s`;
}

export function buildRecordDisplayScore(modeId, primaryScore, timeMs) {
  const p = Math.round(Number(primaryScore) || 0);
  const t = Math.max(0, Math.round(Number(timeMs) || 0));
  if (modeId === "memorama_solo") {
    return formatRecordTime(t);
  }
  if (modeId === "memorama_vspc_easy" || modeId === "memorama_vspc_hard") {
    const pc = Math.max(0, 10 - p);
    return `${p}–${pc} · ${formatRecordTime(t)}`;
  }
  if (modeId === "sixbysix_easy") {
    if (p >= 36) {
      return `36 · ${formatRecordTime(t)}`;
    }
    return `${p}/36`;
  }
  if (modeId === "wordhunt_repeated" || modeId === "wordhunt_decoys") {
    return `Nivel ${p}`;
  }
  return String(p);
}

function hydrateLocalCacheOnce() {
  if (localCacheHydrated) return;
  localCacheHydrated = true;
  try {
    const raw = localStorage.getItem(LOCAL_RECORDS_CACHE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return;
    Object.keys(parsed).forEach((modeId) => {
      if (!ALL_MODE_IDS.has(modeId)) return;
      const normalized = normalizeRecordDoc(modeId, parsed[modeId]);
      if (normalized) {
        recordsMemoryCache.set(modeId, normalized);
      }
    });
  } catch (_) {}
}

function persistLocalCache() {
  try {
    const obj = {};
    recordsMemoryCache.forEach((val, key) => {
      if (val && ALL_MODE_IDS.has(key)) {
        obj[key] = {
          modeId: val.modeId,
          playerName: val.playerName,
          primaryScore: val.primaryScore,
          timeMs: val.timeMs,
          displayScore: val.displayScore,
          updatedAtMs: val.updatedAtMs || Date.now()
        };
      }
    });
    localStorage.setItem(LOCAL_RECORDS_CACHE_KEY, JSON.stringify(obj));
  } catch (_) {}
}

function normalizeRecordDoc(modeId, data) {
  if (!ALL_MODE_IDS.has(modeId) || !data || typeof data !== "object") return null;
  const playerName = sanitizePlayerName(data.playerName);
  const primaryScore = Math.round(Number(data.primaryScore));
  const timeMs = Math.round(Number(data.timeMs));
  if (!playerName || !Number.isFinite(primaryScore) || !Number.isFinite(timeMs)) return null;
  if (!isCandidateEligible(modeId, { primaryScore, timeMs })) return null;
  const displayScore = sanitizePlayerName(data.displayScore) || buildRecordDisplayScore(modeId, primaryScore, timeMs);
  let updatedAtMs = Number(data.updatedAtMs) || 0;
  if (!updatedAtMs && data.updatedAt && typeof data.updatedAt.toMillis === "function") {
    updatedAtMs = data.updatedAt.toMillis();
  }
  return {
    modeId,
    playerName,
    primaryScore,
    timeMs,
    displayScore: String(displayScore).slice(0, 40),
    updatedAtMs
  };
}

export function isCandidateEligible(modeId, candidate) {
  if (!ALL_MODE_IDS.has(modeId) || !candidate) return false;
  const p = Math.round(Number(candidate.primaryScore));
  const t = Math.round(Number(candidate.timeMs));
  if (!Number.isFinite(p) || !Number.isFinite(t)) return false;

  if (modeId === "memorama_solo") {
    return p === 10 && t >= 2000 && t <= 3600000;
  }
  if (modeId === "memorama_vspc_easy" || modeId === "memorama_vspc_hard") {
    return p >= 6 && p <= 10 && t >= 2000 && t <= 3600000;
  }
  if (modeId === "sixbysix_easy") {
    const minTime = p === 36 ? 3000 : 0;
    return p >= 1 && p <= 36 && t >= minTime && t <= 40000;
  }
  if (modeId === "wordhunt_repeated" || modeId === "wordhunt_decoys") {
    return p >= 2 && p <= 500 && t >= 0 && t <= 3600000;
  }
  return false;
}

export function doesCandidateBeatRecord(modeId, candidate, existing) {
  if (!isCandidateEligible(modeId, candidate)) return false;
  const nextP = Math.round(Number(candidate.primaryScore));
  const nextT = Math.round(Number(candidate.timeMs));
  if (!existing) return true;

  const prevP = Math.round(Number(existing.primaryScore));
  const prevT = Math.round(Number(existing.timeMs));

  if (modeId === "memorama_solo") {
    return nextT < prevT;
  }
  if (modeId === "memorama_vspc_easy" || modeId === "memorama_vspc_hard") {
    return nextP > prevP || (nextP === prevP && nextT < prevT);
  }
  if (modeId === "sixbysix_easy") {
    return nextP > prevP || (nextP === 36 && prevP === 36 && nextT < prevT);
  }
  if (modeId === "wordhunt_repeated" || modeId === "wordhunt_decoys") {
    return nextP > prevP;
  }
  return false;
}

function getFirestoreApi() {
  if (typeof window.__getBlutuFirestoreRecordsApi === "function") {
    return window.__getBlutuFirestoreRecordsApi();
  }
  return null;
}

async function fetchSingleRecordFromCloud(modeId, preferServer = true) {
  hydrateLocalCacheOnce();
  if (!ALL_MODE_IDS.has(modeId)) return null;

  const api = getFirestoreApi();
  if (!api || !api.db) {
    return recordsMemoryCache.get(modeId) || null;
  }

  const ref = api.doc(api.db, COLLECTION_NAME, modeId);
  try {
    let snap = null;
    if (preferServer && typeof api.getDocFromServer === "function") {
      try {
        snap = await Promise.race([
          api.getDocFromServer(ref),
          new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), SERVER_CHECK_TIMEOUT_MS))
        ]);
      } catch (_) {
        snap = await api.getDoc(ref);
      }
    } else {
      snap = await api.getDoc(ref);
    }

    if (snap && snap.exists()) {
      const normalized = normalizeRecordDoc(modeId, snap.data());
      if (normalized) {
        recordsMemoryCache.set(modeId, normalized);
        persistLocalCache();
        return normalized;
      }
    } else if (snap && !snap.exists()) {
      // Si el administrador borró el récord en la nube, respetar estado vacío
      recordsMemoryCache.delete(modeId);
      persistLocalCache();
      return null;
    }
  } catch (err) {
    // Offline o permisos sin desplegar aún: usar caché local
  }
  return recordsMemoryCache.get(modeId) || null;
}

async function saveNewRecordToCloud(modeId, candidate, rawPlayerName) {
  hydrateLocalCacheOnce();
  const playerName = sanitizePlayerName(rawPlayerName);
  if (!playerName) {
    return { ok: false, reason: "empty_name" };
  }
  if (!isCandidateEligible(modeId, candidate)) {
    return { ok: false, reason: "ineligible" };
  }

  const primaryScore = Math.round(Number(candidate.primaryScore));
  const timeMs = Math.round(Number(candidate.timeMs));
  const displayScore = buildRecordDisplayScore(modeId, primaryScore, timeMs);

  const localRecordObj = {
    modeId,
    playerName,
    primaryScore,
    timeMs,
    displayScore,
    updatedAtMs: Date.now()
  };

  const api = getFirestoreApi();
  if (api && api.db && typeof api.runTransaction === "function") {
    const ref = api.doc(api.db, COLLECTION_NAME, modeId);
    try {
      const txResult = await api.runTransaction(api.db, async (tx) => {
        const currentSnap = await tx.get(ref);
        const currentRecord = (currentSnap && currentSnap.exists())
          ? normalizeRecordDoc(modeId, currentSnap.data())
          : null;

        if (currentRecord && !doesCandidateBeatRecord(modeId, { primaryScore, timeMs }, currentRecord)) {
          return { status: "beaten_by_other", currentRecord };
        }

        tx.set(ref, {
          modeId,
          playerName,
          primaryScore,
          timeMs,
          displayScore,
          updatedAt: api.serverTimestamp()
        });
        return { status: "saved" };
      });

      if (txResult && txResult.status === "beaten_by_other") {
        recordsMemoryCache.set(modeId, txResult.currentRecord);
        persistLocalCache();
        refreshAllVisibleRecordSlots(modeId);
        return { ok: false, reason: "beaten_by_other", currentRecord: txResult.currentRecord };
      }

      recordsMemoryCache.set(modeId, localRecordObj);
      persistLocalCache();
      rememberPlayerName(playerName);
      refreshAllVisibleRecordSlots(modeId);
      return { ok: true, record: localRecordObj, syncedCloud: true };
    } catch (err) {
      const msg = String((err && err.message) || err || "");
      if (/permission/i.test(msg)) {
        console.warn("Firestore /game_records requiere publicar firestore.rules para sincronizar récords globales:", msg);
      } else {
        console.warn("Error guardando récord en Firestore (respaldo local aplicado):", err);
      }
      // Revalidar contra caché por si acaso y guardar localmente para el jugador actual
      const prevCached = recordsMemoryCache.get(modeId) || null;
      if (prevCached && !doesCandidateBeatRecord(modeId, { primaryScore, timeMs }, prevCached)) {
        return { ok: false, reason: "beaten_by_other", currentRecord: prevCached };
      }
      recordsMemoryCache.set(modeId, localRecordObj);
      persistLocalCache();
      rememberPlayerName(playerName);
      refreshAllVisibleRecordSlots(modeId);
      return { ok: true, record: localRecordObj, syncedCloud: false };
    }
  }

  const prevLocal = recordsMemoryCache.get(modeId) || null;
  if (prevLocal && !doesCandidateBeatRecord(modeId, { primaryScore, timeMs }, prevLocal)) {
    return { ok: false, reason: "beaten_by_other", currentRecord: prevLocal };
  }
  recordsMemoryCache.set(modeId, localRecordObj);
  persistLocalCache();
  rememberPlayerName(playerName);
  refreshAllVisibleRecordSlots(modeId);
  return { ok: true, record: localRecordObj, syncedCloud: false };
}

function rememberPlayerName(name) {
  try {
    if (name) localStorage.setItem(LAST_PLAYER_NAME_KEY, name);
  } catch (_) {}
}

function getLastPlayerName() {
  try {
    return sanitizePlayerName(localStorage.getItem(LAST_PLAYER_NAME_KEY) || "");
  } catch (_) {
    return "";
  }
}

export async function resetGameModeRecordFromAdmin(modeId) {
  hydrateLocalCacheOnce();
  if (!ALL_MODE_IDS.has(modeId)) return false;
  const confirmed = window.confirm("¿Eliminar el récord actual de este modo?");
  if (!confirmed) return false;

  recordsMemoryCache.delete(modeId);
  persistLocalCache();
  refreshAllVisibleRecordSlots(modeId);

  const api = getFirestoreApi();
  if (api && api.db && typeof api.deleteDoc === "function") {
    try {
      if (typeof api.ensureAdminSignedIn === "function") {
        await api.ensureAdminSignedIn(true);
      }
      await api.deleteDoc(api.doc(api.db, COLLECTION_NAME, modeId));
      if (typeof window.showToastNotification === "function") {
        window.showToastNotification("🗑️ Récord reiniciado.");
      }
      return true;
    } catch (err) {
      console.warn("No se pudo borrar récord en Firestore:", err);
    }
  }
  return true;
}

function renderSlotElement(slotEl, modeId) {
  if (!slotEl) return;
  const record = recordsMemoryCache.get(modeId) || null;
  if (!record) {
    slotEl.innerHTML = "";
    slotEl.classList.remove("has-record");
    return;
  }

  const isAdmin = Boolean(window.isAdminMode);
  slotEl.classList.add("has-record");
  slotEl.innerHTML = `
    <div class="game-mode-record-plaque" title="Mejor marca en este modo: ${escapeHtml(record.playerName)} (${escapeHtml(record.displayScore)})">
      <div class="game-mode-record-top">
        <span class="game-mode-record-crown" aria-hidden="true"><i class="fa-solid fa-crown"></i></span>
        <span class="game-mode-record-name">${escapeHtml(record.playerName)}</span>
        ${isAdmin ? `<button type="button" class="game-mode-record-reset-btn" title="Reiniciar récord" aria-label="Reiniciar récord">×</button>` : ""}
      </div>
      <span class="game-mode-record-score">${escapeHtml(record.displayScore)}</span>
    </div>
  `;

  if (isAdmin) {
    const resetBtn = slotEl.querySelector(".game-mode-record-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        resetGameModeRecordFromAdmin(modeId);
      });
    }
  }
}

function refreshAllVisibleRecordSlots(modeId) {
  const modalBody = document.getElementById("blogModalBody");
  if (!modalBody) return;
  modalBody.querySelectorAll(`[data-record-mode="${modeId}"]`).forEach((el) => {
    renderSlotElement(el, modeId);
  });
}

export async function syncModalGameRecords(gameKey, modalBodyEl = null) {
  hydrateLocalCacheOnce();
  const modeIds = GAME_MODES_BY_GAME[gameKey];
  if (!Array.isArray(modeIds) || modeIds.length === 0) return;

  const container = modalBodyEl || document.getElementById("blogModalBody");
  if (!container) return;

  // Pintado inmediato desde caché si existe
  modeIds.forEach((modeId) => {
    container.querySelectorAll(`[data-record-mode="${modeId}"]`).forEach((el) => {
      renderSlotElement(el, modeId);
    });
  });

  // Actualización fresca desde la nube solo cuando se abre este juego
  await Promise.allSettled(
    modeIds.map(async (modeId) => {
      await fetchSingleRecordFromCloud(modeId, true);
      if (window.__isMiniGameScreenOpen || window.currentGameBlogKey !== gameKey) return;
      const activeContainer = document.getElementById("blogModalBody");
      if (!activeContainer) return;
      activeContainer.querySelectorAll(`[data-record-mode="${modeId}"]`).forEach((el) => {
        renderSlotElement(el, modeId);
      });
    })
  );
}

function renderSavedSuccessState(mountEl, savedRecord, syncedCloud) {
  if (!mountEl || !savedRecord) return;
  mountEl.innerHTML = `
    <div class="minigame-record-prompt-box is-saved">
      <div class="minigame-record-badge">
        <i class="fa-solid fa-crown" aria-hidden="true"></i>
        <span>Récord registrado</span>
      </div>
      <div class="minigame-record-champion-line">
        <strong>${escapeHtml(savedRecord.playerName)}</strong>
        <span class="minigame-record-sep">·</span>
        <span>${escapeHtml(savedRecord.displayScore)}</span>
      </div>
      ${syncedCloud === false ? `<span class="minigame-record-subnote">Guardado en este dispositivo</span>` : ""}
    </div>
  `;
}

function renderExistingRecordFootnote(mountEl, currentRecord) {
  if (!mountEl) return;
  if (!currentRecord) {
    mountEl.innerHTML = "";
    return;
  }
  mountEl.innerHTML = `
    <div class="minigame-record-current-note">
      <i class="fa-solid fa-crown" aria-hidden="true"></i>
      <span>Récord: <strong>${escapeHtml(currentRecord.playerName)}</strong> · ${escapeHtml(currentRecord.displayScore)}</span>
    </div>
  `;
}

function renderNameCapturePrompt(mountEl, modeId, candidate, prevRecord, onNewRecordSaved) {
  if (!mountEl) return;
  const savedName = getLastPlayerName();
  const subText = prevRecord
    ? `Superaste a ${escapeHtml(prevRecord.playerName)} (${escapeHtml(prevRecord.displayScore)})`
    : "¡Estableciste el primer récord de este modo!";

  mountEl.innerHTML = `
    <form class="minigame-record-prompt-box is-new-record" autocomplete="off">
      <div class="minigame-record-badge">
        <i class="fa-solid fa-crown" aria-hidden="true"></i>
        <span>¡Nuevo récord!</span>
      </div>
      <p class="minigame-record-subtext">${subText}</p>
      <div class="minigame-record-input-row">
        <input
          type="text"
          class="minigame-record-name-input"
          placeholder="¿Cómo te llamas?"
          maxlength="24"
          value="${escapeHtml(savedName)}"
          aria-label="Tu nombre para el récord"
          required
        >
        <button type="submit" class="game-custom-btn minigame-record-save-btn">Guardar</button>
      </div>
      <span class="minigame-record-feedback" aria-live="polite"></span>
    </form>
  `;

  const form = mountEl.querySelector("form");
  const input = mountEl.querySelector(".minigame-record-name-input");
  const submitBtn = mountEl.querySelector(".minigame-record-save-btn");
  const feedbackEl = mountEl.querySelector(".minigame-record-feedback");

  requestAnimationFrame(() => {
    if (input && typeof input.focus === "function") {
      try {
        input.focus({ preventScroll: true });
        if (input.value) {
          input.setSelectionRange(0, input.value.length);
        }
      } catch (_) {}
    }
  });

  if (!form || !input || !submitBtn) return;

  let saving = false;
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (saving) return;

    const cleanName = sanitizePlayerName(input.value);
    if (!cleanName) {
      if (feedbackEl) feedbackEl.textContent = "Escribe tu nombre para guardar el récord.";
      input.classList.add("is-invalid");
      input.focus();
      return;
    }

    input.classList.remove("is-invalid");
    saving = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Guardando...";
    if (feedbackEl) feedbackEl.textContent = "";

    const result = await saveNewRecordToCloud(modeId, candidate, cleanName);
    if (!mountEl.isConnected) return;

    if (result.ok) {
      renderSavedSuccessState(mountEl, result.record, result.syncedCloud);
      if (typeof onNewRecordSaved === "function") {
        onNewRecordSaved(result.record);
      }
      return;
    }

    if (result.reason === "beaten_by_other" && result.currentRecord) {
      mountEl.innerHTML = `
        <div class="minigame-record-current-note is-warning">
          <i class="fa-solid fa-crown" aria-hidden="true"></i>
          <span>Alguien acaba de superarlo: <strong>${escapeHtml(result.currentRecord.playerName)}</strong> · ${escapeHtml(result.currentRecord.displayScore)}</span>
        </div>
      `;
      return;
    }

    saving = false;
    submitBtn.disabled = false;
    submitBtn.textContent = "Guardar";
    if (feedbackEl) feedbackEl.textContent = "No se pudo guardar. Intenta de nuevo.";
  });
}

export async function handleGameResultRecordFlow({
  modeId,
  primaryScore,
  timeMs,
  displayScore,
  mountEl,
  onNewRecordSaved
}) {
  if (!mountEl || !ALL_MODE_IDS.has(modeId)) return;
  hydrateLocalCacheOnce();

  const candidate = {
    primaryScore: Math.round(Number(primaryScore) || 0),
    timeMs: Math.round(Number(timeMs) || 0),
    displayScore
  };

  const cachedBefore = recordsMemoryCache.get(modeId) || null;
  const eligible = isCandidateEligible(modeId, candidate);

  if (!eligible) {
    const latest = await fetchSingleRecordFromCloud(modeId, false);
    if (mountEl.isConnected && latest) {
      renderExistingRecordFootnote(mountEl, latest);
    }
    return;
  }

  let checkTimer = setTimeout(() => {
    if (mountEl.isConnected && !mountEl.hasChildNodes()) {
      mountEl.innerHTML = `<div class="minigame-record-checking">Verificando récord...</div>`;
    }
  }, 160);

  const serverRecord = await fetchSingleRecordFromCloud(modeId, true);
  clearTimeout(checkTimer);

  if (!mountEl.isConnected) return;

  const effectiveRecord = serverRecord || cachedBefore || null;
  if (doesCandidateBeatRecord(modeId, candidate, effectiveRecord)) {
    renderNameCapturePrompt(mountEl, modeId, candidate, effectiveRecord, onNewRecordSaved);
  } else {
    renderExistingRecordFootnote(mountEl, effectiveRecord);
  }
}

window.resetGameModeRecordFromAdmin = resetGameModeRecordFromAdmin;
