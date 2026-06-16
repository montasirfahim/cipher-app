// ==========================================
// 1. Data Dictionary for Cipher Information
// ==========================================
const cipherDetails = {
  caesar: {
    title: "Caesar Cipher",
    sub: "Monoalphabetic Substitution Cipher",
    themeRgb: "16, 185, 129", // Emerald
    themeColor: "#10b981",
    definition: "The Caesar Cipher is one of the oldest and simplest encryption techniques. It is a monoalphabetic substitution cipher where each letter in the plaintext is shifted a fixed number of positions down the alphabet. For instance, with a shift of 3, 'A' becomes 'D', 'B' becomes 'E', and so on. The method is famously named after Julius Caesar, who used it to communicate securely with his generals.",
    features: [
      "Symmetric key structure (the shift amount is the key for both encrypt/decrypt).",
      "Shift-based substitution across a 26-letter alphabet space.",
      "Extremely small key space of only 25 unique possibilities (excluding shift 0).",
      "Character-by-character mapping (preserves spacing and punctuation in standard implementations)."
    ],
    advantages: [
      "Extremely simple to compute and execute manually.",
      "Requires minimal mental overhead and is highly intuitive to learn.",
      "Great for basic obfuscation or lightweight puzzles (like ROT13)."
    ],
    disadvantages: [
      "Trivial to break using brute-force (trying all 25 possible shifts takes seconds).",
      "Vulnerable to frequency analysis; letter distributions are unchanged, only offset.",
      "Zero security for modern data protection."
    ]
  },
  playfair: {
    title: "Playfair Cipher",
    sub: "Polygraphic Substitution Cipher",
    themeRgb: "6, 182, 212", // Cyan
    themeColor: "#06b6d4",
    definition: "The Playfair Cipher was the first practical digraph substitution cipher. It encrypts pairs of letters (digraphs) rather than single letters, using a 5x5 grid generated from a secret keyword. Designed by Charles Wheatstone in 1854, it was named after Lord Playfair, who popularized its use. British and Allied forces used it during the Boer War and World War I for field tactical communications due to its speed.",
    features: [
      "Polygraphic cipher that processes pairs of letters (digraphs) to disrupt single-character frequencies.",
      "Constructed using a 5x5 grid containing a keyword, combining 'I' and 'J' into a single grid space.",
      "Pads odd-length messages and double letters in a pair with filler characters (e.g., 'X').",
      "Operates using relative grid positions: same row (shift right), same column (shift down), and rectangle (swap columns)."
    ],
    advantages: [
      "Much stronger than monoalphabetic ciphers; analyzing 676 digraph pairs is far harder than 26 single letters.",
      "Flat frequency distribution disrupts simple single-character analysis.",
      "Can be fully worked out in the field with just paper, pencil, and a keyword."
    ],
    disadvantages: [
      "Vulnerable to digraph frequency analysis and known-plaintext attacks.",
      "Cannot easily handle numbers, punctuation, or mixed-case text.",
      "The grid structure can be mathematically reconstructed if enough ciphertext is intercepted."
    ]
  },
  hill: {
    title: "Hill Cipher",
    sub: "Polygraphic Substitution Cipher using Linear Algebra",
    themeRgb: "99, 102, 241", // Indigo
    themeColor: "#6366f1",
    definition: "Invented by Lester S. Hill in 1929, the Hill Cipher is a polygraphic substitution cipher utilizing linear algebra. It represents blocks of letters as vectors and multiplies them by an invertible NxN key matrix (modulo 26). The matrix is the encryption key, and its modular inverse is the decryption key. It was the first cipher to handle block sizes larger than three characters effectively.",
    features: [
      "Block-oriented substitution mapping letter combinations to coordinates.",
      "Relies on matrix multiplication and modular arithmetic (mod 26).",
      "The key matrix must have a determinant coprime to 26 to be invertible (i.e. gcd(det, 26) = 1).",
      "Pads input blocks to match the matrix dimension (block size N)."
    ],
    advantages: [
      "Excellent diffusion: altering a single letter changes the entire output block.",
      "Hides single-letter and digraph frequencies extremely well with block sizes of 3x3 or higher.",
      "Has a strong, rigorous mathematical formulation."
    ],
    disadvantages: [
      "Completely vulnerable to a known-plaintext attack; keys can be solved using modular matrix inversion.",
      "Extremely tedious and error-prone to perform manually without computational aids.",
      "Using an invalid key matrix (non-invertible) prevents decryption."
    ]
  },
  vigenere: {
    title: "Vigenère Cipher",
    sub: "Polyalphabetic Substitution Cipher",
    themeRgb: "245, 158, 11", // Amber
    themeColor: "#f59e0b",
    definition: "The Vigenère Cipher is a method of encrypting alphabetic text by using a repeating keyword as a sequence of Caesar shifts. It uses the 'Tabula Recta'—a grid of 26 shifted Caesar alphabets. First described by Giovan Battista Bellaso in 1553, it was later misattributed to Blaise de Vigenère. For over 300 years, it was considered unbreakable and was known as 'le chiffre indéchiffrable' (the indecipherable cipher).",
    features: [
      "Polyalphabetic substitution cipher, applying different shifts cyclically.",
      "The keyword length determines the key period (number of Caesar alphabets used).",
      "Shifts are calculated by adding the numeric value of the message letter and key letter.",
      "Preserves non-alphabetic characters (spaces, punctuation) without shifting them."
    ],
    advantages: [
      "Hides single-letter frequency spikes; a single plaintext letter can map to multiple ciphertext letters.",
      "Large keyspace that scales exponentially with key length (26^length).",
      "Very simple to use with standard index sheets or tables."
    ],
    disadvantages: [
      "The repeating key creates repeating patterns (periodicity) in the ciphertext.",
      "Susceptible to Kasiski examination and index of coincidence tests to uncover key length.",
      "Once key length is found, it simplifies into multiple easily-solved Caesar ciphers."
    ]
  },
  railfence: {
    title: "Rail Fence Cipher",
    sub: "Classical Transposition Cipher",
    themeRgb: "244, 63, 94", // Rose
    themeColor: "#f43f5e",
    definition: "The Rail Fence Cipher (also called the Zig-zag Cipher) is a form of transposition cipher. Instead of substituting letters, it changes their positions. The plaintext is written diagonally downwards on imaginary 'rails' of a fence, bouncing back up when reaching the bottom rail, and so on. The ciphertext is then read off row-by-row (rail-by-rail) from top to bottom.",
    features: [
      "Transposition cipher that scrambles letter positions while preserving their identities.",
      "The key is the number of rails (rows) in the zig-zag grid.",
      "Follows a simple geometric, periodic wave path (zigzag).",
      "Letter frequency distribution remains identical to the original language."
    ],
    advantages: [
      "Visually intuitive, easy to draw, and simple to compute by hand.",
      "Excellent when combined with substitution ciphers to form 'product ciphers'.",
      "Completely hides the letter combinations of short words."
    ],
    disadvantages: [
      "Extremely weak security; the number of rails is typically small, making brute-force trivial.",
      "Vulnerable to anagramming techniques.",
      "Letter frequencies are completely unchanged, signaling transposition immediately."
    ]
  }
};

// ==========================================
// 2. Application State Variables
// ==========================================
let activeCipher = "caesar";

// Default keys/configurations for each cipher
const cipherConfigs = {
  caesar: { shift: 3 },
  playfair: { key: "PLAYFAIR" },
  hill: { matrix: [[3, 3], [2, 5]] }, // default invertible
  vigenere: { key: "LEMON" },
  railfence: { rails: 3 }
};

// ==========================================
// 3. Mathematical Helpers
// ==========================================

// Greatest Common Divisor
function gcd(a, b) {
  while (b) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

// Modular multiplicative inverse of 'a' modulo 'm'
function modInverse(a, m) {
  a = ((a % m) + m) % m;
  for (let x = 1; x < m; x++) {
    if ((a * x) % m === 1) {
      return x;
    }
  }
  return -1;
}

// ==========================================
// 4. Cipher Algorithmic Implementations
// ==========================================

// --- CAESAR CIPHER ---
function caesarEncrypt(text, shift) {
  let result = "";
  shift = ((shift % 26) + 26) % 26; // normalize shift
  for (let i = 0; i < text.length; i++) {
    let char = text[i];
    if (char.match(/[a-z]/i)) {
      let code = text.charCodeAt(i);
      // Uppercase
      if (code >= 65 && code <= 90) {
        char = String.fromCharCode(((code - 65 + shift) % 26) + 65);
      }
      // Lowercase
      else if (code >= 97 && code <= 122) {
        char = String.fromCharCode(((code - 97 + shift) % 26) + 97);
      }
    }
    result += char;
  }
  return result;
}

function caesarDecrypt(text, shift) {
  return caesarEncrypt(text, 26 - shift);
}

// --- PLAYFAIR CIPHER ---
let playfairMatrix = [];

function generatePlayfairMatrix(key) {
  key = key.toUpperCase().replace(/J/g, "I");
  let alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
  let used = "";
  let fullKey = key + alphabet;

  for (let char of fullKey) {
    if (!used.includes(char) && char >= 'A' && char <= 'Z') {
      used += char;
    }
  }

  playfairMatrix = [];
  for (let i = 0; i < 5; i++) {
    playfairMatrix.push(used.slice(i * 5, i * 5 + 5).split(""));
  }
  return playfairMatrix;
}

function findPlayfairPosition(char) {
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      if (playfairMatrix[r][c] === char) return [r, c];
    }
  }
  return [0, 0];
}

function preparePlayfairText(text) {
  text = text.toUpperCase().replace(/J/g, "I").replace(/[^A-Z]/g, "");
  let result = "";

  for (let i = 0; i < text.length; i++) {
    result += text[i];
    if (i + 1 < text.length) {
      if (text[i] === text[i + 1]) {
        result += "X"; // Insert X filler for duplicate pairs
      }
    }
  }

  if (result.length % 2 !== 0) {
    result += "X"; // Pad if odd length
  }
  return result;
}

function playfairEncrypt(text, key) {
  generatePlayfairMatrix(key);
  let prepared = preparePlayfairText(text);
  if (!prepared) return "";
  let result = "";

  for (let i = 0; i < prepared.length; i += 2) {
    let [r1, c1] = findPlayfairPosition(prepared[i]);
    let [r2, c2] = findPlayfairPosition(prepared[i + 1]);

    if (r1 === r2) {
      // Same row -> Shift columns right
      result += playfairMatrix[r1][(c1 + 1) % 5];
      result += playfairMatrix[r2][(c2 + 1) % 5];
    } else if (c1 === c2) {
      // Same col -> Shift rows down
      result += playfairMatrix[(r1 + 1) % 5][c1];
      result += playfairMatrix[(r2 + 1) % 5][c2];
    } else {
      // Box swap columns
      result += playfairMatrix[r1][c2];
      result += playfairMatrix[r2][c1];
    }
  }
  return result;
}

function playfairDecrypt(text, key) {
  generatePlayfairMatrix(key);
  let cleanText = text.toUpperCase().replace(/J/g, "I").replace(/[^A-Z]/g, "");
  if (cleanText.length % 2 !== 0) {
    // Decrypt needs pairs, pad if user typed invalid odd length
    cleanText += "X";
  }
  let result = "";

  for (let i = 0; i < cleanText.length; i += 2) {
    let [r1, c1] = findPlayfairPosition(cleanText[i]);
    let [r2, c2] = findPlayfairPosition(cleanText[i + 1]);

    if (r1 === r2) {
      // Same row -> Shift columns left
      result += playfairMatrix[r1][(c1 + 4) % 5];
      result += playfairMatrix[r2][(c2 + 4) % 5];
    } else if (c1 === c2) {
      // Same col -> Shift rows up
      result += playfairMatrix[(r1 + 4) % 5][c1];
      result += playfairMatrix[(r2 + 4) % 5][c2];
    } else {
      // Box swap
      result += playfairMatrix[r1][c2];
      result += playfairMatrix[r2][c1];
    }
  }
  return result;
}

// --- HILL CIPHER (2x2 Matrix) ---
function validateHillMatrix(matrix) {
  const a = matrix[0][0];
  const b = matrix[0][1];
  const c = matrix[1][0];
  const d = matrix[1][1];

  let det = (a * d - b * c) % 26;
  det = (det + 26) % 26; // positive modulo
  
  return {
    det: det,
    isValid: det !== 0 && gcd(det, 26) === 1
  };
}

function hillEncrypt(text, matrix) {
  const validation = validateHillMatrix(matrix);
  if (!validation.isValid) {
    return "ERROR: Key matrix is not invertible modulo 26! Please fix the key matrix.";
  }

  // Pre-process: uppercase, alpha characters only
  let cleanText = text.toUpperCase().replace(/[^A-Z]/g, "");
  if (cleanText.length === 0) return "";
  
  if (cleanText.length % 2 !== 0) {
    cleanText += "X"; // block pad
  }

  const a = matrix[0][0];
  const b = matrix[0][1];
  const c = matrix[1][0];
  const d = matrix[1][1];

  let result = "";
  for (let i = 0; i < cleanText.length; i += 2) {
    let p1 = cleanText.charCodeAt(i) - 65;
    let p2 = cleanText.charCodeAt(i + 1) - 65;

    let c1 = (a * p1 + b * p2) % 26;
    let c2 = (c * p1 + d * p2) % 26;

    result += String.fromCharCode(c1 + 65);
    result += String.fromCharCode(c2 + 65);
  }
  return result;
}

function hillDecrypt(text, matrix) {
  const validation = validateHillMatrix(matrix);
  if (!validation.isValid) {
    return "ERROR: Key matrix is not invertible modulo 26! Please fix the key matrix.";
  }

  let cleanText = text.toUpperCase().replace(/[^A-Z]/g, "");
  if (cleanText.length === 0) return "";
  if (cleanText.length % 2 !== 0) {
    cleanText += "X"; // Ensure pairs
  }

  const a = matrix[0][0];
  const b = matrix[0][1];
  const c = matrix[1][0];
  const d = matrix[1][1];

  // Invert determinant
  let invDet = modInverse(validation.det, 26);
  if (invDet === -1) return "ERROR: Determinant inversion failed.";

  // Calculate inverse matrix modulo 26
  // Adj(K) = [[d, -b], [-c, a]]
  let invA = (d * invDet) % 26;
  let invB = (-b * invDet) % 26;
  let invC = (-c * invDet) % 26;
  let invD = (a * invDet) % 26;

  invA = (invA + 26) % 26;
  invB = (invB + 26) % 26;
  invC = (invC + 26) % 26;
  invD = (invD + 26) % 26;

  let result = "";
  for (let i = 0; i < cleanText.length; i += 2) {
    let c1 = cleanText.charCodeAt(i) - 65;
    let c2 = cleanText.charCodeAt(i + 1) - 65;

    let p1 = (invA * c1 + invB * c2) % 26;
    let p2 = (invC * c1 + invD * c2) % 26;

    result += String.fromCharCode(p1 + 65);
    result += String.fromCharCode(p2 + 65);
  }
  return result;
}

// --- VIGENÈRE CIPHER ---
function vigenereEncrypt(text, key) {
  key = key.toUpperCase().replace(/[^A-Z]/g, "");
  if (!key) return text; // return original if key is empty
  
  let result = "";
  let keyIndex = 0;

  for (let i = 0; i < text.length; i++) {
    let char = text[i];
    if (char.match(/[a-z]/i)) {
      let code = text.charCodeAt(i);
      let keyShift = key.charCodeAt(keyIndex % key.length) - 65;
      
      if (code >= 65 && code <= 90) {
        char = String.fromCharCode(((code - 65 + keyShift) % 26) + 65);
        keyIndex++;
      } else if (code >= 97 && code <= 122) {
        char = String.fromCharCode(((code - 97 + keyShift) % 26) + 97);
        keyIndex++;
      }
    }
    result += char;
  }
  return result;
}

function vigenereDecrypt(text, key) {
  key = key.toUpperCase().replace(/[^A-Z]/g, "");
  if (!key) return text;

  let result = "";
  let keyIndex = 0;

  for (let i = 0; i < text.length; i++) {
    let char = text[i];
    if (char.match(/[a-z]/i)) {
      let code = text.charCodeAt(i);
      let keyShift = key.charCodeAt(keyIndex % key.length) - 65;
      let decryptShift = (26 - keyShift) % 26;

      if (code >= 65 && code <= 90) {
        char = String.fromCharCode(((code - 65 + decryptShift) % 26) + 65);
        keyIndex++;
      } else if (code >= 97 && code <= 122) {
        char = String.fromCharCode(((code - 97 + decryptShift) % 26) + 97);
        keyIndex++;
      }
    }
    result += char;
  }
  return result;
}

// --- RAIL FENCE CIPHER ---
function railfenceEncrypt(text, rails) {
  if (rails < 2) return text;
  
  // Create rail lists
  let railList = [];
  for (let i = 0; i < rails; i++) railList.push([]);

  let rail = 0;
  let dirDown = true;

  for (let i = 0; i < text.length; i++) {
    railList[rail].push(text[i]);

    if (rail === 0) dirDown = true;
    else if (rail === rails - 1) dirDown = false;

    rail += dirDown ? 1 : -1;
  }

  // Concatenate rows
  let result = "";
  for (let i = 0; i < rails; i++) {
    result += railList[i].join("");
  }
  return result;
}

function railfenceDecrypt(text, rails) {
  if (rails < 2) return text;

  // Create markers for the rail positions
  let fence = [];
  for (let i = 0; i < rails; i++) {
    fence.push(new Array(text.length).fill(null));
  }

  let rail = 0;
  let dirDown = true;

  // Mark positions
  for (let i = 0; i < text.length; i++) {
    fence[rail][i] = '*';

    if (rail === 0) dirDown = true;
    else if (rail === rails - 1) dirDown = false;

    rail += dirDown ? 1 : -1;
  }

  // Fill in the letters row by row
  let textIndex = 0;
  for (let r = 0; r < rails; r++) {
    for (let c = 0; c < text.length; c++) {
      if (fence[r][c] === '*' && textIndex < text.length) {
        fence[r][c] = text[textIndex++];
      }
    }
  }

  // Read off diagonal zig-zag paths
  let result = "";
  rail = 0;
  dirDown = true;

  for (let i = 0; i < text.length; i++) {
    result += fence[rail][i];

    if (rail === 0) dirDown = true;
    else if (rail === rails - 1) dirDown = false;

    rail += dirDown ? 1 : -1;
  }

  return result;
}

// ==========================================
// 5. Active Visualizer Render Engine
// ==========================================
function updateVisualizer() {
  const container = document.getElementById("visualizer-container");
  const textVal = document.getElementById("text-input").value;
  container.innerHTML = ""; // clear

  if (activeCipher === "caesar") {
    // Render sliding alphabet table
    const shift = cipherConfigs.caesar.shift;
    
    const outerBox = document.createElement("div");
    outerBox.className = "caesar-wheel-box";

    const standardAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const shiftedAlphabet = standardAlphabet.slice(shift) + standardAlphabet.slice(0, shift);

    // Grid row
    const row = document.createElement("div");
    row.className = "caesar-wheel-row";

    for (let i = 0; i < 26; i++) {
      const cell = document.createElement("div");
      cell.className = "caesar-wheel-cell";
      
      const pChar = standardAlphabet[i];
      const cChar = shiftedAlphabet[i];

      // Highlight cell if this letter exists in text input
      const cleanUpperText = textVal.toUpperCase();
      if (cleanUpperText.includes(pChar)) {
        cell.classList.add("active");
      }

      cell.innerHTML = `<b>${cChar}</b><span>${pChar}</span>`;
      row.appendChild(cell);
    }
    
    outerBox.appendChild(row);
    container.appendChild(outerBox);
  }
  else if (activeCipher === "playfair") {
    // Render 5x5 Matrix table
    const key = cipherConfigs.playfair.key;
    const matrix = generatePlayfairMatrix(key);

    const grid = document.createElement("div");
    grid.className = "playfair-grid";

    // Flatten grid and display
    const keywordUpper = key.toUpperCase().replace(/J/g, "I");
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const cell = document.createElement("div");
        cell.className = "playfair-cell";
        const letter = matrix[r][c];
        cell.innerText = letter;

        // Highlight letters belonging to the key phrase
        if (keywordUpper.includes(letter)) {
          cell.classList.add("highlight-key");
        }

        grid.appendChild(cell);
      }
    }
    container.appendChild(grid);
  }
  else if (activeCipher === "hill") {
    // Render 2x2 Matrix arithmetic equation
    const matrix = cipherConfigs.hill.matrix;
    const textSample = textVal.toUpperCase().replace(/[^A-Z]/g, "") || "HE";
    const char1 = textSample[0] || "H";
    const char2 = textSample[1] || "E";
    
    const p1 = char1.charCodeAt(0) - 65;
    const p2 = char2.charCodeAt(0) - 65;

    // Encrypted vectors
    const c1 = (matrix[0][0] * p1 + matrix[0][1] * p2) % 26;
    const c2 = (matrix[1][0] * p1 + matrix[1][1] * p2) % 26;

    const resChar1 = String.fromCharCode(c1 + 65);
    const resChar2 = String.fromCharCode(c2 + 65);

    const mathBox = document.createElement("div");
    mathBox.className = "hill-equation-container";

    mathBox.innerHTML = `
      <div style="font-size: 13.5px; color: var(--text-secondary); margin-bottom: 8px;">
        Linear Transformation on block <b>"${char1 + char2}"</b>:
      </div>
      <div class="hill-matrix-math">
        <div class="bracket-matrix bracket-matrix-2x1">
          <div>${resChar1} (${c1})</div>
          <div>${resChar2} (${c2})</div>
        </div>
        <div>=</div>
        <div class="bracket-matrix bracket-matrix-2x2">
          <div>${matrix[0][0]}</div><div>${matrix[0][1]}</div>
          <div>${matrix[1][0]}</div><div>${matrix[1][1]}</div>
        </div>
        <div>•</div>
        <div class="bracket-matrix bracket-matrix-2x1">
          <div>${char1} (${p1})</div>
          <div>${char2} (${p2})</div>
        </div>
        <div>(mod 26)</div>
      </div>
    `;
    container.appendChild(mathBox);
  }
  else if (activeCipher === "vigenere") {
    // Render repeating keyword alignment below text
    const key = cipherConfigs.vigenere.key.toUpperCase().replace(/[^A-Z]/g, "") || "LEMON";
    let processedText = textVal || "SAMPLE TEXT";
    
    let keySeq = "";
    let keyIndex = 0;
    
    for (let i = 0; i < processedText.length; i++) {
      let char = processedText[i];
      if (char.match(/[a-z]/i)) {
        keySeq += key[keyIndex % key.length];
        keyIndex++;
      } else {
        keySeq += char; // maintain spaces and punctuation in key alignment display
      }
    }

    const outputBox = document.createElement("div");
    outputBox.className = "vigenere-mapping-box";
    outputBox.innerHTML = `
      <div class="vigenere-row"><span class="vigenere-label">Plaintext:</span><span class="vigenere-plain">${processedText}</span></div>
      <div class="vigenere-row"><span class="vigenere-label">Keyword:</span><span class="vigenere-value">${keySeq}</span></div>
    `;
    container.appendChild(outputBox);
  }
  else if (activeCipher === "railfence") {
    // Render Zig-zag rail grid representation
    const rails = cipherConfigs.railfence.rails;
    const sampleText = (textVal || "HELLO WORLD").slice(0, 36); // Keep it small for visualizer width limit

    let grid = [];
    for (let i = 0; i < rails; i++) {
      grid.push(new Array(sampleText.length).fill("."));
    }

    let r = 0;
    let dirDown = true;
    for (let c = 0; c < sampleText.length; c++) {
      grid[r][c] = sampleText[c];
      if (r === 0) dirDown = true;
      else if (r === rails - 1) dirDown = false;
      r += dirDown ? 1 : -1;
    }

    // Build ASCII drawing
    let ascii = "";
    for (let i = 0; i < rails; i++) {
      for (let j = 0; j < sampleText.length; j++) {
        if (grid[i][j] !== ".") {
          ascii += `<b>${grid[i][j]}</b> `;
        } else {
          ascii += "<span>.</span> ";
        }
      }
      ascii += "\n";
    }

    const pre = document.createElement("pre");
    pre.className = "railfence-grid-pre";
    pre.innerHTML = ascii;
    container.appendChild(pre);
  }
}

// ==========================================
// 6. Dynamic Configuration Panel Render
// ==========================================
function renderConfigInputs() {
  const container = document.getElementById("cipher-settings-container");
  container.innerHTML = ""; // Clear existing

  if (activeCipher === "caesar") {
    const shift = cipherConfigs.caesar.shift;
    container.innerHTML = `
      <div class="input-group">
        <label for="caesar-shift-input">Shift Value (Key offset)</label>
        <div class="slider-group">
          <input type="range" id="caesar-shift-slider" min="0" max="25" value="${shift}" class="caesar-slider">
          <span id="caesar-shift-badge" class="slider-val-badge">${shift}</span>
        </div>
      </div>
    `;

    // Bind slider events
    const slider = document.getElementById("caesar-shift-slider");
    const badge = document.getElementById("caesar-shift-badge");
    slider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value);
      badge.innerText = val;
      cipherConfigs.caesar.shift = val;
      updateVisualizer();
      autoTrigger();
    });
  }
  else if (activeCipher === "playfair") {
    const key = cipherConfigs.playfair.key;
    container.innerHTML = `
      <div class="input-group">
        <label for="playfair-key-input">Keyword / Phrase (Spaces are filtered, J merged to I)</label>
        <input type="text" id="playfair-key-input" value="${key}" placeholder="e.g. PLAYFAIR" autocomplete="off">
      </div>
    `;

    // Bind events
    const input = document.getElementById("playfair-key-input");
    input.addEventListener("input", (e) => {
      cipherConfigs.playfair.key = e.target.value.replace(/[^A-Za-z]/g, "");
      updateVisualizer();
      autoTrigger();
    });
  }
  else if (activeCipher === "hill") {
    const matrix = cipherConfigs.hill.matrix;
    
    // Matrix inputs HTML
    container.innerHTML = `
      <div class="input-group">
        <label>2x2 Invertible Integer Matrix (Modulo 26)</label>
        <div style="display: flex; gap: 20px; align-items: center;">
          <div class="matrix-input-grid">
            <input type="number" id="m00" class="matrix-cell" value="${matrix[0][0]}">
            <input type="number" id="m01" class="matrix-cell" value="${matrix[0][1]}">
            <input type="number" id="m10" class="matrix-cell" value="${matrix[1][0]}">
            <input type="number" id="m11" class="matrix-cell" value="${matrix[1][1]}">
          </div>
          <div>
            <div id="hill-status" class="matrix-status-text">
              <!-- Dynamically checks modular inverse invertibility -->
            </div>
          </div>
        </div>
      </div>
    `;

    // Invertibility check helper inside DOM bind
    function checkHillValid() {
      const m00 = parseInt(document.getElementById("m00").value) || 0;
      const m01 = parseInt(document.getElementById("m01").value) || 0;
      const m10 = parseInt(document.getElementById("m10").value) || 0;
      const m11 = parseInt(document.getElementById("m11").value) || 0;

      const userMat = [[m00, m01], [m10, m11]];
      cipherConfigs.hill.matrix = userMat;

      const check = validateHillMatrix(userMat);
      const statusEl = document.getElementById("hill-status");

      if (check.isValid) {
        statusEl.innerHTML = `
          <span class="matrix-status-valid">
            <svg style="width: 14px; height: 14px; vertical-align: middle; display: inline-block; fill: currentColor; margin-right: 4px;" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
            Valid key (Det: ${check.det})
          </span>
        `;
      } else {
        statusEl.innerHTML = `
          <span class="matrix-status-invalid">
            <svg style="width: 14px; height: 14px; vertical-align: middle; display: inline-block; fill: currentColor; margin-right: 4px;" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            Invalid Det: ${check.det} (non-coprime to 26)
          </span>
        `;
      }
      updateVisualizer();
      autoTrigger();
    }

    // Connect event triggers
    ["m00", "m01", "m10", "m11"].forEach(id => {
      document.getElementById(id).addEventListener("input", checkHillValid);
    });

    // Run once at load
    checkHillValid();
  }
  else if (activeCipher === "vigenere") {
    const key = cipherConfigs.vigenere.key;
    container.innerHTML = `
      <div class="input-group">
        <label for="vigenere-key-input">Key String (Alpha characters only)</label>
        <input type="text" id="vigenere-key-input" value="${key}" placeholder="e.g. LEMON" autocomplete="off">
      </div>
    `;

    // Bind event
    const input = document.getElementById("vigenere-key-input");
    input.addEventListener("input", (e) => {
      cipherConfigs.vigenere.key = e.target.value.replace(/[^A-Za-z]/g, "");
      updateVisualizer();
      autoTrigger();
    });
  }
  else if (activeCipher === "railfence") {
    const rails = cipherConfigs.railfence.rails;
    container.innerHTML = `
      <div class="input-group">
        <label for="railfence-rails-input">Number of Rails (Depth level, min 2)</label>
        <input type="number" id="railfence-rails-input" min="2" max="15" value="${rails}">
      </div>
    `;

    // Bind event
    const input = document.getElementById("railfence-rails-input");
    input.addEventListener("input", (e) => {
      let val = parseInt(e.target.value) || 2;
      if (val < 2) val = 2;
      cipherConfigs.railfence.rails = val;
      updateVisualizer();
      autoTrigger();
    });
  }
}

// ==========================================
// 7. Tab Switch Layout Population
// ==========================================
function switchCipher(cipherName) {
  activeCipher = cipherName;
  const cipher = cipherDetails[cipherName];

  // Modify active class on navbar items
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.remove("active");
  });
  
  const navBtn = document.getElementById(`nav-${cipherName}`);
  if (navBtn) navBtn.classList.add("active");

  // Modify CSS dynamic colors
  document.documentElement.style.setProperty("--accent-rgb", cipher.themeRgb);
  document.documentElement.style.setProperty("--accent-color", cipher.themeColor);

  // Update educational titles & text content
  document.getElementById("cipher-title").innerText = cipher.title;
  document.getElementById("cipher-sub").innerText = cipher.sub;
  document.getElementById("cipher-definition").innerText = cipher.definition;

  // Features list populate
  const featuresList = document.getElementById("cipher-features");
  featuresList.innerHTML = "";
  cipher.features.forEach(feat => {
    const li = document.createElement("li");
    li.innerText = feat;
    featuresList.appendChild(li);
  });

  // Advantages populate
  const advList = document.getElementById("cipher-advantages");
  advList.innerHTML = "";
  cipher.advantages.forEach(adv => {
    const li = document.createElement("li");
    li.innerText = adv;
    advList.appendChild(li);
  });

  // Disadvantages populate
  const disList = document.getElementById("cipher-disadvantages");
  disList.innerHTML = "";
  cipher.disadvantages.forEach(dis => {
    const li = document.createElement("li");
    li.innerText = dis;
    disList.appendChild(li);
  });

  // Render variables configuration panel
  renderConfigInputs();

  // Reset output text
  document.getElementById("result").innerHTML = `<span class="placeholder-text">Click Encrypt or Decrypt to see results.</span>`;

  // Draw visualizations
  updateVisualizer();
}

// ==========================================
// 8. Core Encryption / Decryption Orchestration
// ==========================================
function performEncryption() {
  const textVal = document.getElementById("text-input").value;
  const resultDiv = document.getElementById("result");
  let output = "";

  if (!textVal) {
    resultDiv.innerHTML = `<span class="placeholder-text">Please type a message first!</span>`;
    return;
  }

  switch (activeCipher) {
    case "caesar":
      output = caesarEncrypt(textVal, cipherConfigs.caesar.shift);
      break;
    case "playfair":
      output = playfairEncrypt(textVal, cipherConfigs.playfair.key);
      break;
    case "hill":
      output = hillEncrypt(textVal, cipherConfigs.hill.matrix);
      break;
    case "vigenere":
      output = vigenereEncrypt(textVal, cipherConfigs.vigenere.key);
      break;
    case "railfence":
      output = railfenceEncrypt(textVal, cipherConfigs.railfence.rails);
      break;
  }

  // Handle Hill cipher error alerts or show result code text
  if (output.startsWith("ERROR:")) {
    resultDiv.innerHTML = `<span class="matrix-status-invalid" style="font-weight: 600;">${output}</span>`;
  } else {
    resultDiv.innerText = output;
  }
}

function performDecryption() {
  const textVal = document.getElementById("text-input").value;
  const resultDiv = document.getElementById("result");
  let output = "";

  if (!textVal) {
    resultDiv.innerHTML = `<span class="placeholder-text">Please type a message first!</span>`;
    return;
  }

  switch (activeCipher) {
    case "caesar":
      output = caesarDecrypt(textVal, cipherConfigs.caesar.shift);
      break;
    case "playfair":
      output = playfairDecrypt(textVal, cipherConfigs.playfair.key);
      break;
    case "hill":
      output = hillDecrypt(textVal, cipherConfigs.hill.matrix);
      break;
    case "vigenere":
      output = vigenereDecrypt(textVal, cipherConfigs.vigenere.key);
      break;
    case "railfence":
      output = railfenceDecrypt(textVal, cipherConfigs.railfence.rails);
      break;
  }

  if (output.startsWith("ERROR:")) {
    resultDiv.innerHTML = `<span class="matrix-status-invalid" style="font-weight: 600;">${output}</span>`;
  } else {
    resultDiv.innerText = output;
  }
}

// Reset entire playground to defaults
function performReset() {
  document.getElementById("text-input").value = "";
  
  // Reset active configs
  cipherConfigs.caesar.shift = 3;
  cipherConfigs.playfair.key = "PLAYFAIR";
  cipherConfigs.hill.matrix = [[3, 3], [2, 5]];
  cipherConfigs.vigenere.key = "LEMON";
  cipherConfigs.railfence.rails = 3;

  renderConfigInputs();
  document.getElementById("result").innerHTML = `<span class="placeholder-text">Click Encrypt or Decrypt to see results.</span>`;
  updateVisualizer();
}

// Trigger auto encrypt/decrypt calculations if text is typed in real-time
function autoTrigger() {
  const textVal = document.getElementById("text-input").value;
  const resultText = document.getElementById("result").innerText;
  
  // If the result contains a calculated cipher, auto refresh
  if (textVal && !document.querySelector(".placeholder-text")) {
    // We check if encrypt or decrypt was the last selected path by observing input patterns or simple auto-encrypt updates
    performEncryption();
  }
}

// ==========================================
// 9. Initial Load & Event Attachments
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Navigation tabs clicks
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const cipherName = btn.getAttribute("data-cipher");
      switchCipher(cipherName);
    });
  });

  // Action Buttons clicks
  document.getElementById("btn-encrypt").addEventListener("click", performEncryption);
  document.getElementById("btn-decrypt").addEventListener("click", performDecryption);
  document.getElementById("btn-reset").addEventListener("click", performReset);

  // Home & Lab View Transitions
  document.getElementById("btn-enter-lab").addEventListener("click", () => {
    document.getElementById("homepage-view").style.display = "none";
    document.getElementById("lab-view").style.display = "block";
    updateVisualizer();
  });

  document.getElementById("btn-back-home").addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("lab-view").style.display = "none";
    document.getElementById("homepage-view").style.display = "flex";
  });

  // Message input typing listeners
  document.getElementById("text-input").addEventListener("input", () => {
    updateVisualizer();
    autoTrigger();
  });

  // Copy-to-clipboard functionality
  document.getElementById("btn-copy").addEventListener("click", () => {
    const resultElement = document.getElementById("result");
    const placeholder = resultElement.querySelector(".placeholder-text");
    
    if (placeholder) return; // do not copy empty prompt text

    const textToCopy = resultElement.innerText;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
      // Feedback UI animation trigger
      const copyTextEl = document.getElementById("copy-text");
      copyTextEl.innerText = "Copied!";
      
      setTimeout(() => {
        copyTextEl.innerText = "Copy";
      }, 2000);
    }).catch(err => {
      console.error("Failed to copy text: ", err);
    });
  });

  // Initialize with caesar cipher dashboard active
  switchCipher("caesar");
});