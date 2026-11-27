const path = require('path');

const filePath = '/Users/dima/Desktop/node/index.js';
const textFilePath = '/Users/dima/Desktop/file.txt';
const relativePath = './node/movie.mov';
const directoryPath = './node/subfolder';

console.log(path.isAbsolute(filePath)); // true
console.log(path.isAbsolute(textFilePath)); //true
console.log(path.isAbsolute(relativePath)); // false

console.log(path.basename(filePath)); // index.js
console.log(path.basename(directoryPath)); // subfolder

console.log(path.dirname(filePath)); // /Users/dima/Desktop/node without !!{index.js}

console.log(path.resolve(relativePath)); // /Users/bez_mac/Desktop/node/07-path/node/movie.mov ABSOLUTE PATH

console.log(path.extname(textFilePath)); // .txt

console.log(path.parse(filePath));

const parsedPath = path.parse(filePath); // {
//   root: '/',
//   dir: '/Users/dima/Desktop/node',
//   base: 'index.js',
//   ext: '.js',
//   name: 'index'
// }

console.log(path.join(parsedPath.dir, `renamed-${parsedPath.name}.mjs`)); // /Users/dima/Desktop/node/renamed-index.mjs
