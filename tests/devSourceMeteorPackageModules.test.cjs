'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { resolvePackageModule } = require('../scripts/dev-source/meteor-package-modules.cjs');

const packages = { 'aldeed:collection2': { Collection2: {} } };
const state = path.resolve('.tools/tmp/source-package-module-test');
const cache = Object.create(null);
const main = { validatorsInstalled: true };
let loads = 0;
const meteorRequire = id => {
  assert.equal(id, 'meteor/aldeed:collection2/main');
  loads += 1;
  return main;
};

const id = resolvePackageModule('meteor/aldeed:collection2/main', packages, meteorRequire, state, cache);
assert.equal(cache[id].exports, main);
assert.notEqual(cache[id].exports, packages['aldeed:collection2']);
assert.equal(cache[id].loaded, true);
assert.equal(loads, 1);
assert.equal(resolvePackageModule('meteor/aldeed:collection2/main', packages, meteorRequire, state, cache), id);
assert.equal(loads, 1);
console.log('  ok - package submodules execute through Meteor and retain their actual exports and cache');

for (const request of ['meteor/aldeed:collection2', 'node:fs', './main', 'meteor/unknown/main', 'meteor/toString/main']) {
  assert.equal(resolvePackageModule(request, packages, meteorRequire, state, cache), null);
}
assert.equal(loads, 1);
console.log('  ok - root packages, unknown packages and ordinary Node imports retain their existing resolver');

for (const suffix of ['../main', './main', 'dir/../../main', 'dir\\main', 'dir//main', 'dir/\0main']) {
  assert.throws(() => resolvePackageModule('meteor/aldeed:collection2/' + suffix, packages, meteorRequire, state, cache), /Invalid Meteor/);
}
assert.equal(loads, 1);
console.log('  ok - invalid package paths never reach the registry or cache');

for (const message of ['missing submodule', 'validation initialization failed']) {
  const error = new Error(message);
  assert.throws(() => resolvePackageModule('meteor/aldeed:collection2/failure', packages,
    () => { throw error; }, state, cache), actual => actual === error);
}
assert.equal(Object.keys(cache).length, 1);
console.log('  ok - missing modules and initialization errors propagate without caching false success');
