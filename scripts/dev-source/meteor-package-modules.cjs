'use strict';

const path = require('node:path');

// Package exports cover meteor/<name>, but lazy files inside a package must
// execute through Meteor's own module registry, not Node's filesystem loader.
function resolvePackageModule(id, packages, meteorRequire, state, cache) {
  const match = /^meteor\/([^/]+)\/(.+)$/.exec(id);
  if (!match || !Object.hasOwn(packages, match[1])) return null;
  if (match[2].includes('\\') || match[2].includes('\0') ||
      match[2].split('/').some(part => !part || part === '.' || part === '..')) {
    throw new Error('Invalid Meteor package module path');
  }
  const filename = path.join(state, 'meteor-modules', match[1], match[2] + '.js');
  if (!Object.hasOwn(cache, filename)) {
    // Do not substitute the package's root exports or swallow initialization
    // errors: collection2/main must actually install its validation hooks.
    const exports = meteorRequire(id);
    cache[filename] = { id: filename, filename, loaded: true, exports };
  }
  return filename;
}

module.exports = { resolvePackageModule };
