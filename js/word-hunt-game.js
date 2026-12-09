/* Blutu — Sopa de Letras 7×7 (Modos: Mismas letras / 5 palabras) Bajo Demanda
   Se importa dinámicamente solo cuando el jugador inicia este juego y se destruye por completo al salir. */

const GRID_SIZE = 7;
const LEVEL_DURATION_MS = 10000;
const LEVEL_PAUSE_MS = 1400;
const COUNTDOWN_STEP_MS = 550;
const WRONG_FLASH_MS = 280;
const TIMEOUT_REVEAL_MS = 580;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const DIRECTIONS = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1]
];

const READABLE_DIRECTIONS = [
  [0, 1],
  [1, 0]
];

// Palabras reales en español sin tildes ni virgulillas (solo A-Z)
const WORD_BANK = {
  3: [
    "SOL", "MAR", "LUZ", "PAN", "SAL", "DOS", "VOZ", "PAZ", "REY", "LEY",
    "FIN", "SUR", "GOL", "ARO", "PIE", "SER", "VER", "DAR", "UNO", "CAL",
    "UVA", "AVE", "ROL", "GAS", "MES", "RED", "SED", "TOS", "BAR", "COL",
    "FAZ", "HOZ", "PEZ", "RON", "SET", "TEZ", "ZAR", "ECO", "DON", "VID",
    "USO", "VOY", "SOY", "HOY", "MUY", "MAL", "PAR", "MIL", "IDA", "OLA"
  ],
  4: [
    "CASA", "LUNA", "VIDA", "AMOR", "ALMA", "AGUA", "AIRE", "NUBE", "FLOR", "HOJA",
    "RAMA", "ROCA", "LAGO", "TREN", "NAVE", "VELA", "MAPA", "MESA", "CAMA", "VASO",
    "COPA", "VINO", "MIEL", "SOPA", "GATO", "LOBO", "TORO", "PATO", "RANA", "MONO",
    "PUMA", "FOCA", "LORO", "SAPO", "CERA", "SEDA", "LANA", "HILO", "NUDO", "PESO",
    "BESO", "RISA", "DUDA", "ARTE", "OBRA", "NOTA", "TONO", "CORO", "PASO", "RUTA",
    "CIMA", "POZO", "MURO", "ROPA", "BOTA", "CAPA", "DADO", "MODO", "HORA", "ALBA",
    "HALO", "MITO", "RITO", "DURO", "PURO", "VIVO", "ALTO", "BAJO", "GRIS", "AZUL",
    "ROJO", "MANO", "DEDO", "PELO", "CARA", "BOCA", "PIEL", "VENA", "CINE", "FOTO",
    "DATO", "TIPO", "TEMA", "IDEA", "ZONA", "LADO", "CABO", "PICO", "ISLA", "POLO"
  ],
  5: [
    "NOCHE", "TARDE", "FUEGO", "CIELO", "NIEVE", "ARENA", "SELVA", "MONTE", "VALLE", "CAMPO",
    "PRADO", "FRUTA", "MANGO", "FRESA", "TRIGO", "ARROZ", "CARNE", "QUESO", "LECHE", "CREMA",
    "DULCE", "PLATO", "RELOJ", "LLAVE", "SILLA", "TECHO", "SUELO", "PARED", "PLATA", "BARCO",
    "COCHE", "RUEDA", "FAROL", "NORTE", "OESTE", "MUNDO", "SIGLO", "RITMO", "LETRA", "VERSO",
    "LIBRO", "PAPEL", "TINTA", "PLUMA", "TRAZO", "COLOR", "LUCES", "CALOR", "PULSO", "MENTE",
    "GENIO", "CALMA", "FURIA", "VALOR", "HONOR", "MAGIA", "CLAVE", "SIGNO", "PERRO", "TIGRE",
    "CEBRA", "CISNE", "GARZA", "PULPO", "CORAL", "PERLA", "NEGRO", "VERDE", "CLARO", "SUAVE",
    "FIRME", "NUEVO", "VIEJO", "LARGO", "CORTO", "ANCHO", "GRITO", "CANTO", "DANZA", "SALTO",
    "VUELO", "VIAJE", "PASEO", "JUEGO", "REGLA", "PUNTO", "BORDE", "FONDO", "MEDIO", "DOBLE"
  ],
  6: [
    "SOMBRA", "BRILLO", "NIEBLA", "VIENTO", "LLUVIA", "TRUENO", "CHISPA", "LLAMAS", "CENIZA", "BOSQUE",
    "ABISMO", "CUMBRE", "SENDAS", "CAMINO", "PUENTE", "TORRES", "TEMPLO", "CRIPTA", "TUMBAS", "ESPEJO",
    "LLAVES", "PUERTA", "HIERRO", "BRONCE", "PIEDRA", "CUERVO", "SIRENA", "ESFERA", "ESTELA", "COMETA",
    "ASTROS", "TIERRA", "MUNDOS", "REINOS", "CORONA", "ESPADA", "ESCUDO", "FLECHA", "LANZAS", "YELMOS",
    "SANGRE", "HUESOS", "LATIDO", "CUERPO", "ROSTRO", "MIRADA", "GRITOS", "CANTOS", "ACORDE", "SONIDO",
    "ENIGMA", "OCULTO", "OSCURO", "BLANCO", "DORADO", "MORADO", "PINTOR", "CUENTO", "RELATO", "NOVELA",
    "LETRAS", "VERBOS", "FRASES", "LIBROS", "TIEMPO", "FUTURO", "PASADO", "AURORA", "OCASOS", "VERANO",
    "FIESTA", "VIAJES", "SUERTE", "CAMBIO", "FUERZA", "FRESCO", "SUAVES", "FUERTE", "LENTOS", "AMIGOS",
    "BRUJAS", "DUENDE", "VIDRIO", "PINCEL", "GLORIA", "BUITRE", "CENTRO", "TRIPLE", "CUARTO", "QUINTO"
  ],
  7: [
    "ECLIPSE", "GALAXIA", "COMETAS", "PLANETA", "DESTINO", "SECRETO", "ENIGMAS", "LEYENDA", "SOMBRAS", "ABISMOS",
    "CUMBRES", "TRUENOS", "VIENTOS", "LLUVIAS", "CRISTAL", "ZAFIROS", "TESOROS", "MONEDAS", "CORONAS", "ESPADAS",
    "ESCUDOS", "FLECHAS", "PALACIO", "TEMPLOS", "ALTARES", "CRIPTAS", "MURALLA", "VENTANA", "PUERTAS", "ESPEJOS",
    "GUANTES", "BOTINES", "VESTIDO", "CAMINOS", "PUENTES", "PUEBLOS", "PRADERA", "BOSQUES", "MARINOS", "VELEROS",
    "CUERVOS", "PANTERA", "GACELAS", "TORTUGA", "BALLENA", "INSECTO", "HORMIGA", "SEMILLA", "NARANJA", "MANZANA",
    "CEREZAS", "DURAZNO", "CIRUELA", "TECLADO", "ACORDES", "SONIDOS", "TEATROS", "ESCRITO", "LECTURA", "PALABRA",
    "REVISTA", "PINTURA", "LIENZOS", "RETRATO", "PAISAJE", "VIOLETA", "CELESTE", "DORADOS", "BRILLOS", "CHISPAS",
    "CENIZAS", "VERANOS", "MINUTOS", "SEGUNDO", "HORARIO", "RELOJES", "TIEMPOS", "FUTUROS", "PASADOS", "MEMORIA",
    "MENTIRA", "PROMESA", "FUERZAS", "PODERES", "TRIUNFO", "DERROTA", "BATALLA", "GUERRAS", "ALIANZA", "IMPERIO",
    "REINADO", "MONARCA", "VIAJERO", "EXPLORA", "AMULETO", "CONJURO", "HECHIZO", "ESTATUA", "COLUMNA", "SALONES"
  ]
};

export function normalizeWordHuntMode(mode) {
  return mode === "decoys" ? "decoys" : "repeated";
}

export function getWordLengthForLevel(level, mode = "repeated") {
  const safeLvl = Math.max(1, Number(level) || 1);
  if (normalizeWordHuntMode(mode) === "repeated") {
    return Math.max(3, 8 - safeLvl);
  }
  return Math.min(7, 2 + safeLvl);
}

export function getGridSizeForLevel() {
  return GRID_SIZE;
}

function randomInt(maxExclusive) {
  return Math.floor(Math.random() * maxExclusive);
}

function shuffleInPlace(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function getUniqueLetters(word) {
  const seen = new Set();
  const letters = [];
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    if (!seen.has(ch)) {
      seen.add(ch);
      letters.push(ch);
    }
  }
  return letters;
}

function randomLetterFromSetExcept(allowedLetters, excludedChar) {
  const candidates = allowedLetters.filter((ch) => ch !== excludedChar);
  if (candidates.length === 0) return excludedChar;
  return candidates[randomInt(candidates.length)];
}

function randomAlphabetExcept(excludedChar) {
  let ch = ALPHABET[randomInt(ALPHABET.length)];
  if (ch === excludedChar) {
    const idx = (ALPHABET.indexOf(excludedChar) + 1 + randomInt(ALPHABET.length - 1)) % ALPHABET.length;
    ch = ALPHABET[idx];
  }
  return ch;
}

function createMiddleSwapDecoy(targetWord, excludedSet = null) {
  const len = targetWord.length;
  if (len < 6) return null;

  const candidatePairs = len === 6
    ? [[2, 3], ...shuffleInPlace([[1, 2], [3, 4]])]
    : shuffleInPlace([[2, 3], [3, 4]]);

  for (let i = 0; i < candidatePairs.length; i++) {
    const a = candidatePairs[i][0];
    const b = candidatePairs[i][1];
    if (targetWord[a] === targetWord[b]) continue;
    const chars = targetWord.split("");
    const tmp = chars[a];
    chars[a] = chars[b];
    chars[b] = tmp;
    const swapped = chars.join("");
    if (!excludedSet || !excludedSet.has(swapped)) {
      return swapped;
    }
  }
  return null;
}

export function createDecoyWord(targetWord, forceErrorCount = null, allowedLetters = null) {
  const len = targetWord.length;
  if (forceErrorCount === "middle" && len >= 6) {
    const swapped = createMiddleSwapDecoy(targetWord);
    if (swapped) return swapped;
  }
  const errCount = len <= 3 ? 1 : (forceErrorCount === 1 || forceErrorCount === 2 ? forceErrorCount : (randomInt(2) === 0 ? 1 : 2));
  const chars = targetWord.split("");
  const pickExcept = allowedLetters
    ? (c) => randomLetterFromSetExcept(allowedLetters, c)
    : (c) => randomAlphabetExcept(c);

  if (errCount === 1) {
    chars[len - 1] = pickExcept(chars[len - 1]);
  } else {
    chars[len - 2] = pickExcept(chars[len - 2]);
    chars[len - 1] = pickExcept(chars[len - 1]);
  }
  return chars.join("");
}

export function buildDecoysForWord(targetWord, mode = "decoys") {
  if (normalizeWordHuntMode(mode) === "repeated") {
    return [];
  }
  const len = targetWord.length;
  const decoys = [];
  const used = new Set([targetWord]);

  let errorPattern;
  if (len <= 3) {
    errorPattern = [1, 1, 1, 1];
  } else if (len < 6) {
    errorPattern = shuffleInPlace([1, 1, 2, 2]);
  } else if (len === 6) {
    errorPattern = shuffleInPlace(["middle", 1, 2, randomInt(2) === 0 ? 1 : 2]);
  } else {
    const midCount = randomInt(2) === 0 ? 1 : 2;
    errorPattern = midCount === 2
      ? shuffleInPlace(["middle", "middle", 1, 2])
      : shuffleInPlace(["middle", 1, 2, randomInt(2) === 0 ? 1 : 2]);
  }

  for (let i = 0; i < 4; i++) {
    const kind = errorPattern[i];
    let candidate = kind === "middle" ? createMiddleSwapDecoy(targetWord, used) : null;
    if (!candidate) {
      const endErr = kind === "middle" ? (randomInt(2) === 0 ? 1 : 2) : kind;
      candidate = createDecoyWord(targetWord, endErr, null);
      let tries = 0;
      while (used.has(candidate) && tries < 10) {
        candidate = createDecoyWord(targetWord, endErr, null);
        tries++;
      }
    }
    used.add(candidate);
    decoys.push(candidate);
  }
  return decoys;
}

function canPlaceWord(grid, ownerMask, gridSize, word, r0, c0, dr, dc, allowCrossings) {
  const len = word.length;
  const rEnd = r0 + dr * (len - 1);
  const cEnd = c0 + dc * (len - 1);
  if (rEnd < 0 || rEnd >= gridSize || cEnd < 0 || cEnd >= gridSize) return false;

  let sharedMask = 0;
  for (let k = 0; k < len; k++) {
    const idx = (r0 + dr * k) * gridSize + (c0 + dc * k);
    const existing = grid[idx];
    if (existing === "") continue;
    if (!allowCrossings || existing !== word[k]) return false;
    if ((sharedMask & ownerMask[idx]) !== 0) return false;
    sharedMask |= ownerMask[idx];
  }
  return true;
}

function commitWordPlacement(grid, fixedMask, ownerMask, gridSize, word, wIdx, r0, c0, dr, dc) {
  const indices = [];
  const ownerBit = 1 << wIdx;
  for (let k = 0; k < word.length; k++) {
    const idx = (r0 + dr * k) * gridSize + (c0 + dc * k);
    grid[idx] = word[k];
    fixedMask[idx] = 1;
    ownerMask[idx] |= ownerBit;
    indices.push(idx);
  }
  return indices;
}

function tryPlaceAllWords(words, gridSize, allowCrossings = false, allowedDirs = DIRECTIONS) {
  const activeDirs = Array.isArray(allowedDirs) && allowedDirs.length > 0 ? allowedDirs : DIRECTIONS;
  const totalCells = gridSize * gridSize;
  const grid = new Array(totalCells).fill("");
  const fixedMask = new Uint8Array(totalCells);
  const ownerMask = new Uint16Array(totalCells);
  const placements = [];

  const allStarts = [];
  for (let i = 0; i < totalCells; i++) {
    allStarts.push(i);
  }

  for (let wIdx = 0; wIdx < words.length; wIdx++) {
    const word = words[wIdx];
    let placed = false;

    for (let attempt = 0; attempt < 80; attempt++) {
      const startCell = allStarts[randomInt(allStarts.length)];
      const r0 = Math.floor(startCell / gridSize);
      const c0 = startCell % gridSize;
      const dir = activeDirs[randomInt(activeDirs.length)];
      if (canPlaceWord(grid, ownerMask, gridSize, word, r0, c0, dir[0], dir[1], allowCrossings)) {
        const indices = commitWordPlacement(grid, fixedMask, ownerMask, gridSize, word, wIdx, r0, c0, dir[0], dir[1]);
        placements.push({ word, indices });
        placed = true;
        break;
      }
    }

    if (!placed) {
      shuffleInPlace(allStarts);
      const dirs = shuffleInPlace(activeDirs.slice());
      outer: for (let s = 0; s < allStarts.length; s++) {
        const r0 = Math.floor(allStarts[s] / gridSize);
        const c0 = allStarts[s] % gridSize;
        for (let d = 0; d < dirs.length; d++) {
          const dr = dirs[d][0];
          const dc = dirs[d][1];
          if (canPlaceWord(grid, ownerMask, gridSize, word, r0, c0, dr, dc, allowCrossings)) {
            const indices = commitWordPlacement(grid, fixedMask, ownerMask, gridSize, word, wIdx, r0, c0, dr, dc);
            placements.push({ word, indices });
            placed = true;
            break outer;
          }
        }
      }
    }

    if (!placed) return null;
  }

  return { grid, fixedMask, placements };
}

function findAccidentalTargetMatch(grid, gridSize, targetWord, validIndices) {
  const len = targetWord.length;
  for (let r0 = 0; r0 < gridSize; r0++) {
    for (let c0 = 0; c0 < gridSize; c0++) {
      for (let d = 0; d < DIRECTIONS.length; d++) {
        const dr = DIRECTIONS[d][0];
        const dc = DIRECTIONS[d][1];
        const rEnd = r0 + dr * (len - 1);
        const cEnd = c0 + dc * (len - 1);
        if (rEnd < 0 || rEnd >= gridSize || cEnd < 0 || cEnd >= gridSize) continue;

        let matched = true;
        for (let k = 0; k < len; k++) {
          const idx = (r0 + dr * k) * gridSize + (c0 + dc * k);
          if (grid[idx] !== targetWord[k]) {
            matched = false;
            break;
          }
        }
        if (!matched) continue;

        let isExactValid = true;
        for (let k = 0; k < len; k++) {
          const idx = (r0 + dr * k) * gridSize + (c0 + dc * k);
          if (idx !== validIndices[k]) {
            isExactValid = false;
            break;
          }
        }
        if (!isExactValid) {
          const span = [];
          for (let k = 0; k < len; k++) {
            span.push((r0 + dr * k) * gridSize + (c0 + dc * k));
          }
          return span;
        }
      }
    }
  }
  return null;
}

function createsAccidentalMatchAtMutableCell(grid, gridSize, targetWord, cellIdx, ch) {
  const len = targetWord.length;
  const r = Math.floor(cellIdx / gridSize);
  const c = cellIdx % gridSize;

  for (let k = 0; k < len; k++) {
    if (ch !== targetWord[k]) continue;
    for (let d = 0; d < DIRECTIONS.length; d++) {
      const dr = DIRECTIONS[d][0];
      const dc = DIRECTIONS[d][1];
      const r0 = r - dr * k;
      const c0 = c - dc * k;
      const rEnd = r0 + dr * (len - 1);
      const cEnd = c0 + dc * (len - 1);
      if (r0 < 0 || r0 >= gridSize || c0 < 0 || c0 >= gridSize) continue;
      if (rEnd < 0 || rEnd >= gridSize || cEnd < 0 || cEnd >= gridSize) continue;

      let matched = true;
      for (let step = 0; step < len; step++) {
        if (step === k) continue;
        const idx = (r0 + dr * step) * gridSize + (c0 + dc * step);
        if (grid[idx] !== targetWord[step]) {
          matched = false;
          break;
        }
      }
      if (matched) return true;
    }
  }
  return false;
}

function fillAndSanitizeGrid(grid, fixedMask, gridSize, targetWord, validIndices, fillerPool) {
  const emptyCells = [];
  for (let i = 0; i < grid.length; i++) {
    if (grid[i] === "") {
      emptyCells.push(i);
    }
  }
  shuffleInPlace(emptyCells);

  const candidates = fillerPool.slice();
  for (let i = 0; i < emptyCells.length; i++) {
    const idx = emptyCells[i];
    shuffleInPlace(candidates);
    let chosen = candidates[0];
    for (let c = 0; c < candidates.length; c++) {
      if (!createsAccidentalMatchAtMutableCell(grid, gridSize, targetWord, idx, candidates[c])) {
        chosen = candidates[c];
        break;
      }
    }
    grid[idx] = chosen;
  }

  for (let pass = 0; pass < 120; pass++) {
    const accidental = findAccidentalTargetMatch(grid, gridSize, targetWord, validIndices);
    if (!accidental) return true;

    const mutableIndices = accidental.filter((cellIdx) => fixedMask[cellIdx] === 0);
    if (mutableIndices.length === 0) return false;

    shuffleInPlace(mutableIndices);
    let fixedCleanly = false;
    for (let m = 0; m < mutableIndices.length && !fixedCleanly; m++) {
      const mIdx = mutableIndices[m];
      const prevChar = grid[mIdx];
      shuffleInPlace(candidates);
      for (let c = 0; c < candidates.length; c++) {
        const ch = candidates[c];
        if (ch === prevChar) continue;
        if (!createsAccidentalMatchAtMutableCell(grid, gridSize, targetWord, mIdx, ch)) {
          grid[mIdx] = ch;
          fixedCleanly = true;
          break;
        }
      }
    }

    if (!fixedCleanly) {
      const mIdx = mutableIndices[0];
      grid[mIdx] = randomLetterFromSetExcept(fillerPool, grid[mIdx]);
    }
  }

  return !findAccidentalTargetMatch(grid, gridSize, targetWord, validIndices);
}

export function pickRandomSpanishWord(level, recentWords, mode = "repeated") {
  const len = getWordLengthForLevel(level, mode);
  const pool = WORD_BANK[len] || WORD_BANK[7];
  if (!recentWords || recentWords.size >= pool.length) {
    return pool[randomInt(pool.length)];
  }
  const available = pool.filter((w) => !recentWords.has(w));
  const list = available.length > 0 ? available : pool;
  return list[randomInt(list.length)];
}

export function generateWordHuntBoard(level, recentWords = null, rawMode = "repeated") {
  const mode = normalizeWordHuntMode(rawMode);
  const gridSize = GRID_SIZE;
  const targetWord = pickRandomSpanishWord(level, recentWords, mode);
  const fillerPool = mode === "repeated" ? getUniqueLetters(targetWord) : ALPHABET.split("");
  const decoys = mode === "repeated" ? [] : buildDecoysForWord(targetWord, mode);
  const wordEntries = [
    { word: targetWord, isValid: true },
    ...decoys.map((w) => ({ word: w, isValid: false }))
  ];
  shuffleInPlace(wordEntries);

  const wordList = wordEntries.map((e) => e.word);
  const placementDirs = mode === "repeated" ? READABLE_DIRECTIONS : DIRECTIONS;
  let lastValidBoard = null;

  for (let boardAttempt = 0; boardAttempt < 80; boardAttempt++) {
    const allowCrossings = boardAttempt >= 20;
    const placed = tryPlaceAllWords(wordList, gridSize, allowCrossings, placementDirs);
    if (!placed) continue;

    const validEntryIdx = wordEntries.findIndex((e) => e.isValid);
    const validIndices = placed.placements[validEntryIdx].indices;
    const { grid, fixedMask } = placed;

    if (findAccidentalTargetMatch(grid, gridSize, targetWord, validIndices)) {
      continue;
    }

    const ok = fillAndSanitizeGrid(grid, fixedMask, gridSize, targetWord, validIndices, fillerPool);
    lastValidBoard = {
      level,
      mode,
      gridSize,
      targetWord,
      decoys,
      grid,
      validIndices
    };
    if (ok) {
      return lastValidBoard;
    }
  }

  if (lastValidBoard) {
    return lastValidBoard;
  }

  let fallbackPlaced = null;
  for (let extra = 0; extra < 40 && !fallbackPlaced; extra++) {
    fallbackPlaced = tryPlaceAllWords(wordList, gridSize, true, placementDirs);
  }
  const validEntryIdx = wordEntries.findIndex((e) => e.isValid);
  const validIndices = fallbackPlaced.placements[validEntryIdx].indices;
  fillAndSanitizeGrid(
    fallbackPlaced.grid,
    fallbackPlaced.fixedMask,
    gridSize,
    targetWord,
    validIndices,
    fillerPool
  );
  return {
    level,
    mode,
    gridSize,
    targetWord,
    decoys,
    grid: fallbackPlaced.grid,
    validIndices
  };
}

export function computeSnappedLineIndices(startIdx, currentIdx, gridSize = GRID_SIZE) {
  const r0 = Math.floor(startIdx / gridSize);
  const c0 = startIdx % gridSize;
  const r1 = Math.floor(currentIdx / gridSize);
  const c1 = currentIdx % gridSize;
  const drRaw = r1 - r0;
  const dcRaw = c1 - c0;

  if (drRaw === 0 && dcRaw === 0) {
    return [startIdx];
  }

  const angle = Math.atan2(drRaw, dcRaw);
  const octant = Math.round(angle / (Math.PI / 4));
  const snappedAngle = octant * (Math.PI / 4);
  const stepR = Math.round(Math.sin(snappedAngle));
  const stepC = Math.round(Math.cos(snappedAngle));
  const rawSteps = Math.max(Math.abs(drRaw), Math.abs(dcRaw));

  const indices = [];
  for (let k = 0; k <= rawSteps; k++) {
    const r = r0 + stepR * k;
    const c = c0 + stepC * k;
    if (r < 0 || r >= gridSize || c < 0 || c >= gridSize) break;
    indices.push(r * gridSize + c);
  }
  return indices;
}

export function isExactForwardMatch(selectedIndices, validIndices) {
  if (!Array.isArray(selectedIndices) || !Array.isArray(validIndices)) return false;
  if (selectedIndices.length !== validIndices.length) return false;
  for (let i = 0; i < validIndices.length; i++) {
    if (selectedIndices[i] !== validIndices[i]) return false;
  }
  return true;
}

function buildGridCellsHTML(grid) {
  let html = "";
  for (let i = 0; i < grid.length; i++) {
    html += `<div class="wordhunt-cell" data-wh-idx="${i}">${grid[i]}</div>`;
  }
  return html;
}

export function startWordHuntRuntime(ctx) {
  const modalBody = document.getElementById("blogModalBody");
  if (!modalBody) return;

  const mode = normalizeWordHuntMode(ctx.mode);
  const recentWords = new Set();
  const initialBoard = generateWordHuntBoard(1, recentWords, mode);
  recentWords.add(initialBoard.targetWord);

  modalBody.innerHTML = `
    <div class="blutu-minigame-stage">
      <div class="minigame-hud-bar is-wordhunt-hud">
        <div class="minigame-hud-stat">
          <span class="minigame-hud-label">Nivel</span>
          <span class="minigame-hud-value" id="whHudLevel">1</span>
        </div>
        <div class="minigame-hud-stat is-center">
          <span class="minigame-hud-label">Palabra</span>
          <span class="wordhunt-target-word" id="whHudWord">${ctx.escapeTxt(initialBoard.targetWord)}</span>
        </div>
        <div class="minigame-hud-stat is-right">
          <span class="minigame-hud-label">Tiempo</span>
          <span class="minigame-hud-value" id="whHudTimer">10.0 s</span>
        </div>
      </div>

      <div class="wordhunt-board-wrap">
        <div class="wordhunt-grid-10x10 is-level-paused" id="whGridEl" data-cols="${initialBoard.gridSize}" style="--wh-cols:${initialBoard.gridSize};" role="application" aria-label="Cuadrícula de sopa de letras">
          ${buildGridCellsHTML(initialBoard.grid)}
        </div>
        <div class="wordhunt-level-banner is-floating" id="whLevelBanner">
          <span class="wordhunt-banner-level" id="whBannerLevel">Nivel 1</span>
          <span class="wordhunt-banner-word" id="whBannerWord">${ctx.escapeTxt(initialBoard.targetWord)}</span>
        </div>
        <div class="wordhunt-countdown-overlay" id="whCountdownEl" hidden aria-live="polite">
          <span class="wordhunt-countdown-num" id="whCountdownNum">3</span>
        </div>
      </div>
    </div>
  `;

  const gridEl = document.getElementById("whGridEl");
  const levelEl = document.getElementById("whHudLevel");
  const wordEl = document.getElementById("whHudWord");
  const timerEl = document.getElementById("whHudTimer");
  const bannerEl = document.getElementById("whLevelBanner");
  const bannerLevelEl = document.getElementById("whBannerLevel");
  const bannerWordEl = document.getElementById("whBannerWord");
  const countdownEl = document.getElementById("whCountdownEl");
  const countdownNumEl = document.getElementById("whCountdownNum");
  if (!gridEl) return;

  let cellEls = Array.from(gridEl.children);

  const game = {
    type: "wordhunt",
    mode,
    destroyed: false,
    finishing: false,
    transitioning: true,
    level: 1,
    wordsFound: 0,
    board: initialBoard,
    startTime: performance.now(),
    durationMs: LEVEL_DURATION_MS,
    rafId: null,
    levelPauseTimer: null,
    finishTimer: null,
    wrongTimers: new Set(),
    destroy: null
  };

  let activePointerId = null;
  let dragStartIdx = -1;
  let lastPointerCellIdx = -1;
  let selectedIndices = [];
  let cachedGridRect = null;
  let lastTimerText = "";
  let wasDangerTime = false;

  const clearSelectionHighlight = () => {
    for (let i = 0; i < selectedIndices.length; i++) {
      const el = cellEls[selectedIndices[i]];
      if (el) el.classList.remove("is-selected");
    }
    selectedIndices = [];
  };

  const applySelectionHighlight = (nextIndices) => {
    for (let i = 0; i < selectedIndices.length; i++) {
      const el = cellEls[selectedIndices[i]];
      if (el) el.classList.remove("is-selected");
    }
    for (let i = 0; i < nextIndices.length; i++) {
      const el = cellEls[nextIndices[i]];
      if (el) {
        el.classList.remove("is-wrong");
        el.classList.add("is-selected");
      }
    }
    selectedIndices = nextIndices;
  };

  const flashWrongCells = (indices) => {
    if (!indices || indices.length === 0) return;
    const flashed = indices.slice();
    for (let i = 0; i < flashed.length; i++) {
      const el = cellEls[flashed[i]];
      if (el) {
        el.classList.remove("is-selected", "is-wrong");
        el.classList.add("is-wrong");
      }
    }
    const tid = setTimeout(() => {
      game.wrongTimers.delete(tid);
      if (game.destroyed) return;
      for (let i = 0; i < flashed.length; i++) {
        const el = cellEls[flashed[i]];
        if (el) el.classList.remove("is-wrong");
      }
    }, WRONG_FLASH_MS);
    game.wrongTimers.add(tid);
  };

  const getCellIdxFromCoords = (clientX, clientY) => {
    const gridSize = game.board.gridSize;
    const rect = cachedGridRect || gridEl.getBoundingClientRect();
    cachedGridRect = rect;
    if (!rect || rect.width <= 0 || rect.height <= 0) return -1;
    const relX = Math.max(0, Math.min(rect.width - 0.01, clientX - rect.left));
    const relY = Math.max(0, Math.min(rect.height - 0.01, clientY - rect.top));
    const col = Math.min(gridSize - 1, Math.max(0, Math.floor((relX / rect.width) * gridSize)));
    const row = Math.min(gridSize - 1, Math.max(0, Math.floor((relY / rect.height) * gridSize)));
    return row * gridSize + col;
  };

  const applyBoardToGrid = (board) => {
    const total = board.gridSize * board.gridSize;
    for (let i = 0; i < total; i++) {
      const el = cellEls[i];
      if (el) {
        el.textContent = board.grid[i];
        el.className = "wordhunt-cell";
      }
    }
    cachedGridRect = null;
  };

  const runPreLevelCountdown = (onComplete) => {
    if (game.destroyed) return;
    if (bannerEl) {
      bannerEl.hidden = true;
      bannerEl.classList.remove("is-floating");
    }

    const steps = ["3", "2", "1"];
    let stepIdx = 0;

    const advanceCountdown = () => {
      if (game.destroyed) return;
      if (stepIdx >= steps.length) {
        game.levelPauseTimer = null;
        if (countdownEl) countdownEl.hidden = true;
        if (countdownNumEl) countdownNumEl.classList.remove("is-pop");
        onComplete();
        return;
      }

      if (countdownEl) countdownEl.hidden = false;
      if (countdownNumEl) {
        countdownNumEl.classList.remove("is-pop");
        countdownNumEl.textContent = steps[stepIdx];
        void countdownNumEl.offsetWidth;
        countdownNumEl.classList.add("is-pop");
      }

      stepIdx += 1;
      game.levelPauseTimer = setTimeout(advanceCountdown, COUNTDOWN_STEP_MS);
    };

    advanceCountdown();
  };

  const transitionToNextLevel = (nextLevel) => {
    game.transitioning = true;
    if (game.rafId) {
      cancelAnimationFrame(game.rafId);
      game.rafId = null;
    }
    if (game.levelPauseTimer) {
      clearTimeout(game.levelPauseTimer);
      game.levelPauseTimer = null;
    }
    if (game.wrongTimers) {
      game.wrongTimers.forEach((tid) => clearTimeout(tid));
      game.wrongTimers.clear();
    }
    clearSelectionHighlight();
    activePointerId = null;
    dragStartIdx = -1;
    lastPointerCellIdx = -1;

    if (recentWords.size >= 24) {
      recentWords.clear();
    }
    const nextBoard = generateWordHuntBoard(nextLevel, recentWords, mode);
    recentWords.add(nextBoard.targetWord);

    if (levelEl) levelEl.textContent = String(nextLevel);
    if (wordEl) wordEl.textContent = nextBoard.targetWord;
    wasDangerTime = false;
    lastTimerText = "10.0 s";
    if (timerEl) {
      timerEl.textContent = "10.0 s";
      timerEl.classList.remove("is-danger-time");
    }

    if (countdownEl) countdownEl.hidden = true;
    if (countdownNumEl) countdownNumEl.classList.remove("is-pop");

    gridEl.classList.add("is-level-paused");
    if (bannerLevelEl) bannerLevelEl.textContent = `Nivel ${nextLevel}`;
    if (bannerWordEl) bannerWordEl.textContent = nextBoard.targetWord;
    if (bannerEl) {
      bannerEl.classList.remove("is-floating");
      bannerEl.hidden = false;
      void bannerEl.offsetWidth;
      bannerEl.classList.add("is-floating");
    }

    game.levelPauseTimer = setTimeout(() => {
      game.levelPauseTimer = null;
      if (game.destroyed) return;

      game.level = nextLevel;
      game.board = nextBoard;
      applyBoardToGrid(nextBoard);
      runPreLevelCountdown(() => {
        if (game.destroyed) return;
        gridEl.classList.remove("is-level-paused");
        game.transitioning = false;
        game.startTime = performance.now();
        game.rafId = requestAnimationFrame(tickTimer);
      });
    }, LEVEL_PAUSE_MS);
  };

  const onPointerDown = (e) => {
    if (game.destroyed || game.finishing || game.transitioning) return;
    if (e.button !== undefined && e.button !== 0) return;
    if (activePointerId !== null) return;

    cachedGridRect = gridEl.getBoundingClientRect();
    const startIdx = getCellIdxFromCoords(e.clientX, e.clientY);
    const total = game.board.gridSize * game.board.gridSize;
    if (startIdx < 0 || startIdx >= total) return;

    if (e.cancelable) e.preventDefault();
    activePointerId = e.pointerId !== undefined ? e.pointerId : "mouse";
    dragStartIdx = startIdx;
    lastPointerCellIdx = startIdx;

    if (e.pointerId !== undefined && typeof gridEl.setPointerCapture === "function") {
      try { gridEl.setPointerCapture(e.pointerId); } catch (_) {}
    }
    applySelectionHighlight([startIdx]);
  };

  const onPointerMove = (e) => {
    if (game.destroyed || game.finishing || game.transitioning || activePointerId === null) return;
    const pid = e.pointerId !== undefined ? e.pointerId : "mouse";
    if (pid !== activePointerId) return;

    const currIdx = getCellIdxFromCoords(e.clientX, e.clientY);
    if (currIdx < 0 || currIdx === lastPointerCellIdx) return;
    lastPointerCellIdx = currIdx;

    const lineIndices = computeSnappedLineIndices(dragStartIdx, currIdx, game.board.gridSize);
    if (
      lineIndices.length !== selectedIndices.length ||
      lineIndices.some((v, idx) => v !== selectedIndices[idx])
    ) {
      applySelectionHighlight(lineIndices);
    }
  };

  const finishDrag = (e, isCancel) => {
    if (activePointerId === null) return;
    const pid = e && e.pointerId !== undefined ? e.pointerId : "mouse";
    if (pid !== activePointerId) return;

    if (e && e.pointerId !== undefined && typeof gridEl.releasePointerCapture === "function") {
      try {
        if (gridEl.hasPointerCapture && gridEl.hasPointerCapture(e.pointerId)) {
          gridEl.releasePointerCapture(e.pointerId);
        }
      } catch (_) {}
    }

    const traced = selectedIndices.slice();
    activePointerId = null;
    dragStartIdx = -1;
    lastPointerCellIdx = -1;

    if (isCancel || game.destroyed || game.finishing || game.transitioning) {
      clearSelectionHighlight();
      return;
    }

    if (isExactForwardMatch(traced, game.board.validIndices)) {
      game.wordsFound += 1;
      transitionToNextLevel(game.level + 1);
    } else {
      clearSelectionHighlight();
      flashWrongCells(traced);
    }
  };

  const onPointerUp = (e) => finishDrag(e, false);
  const onPointerCancel = (e) => finishDrag(e, true);
  const onResize = () => { cachedGridRect = null; };

  gridEl.addEventListener("pointerdown", onPointerDown);
  gridEl.addEventListener("pointermove", onPointerMove);
  gridEl.addEventListener("pointerup", onPointerUp);
  gridEl.addEventListener("pointercancel", onPointerCancel);
  window.addEventListener("resize", onResize, { passive: true });

  const renderDefeatScreen = (reachedLevel, playedMode) => {
    ctx.destroyActiveMiniGame();
    window.__isMiniGameScreenOpen = true;

    const body = document.getElementById("blogModalBody");
    if (!body) return;

    const whCfg = (window.gamesData && window.gamesData.wordHunt) || {};
    const retryStyle = ctx.btnStyleAttr(ctx.normHex(whCfg.retryBtnColor || "#4a63ab"));
    const backStyle = ctx.btnStyleAttr(ctx.normHex(whCfg.backBtnColor || "#1f2b4d"));
    const crestHTML = ctx.buildResultCardCrestHTML();

    body.innerHTML = `
      <div class="minigame-result-stage">
        <div class="minigame-result-card is-defeat">
          ${crestHTML}
          <span class="minigame-result-kicker">Tiempo agotado</span>
          <h2 class="minigame-result-title is-big-score-num">${reachedLevel}</h2>
          <span class="minigame-result-kicker">Nivel alcanzado</span>
          <div class="minigame-record-mount" data-game-record-slot></div>
          <div class="minigame-card-divider" aria-hidden="true"><span>✠</span></div>
          <div class="minigame-result-buttons">
            <div class="minigame-result-circle-actions">
              <button type="button" class="game-custom-btn is-volver-btn is-circle-action-btn" style="${backStyle}" onclick="exitMiniGameVolver()" title="Volver" aria-label="Volver"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button>
              <button type="button" class="game-custom-btn is-circle-action-btn" style="${retryStyle}" onclick="launchMiniGameFromBlog('wordhunt', '${playedMode}')" title="Reintentar" aria-label="Reintentar"><i class="fa-solid fa-rotate-right" aria-hidden="true"></i></button>
            </div>
          </div>
        </div>
      </div>
    `;

    const cardEl = body.querySelector(".minigame-result-card");
    const mountEl = body.querySelector("[data-game-record-slot]");
    if (mountEl) {
      const loaderPromise = typeof window.ensureGameRecordsLoaded === "function"
        ? window.ensureGameRecordsLoaded()
        : import("./game-records.js").catch(() => null);
      loaderPromise.then((recMod) => {
        if (!recMod || typeof recMod.handleGameResultRecordFlow !== "function" || !mountEl.isConnected) return;
        const modeId = playedMode === "decoys" ? "wordhunt_decoys" : "wordhunt_repeated";
        recMod.handleGameResultRecordFlow({
          modeId,
          primaryScore: reachedLevel,
          timeMs: 0,
          displayScore: `Nivel ${reachedLevel}`,
          mountEl,
          onNewRecordSaved: () => {
            if (cardEl && cardEl.isConnected) {
              cardEl.classList.remove("is-defeat");
              cardEl.classList.add("is-victory", "is-record-broken");
            }
          }
        });
      });
    }
  };

  const tickTimer = (now) => {
    if (game.destroyed || game.finishing || game.transitioning) return;
    const remainingMs = Math.max(0, game.durationMs - (now - game.startTime));

    if (!document.hidden && timerEl) {
      const secsText = `${(remainingMs / 1000).toFixed(1)} s`;
      if (secsText !== lastTimerText) {
        lastTimerText = secsText;
        timerEl.textContent = secsText;
      }
      const isDanger = remainingMs <= 3000;
      if (isDanger !== wasDangerTime) {
        wasDangerTime = isDanger;
        timerEl.classList.toggle("is-danger-time", isDanger);
      }
    }

    if (remainingMs <= 0) {
      game.finishing = true;
      game.rafId = null;
      activePointerId = null;
      clearSelectionHighlight();
      gridEl.classList.add("is-board-complete");

      const validIdxs = game.board.validIndices;
      for (let i = 0; i < validIdxs.length; i++) {
        const el = cellEls[validIdxs[i]];
        if (el) el.classList.add("is-reveal-valid");
      }

      const finalLevel = game.level;
      const playedMode = game.mode;
      game.finishTimer = setTimeout(() => {
        if (game.destroyed) return;
        renderDefeatScreen(finalLevel, playedMode);
      }, TIMEOUT_REVEAL_MS);
      return;
    }

    game.rafId = requestAnimationFrame(tickTimer);
  };

  game.destroy = () => {
    game.destroyed = true;
    if (game.rafId) {
      cancelAnimationFrame(game.rafId);
      game.rafId = null;
    }
    if (game.levelPauseTimer) {
      clearTimeout(game.levelPauseTimer);
      game.levelPauseTimer = null;
    }
    if (game.finishTimer) {
      clearTimeout(game.finishTimer);
      game.finishTimer = null;
    }
    if (game.wrongTimers) {
      game.wrongTimers.forEach((tid) => clearTimeout(tid));
      game.wrongTimers.clear();
    }
    gridEl.removeEventListener("pointerdown", onPointerDown);
    gridEl.removeEventListener("pointermove", onPointerMove);
    gridEl.removeEventListener("pointerup", onPointerUp);
    gridEl.removeEventListener("pointercancel", onPointerCancel);
    window.removeEventListener("resize", onResize);
    if (countdownEl) countdownEl.hidden = true;
    activePointerId = null;
    selectedIndices = [];
    cachedGridRect = null;
    cellEls = [];
  };

  ctx.setActiveMiniGame(game);
  game.levelPauseTimer = setTimeout(() => {
    game.levelPauseTimer = null;
    if (game.destroyed) return;

    runPreLevelCountdown(() => {
      if (game.destroyed) return;
      gridEl.classList.remove("is-level-paused");
      game.transitioning = false;
      game.startTime = performance.now();
      game.rafId = requestAnimationFrame(tickTimer);
    });
  }, LEVEL_PAUSE_MS);
}
