'use strict';

const path = require('node:path');

function browserAliases(root) {
  const aliases = require(path.join(root, 'node_modules/@meteorjs/rspack/lib/meteorRspackHelpers')).makeWebNodeBuiltinsAlias();
  const stubs = path.dirname(require.resolve('meteor-node-stubs/package.json', { paths: [root] }));
  const map = require(path.join(stubs, 'map.json'));
  // Use the already installed Meteor browser implementations, never Node core.
  for (const id of ['util', 'process', 'events', 'path', 'stream', 'assert']) {
    const file = require.resolve(map[id], { paths: [stubs] });
    aliases[id + '$'] = file;
    aliases['node:' + id + '$'] = file;
  }
  return aliases;
}

function sourceStyles(source, filename, root, prefix = '') {
  const publicRoot = path.join(root, 'public');
  return source.replace(/url\(\s*(['"]?)([^'"\s)]+)\1\s*\)/g, (original, quote, url) => {
    if (/^(?:[a-z]+:|\/|#)/i.test(url)) return original;
    const [, pathname, suffix] = /^([^?#]*)(.*)$/.exec(url);
    const relative = path.relative(publicRoot, path.resolve(path.dirname(filename), pathname));
    if (relative.startsWith('..') || path.isAbsolute(relative)) return original;
    return `url(${quote}${prefix}/${relative.split(path.sep).join('/')}${suffix}${quote})`;
  });
}

module.exports = { browserAliases, sourceStyles };
