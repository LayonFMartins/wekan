'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ResolverFactory, CachedInputFileSystem } = require('enhanced-resolve');
const { browserAliases, sourceStyles } = require('../scripts/dev-source/browser-assets.cjs');
const root = path.resolve(__dirname, '..');
const resolve = ResolverFactory.createResolver({
  fileSystem: new CachedInputFileSystem(fs, 0), useSyncFileSystemCalls: true,
  extensions: ['.js', '.json'], conditionNames: ['browser', 'require', 'default'],
  mainFields: ['browser', 'module', 'main'], aliasFields: ['browser'], alias: browserAliases(root)
});
for (const id of ['util', 'process', 'events', 'path', 'stream', 'assert']) {
  const file = resolve.resolveSync({}, root, id);
  assert.equal(fs.statSync(file).isFile(), true);
  assert.equal(resolve.resolveSync({}, root, 'node:' + id), file);
  assert.match(file, /meteor-node-stubs/);
}
for (const id of ['fs', 'node:fs', 'child_process', 'node:net']) assert.equal(resolve.resolveSync({}, root, id), false);
assert.throws(() => resolve.resolveSync({}, root, 'nonexistent-source-module'));
console.log('  ok - browser-safe builtins resolve installed polyfills without enabling server builtins');

const file = path.join(root, 'client/components/boards/boardsList.css');
const css = fs.readFileSync(file, 'utf8');
assert.match(sourceStyles(css, file, root), /url\("\/css\/reset\.css"\) print, screen/);
assert.match(sourceStyles(css, file, root, '/wekan'), /url\("\/wekan\/css\/reset\.css"\)/);
const untouched = 'url(data:image/png;base64,abc) url(https://example.com/a) url(/existing.css) url(../secret.css) url(#icon)';
assert.equal(sourceStyles(untouched, file, root), untouched);
assert.equal(sourceStyles('url("../../../public/css/reset.css?v=1")', file, root), 'url("/css/reset.css?v=1")');
assert.equal(sourceStyles('url("../../../public/css/reset.css?v=1#top")', file, root), 'url("/css/reset.css?v=1#top")');
console.log('  ok - source styles target public asset URLs, preserving media, prefixes and external URLs');
