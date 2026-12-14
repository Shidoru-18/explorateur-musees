// Tests for project #1, task T3 (filter by department) — run them with: node --test projet-1-t3.test.js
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

test('filterByDepartment : Finistère donne ses 13 musées, tous du Finistère', () => {
  const filterByDepartment = need('filterByDepartment');
  const found = filterByDepartment(MUSEUMS, 'Finistère');
  assert.equal(found.length, 13);
  assert.ok(found.every((museum) => museum.Departement === 'Finistère'));
});

test('filterByDepartment : un choix vide renvoie une copie de tous les musées', () => {
  const filterByDepartment = need('filterByDepartment');
  const all = filterByDepartment(MUSEUMS, '');
  assert.equal(all.length, 34);
  assert.notEqual(all, MUSEUMS, 'un nouveau tableau, pas le tableau reçu');
});

test('filterByDepartment : le tableau reçu n\'est pas modifié', () => {
  const filterByDepartment = need('filterByDepartment');
  const copy = [...MUSEUMS];
  filterByDepartment(MUSEUMS, 'Morbihan');
  assert.deepEqual(MUSEUMS, copy);
});
