const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const assets = ['index.html', 'bootstrap', 'images', 'js', 'lib'];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output);

for (const asset of assets) {
    fs.cpSync(path.join(root, asset), path.join(output, asset), { recursive: true });
}

console.log(`Static site built in ${path.relative(root, output)}/`);
