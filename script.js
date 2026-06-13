let matrix = [];

function createMatrix(key) {
  key = key.toUpperCase().replace(/J/g, "I");
  let alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
  let used = "";

  let fullKey = key + alphabet;

  for (let char of fullKey) {
    if (!used.includes(char) && char >= 'A' && char <= 'Z') {
      used += char;
    }
  }

  matrix = [];
  for (let i = 0; i < 5; i++) {
    matrix.push(used.slice(i * 5, i * 5 + 5).split(""));
  }
}

function findPos(c) {
  for (let r = 0; r < 5; r++) {
    for (let col = 0; col < 5; col++) {
      if (matrix[r][col] === c) return [r, col];
    }
  }
}

function processText(text) {
  text = text.toUpperCase().replace(/J/g, "I").replace(/[^A-Z]/g, "");
  let result = "";

  for (let i = 0; i < text.length; i++) {
    result += text[i];
    if (i + 1 < text.length && text[i] === text[i + 1]) {
      result += "X";
    }
  }

  if (result.length % 2 !== 0) result += "X";
  return result;
}

function encrypt() {
  let key = document.getElementById("key").value;
  let text = document.getElementById("text").value;

  createMatrix(key);
  text = processText(text);

  let res = "";

  for (let i = 0; i < text.length; i += 2) {
    let [r1, c1] = findPos(text[i]);
    let [r2, c2] = findPos(text[i + 1]);

    if (r1 === r2) {
      res += matrix[r1][(c1 + 1) % 5];
      res += matrix[r2][(c2 + 1) % 5];
    }
    else if (c1 === c2) {
      res += matrix[(r1 + 1) % 5][c1];
      res += matrix[(r2 + 1) % 5][c2];
    }
    else {
      res += matrix[r1][c2];
      res += matrix[r2][c1];
    }
  }

  document.getElementById("result").innerText = res;
}

function decrypt() {
  let key = document.getElementById("key").value;
  let text = document.getElementById("text").value.toUpperCase();

  createMatrix(key);

  let res = "";

  for (let i = 0; i < text.length; i += 2) {
    let [r1, c1] = findPos(text[i]);
    let [r2, c2] = findPos(text[i + 1]);

    if (r1 === r2) {
      res += matrix[r1][(c1 + 4) % 5];
      res += matrix[r2][(c2 + 4) % 5];
    }
    else if (c1 === c2) {
      res += matrix[(r1 + 4) % 5][c1];
      res += matrix[(r2 + 4) % 5][c2];
    }
    else {
      res += matrix[r1][c2];
      res += matrix[r2][c1];
    }
  }

  document.getElementById("result").innerText = res;
}