// Run with node verifyscript.test.mjs from this directory on Node 26.
import { findCounterexample } from '@verifyscript/core';
import { deepStrictEqual } from 'node:assert/strict';

const test = process.env.VITEST ? (await import('vitest')).test : (_, run) => run();

function check(name, generate, property) {
  test(name, () => {
    const failure = findCounterexample(generate, property, { numRuns: 5000 });
    deepStrictEqual(failure, undefined);
  });
}

import { readFileSync } from 'node:fs';
import ts from 'typescript';

// Load a closed, file-private declaration unchanged without exposing it in the package API.
async function loadHelper(path, name) {
  const source = ts.createSourceFile(path, readFileSync(new URL(path, import.meta.url), 'utf8'), ts.ScriptTarget.Latest);
  const declaration = source.statements.find(s =>
    ts.isFunctionDeclaration(s) ? s.name?.text === name :
    ts.isVariableStatement(s) && s.declarationList.declarations[0].name.getText(source) === name);
  if (!declaration) throw new Error('Missing helper ' + name);
  const code = ts.transpileModule(declaration.getText(source) + '\nexport default ' + name,
    { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext } }).outputText;
  return (await import('data:text/javascript,' + encodeURIComponent(code))).default;
}

const makeDomainFinite = await loadHelper('./src/util/ChartUtils.ts', 'makeDomainFinite');
const value = i => [i(-100, 100), Infinity, -Infinity, -0, NaN][i(0, 4)];
check('stack domain sentinels', i => [value(i), value(i)], domain => {
  const result = makeDomainFinite(domain);
  return Object.is(result[0], domain[0] === Infinity ? 0 : domain[0]) &&
    Object.is(result[1], domain[1] === -Infinity ? 0 : domain[1]);
});
