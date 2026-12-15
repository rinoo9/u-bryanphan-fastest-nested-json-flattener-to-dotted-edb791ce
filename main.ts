// Fastest nested JSON flattener to dotted CSV.
// Reads the single /input/<id>.in file (MAKEFUN_INPUT_DIR overrides the
// directory for local grading), flattens nested plain objects into dotted
// column names, keeps arrays as compact JSON text, sorts the columns with
// JavaScript's default string order and writes RFC-4180-style CSV with LF
// line ends to /output/<id>.out.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

let inputName = '';
for (const name of readdirSync(inputDir)) {
  if (name.endsWith('.in')) {
    inputName = name;
    break;
  }
}
const outputName = inputName.slice(0, -3) + '.out';

const rows = JSON.parse(readFileSync(inputDir + '/' + inputName, 'utf8'));

// Null-prototype objects as maps: keys like __proto__ and constructor are
// ordinary column names here, and property lookup stays fast. Each row is
// kept as a flat [column, cell, column, cell, ...] list of only the cells
// it actually has, so wide sparse tables never pay a lookup per empty cell.
const columnSeen = Object.create(null);
const flatRows = new Array(rows.length);

const needsQuote = /[",\n\r]/;

function quoteField(text) {
  if (!needsQuote.test(text)) return text;
  return '"' + text.replaceAll('"', '""') + '"';
}

function flattenInto(obj, prefix, flat) {
  for (const key in obj) {
    const name = prefix === '' ? key : prefix + '.' + key;
    const value = obj[key];
    if (value !== null && typeof value === 'object') {
      if (Array.isArray(value)) {
        columnSeen[name] = 1;
        flat.push(name, quoteField(JSON.stringify(value)));
      } else {
        flattenInto(value, name, flat);
      }
    } else {
      columnSeen[name] = 1;
      if (value === null) {
        flat.push(name, '');
      } else if (typeof value === 'string') {
        flat.push(name, quoteField(value));
      } else {
        // Numbers and booleans: String() matches JSON.stringify's form
        // for every finite number, and never needs quoting.
        flat.push(name, String(value));
      }
    }
  }
}

for (let i = 0; i < rows.length; i++) {
  const flat = [];
  flattenInto(rows[i], '', flat);
  flatRows[i] = flat;
}

const columns = Object.keys(columnSeen).sort();
const columnIndex = Object.create(null);
const header = new Array(columns.length);
for (let j = 0; j < columns.length; j++) {
  columnIndex[columns[j]] = j;
  header[j] = quoteField(columns[j]);
}

const lines = new Array(rows.length + 1);
lines[0] = header.join(',');

const cells = new Array(columns.length);
for (let i = 0; i < flatRows.length; i++) {
  cells.fill('');
  const flat = flatRows[i];
  for (let k = 0; k < flat.length; k += 2) {
    cells[columnIndex[flat[k]]] = flat[k + 1];
  }
  lines[i + 1] = cells.join(',');
}

const output = lines.join('\n') + '\n';
try {
  writeFileSync(outputDir + '/' + outputName, output);
} catch {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputDir + '/' + outputName, output);
}
