const fs = require('node:fs');
const seconds = require('./duration');

fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/result.txt', `2 min = ${seconds('2m')} s\n`);
