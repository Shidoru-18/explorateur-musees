// Tests for project #1, task T1 (result counter) — run them with: node --test projet-1-t1.test.js
// This file works in two places: in the week folder (next to projet-1/) and at the root of your project.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Finds the folder of logic.js: projet-1/ in the week folder, or this folder in your project.
function projectFolder(base) {
  const inWeek = path.join(base, 'projet-1');
  return fs.existsSync(path.join(inWeek, 'logic.js')) ? inWeek : base;
}

const logicDir = projectFolder(process.env.EXERCISES_DIR || import.meta.dirname);
const dataDir = projectFolder(import.meta.dirname);
const logic = await import(pathToFileURL(path.join(logicDir, 'logic.js')).href);
const { MUSEUMS } = await import(pathToFileURL(path.join(dataDir, 'data', 'musees-bretagne.js')).href);

// Gives the function, or fails with the line to add in logic.js.
function need(name) {
  assert.equal(typeof logic[name], 'function', `Ajoutez dans logic.js : export function ${name}(...)`);
  return logic[name];
}

test('resultSummary : plusieurs musées, sur le total', () => {
  const resultSummary = need('resultSummary');
  assert.equal(resultSummary(12, MUSEUMS.length), '12 musées sur 34');
});

test('resultSummary : un seul musée, au singulier', () => {
  const resultSummary = need('resultSummary');
  assert.equal(resultSummary(1, 34), '1 musée sur 34');
});

test('resultSummary : aucun musée, le message de US-2', () => {
  const resultSummary = need('resultSummary');
  assert.equal(resultSummary(0, 34), 'Aucun musée ne correspond.');
});
