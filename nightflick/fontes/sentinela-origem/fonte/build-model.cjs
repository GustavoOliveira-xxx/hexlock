// Build the original CK mascot base. Requires Node.js, no network or packages.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const dir = __dirname;
const geo = fs.readFileSync(path.join(dir, 'geometry.js'), 'utf8');
const design = fs.readFileSync(path.join(dir, 'sentinela-design.js'), 'utf8');
new Function('fs', 'path', 'zlib', 'dir', geo + '\n' + design)(fs, path, zlib, dir);
