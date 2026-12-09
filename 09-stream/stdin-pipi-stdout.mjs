import { Transform } from 'stream';
import fs from 'fs';

const upperCaseStream = new Transform({
  transform: function (chunk, encoding, cb) {
    const upperCased = chunk.toString().toUpperCase();
    cb(null, upperCased);
  },
});

const reverseCaseStream = new Transform({
  transform: function (chunk, encoding, cb) {
    const arrayOfChars = chunk.toString().split('');
    const lastChar = arrayOfChars.pop();
    const reverseCase = arrayOfChars.reverse().concat(lastChar).join('');
    cb(null, reverseCase);
  },
});

process.stdin
  .pipe(upperCaseStream)
  .pipe(reverseCaseStream)
  .pipe(process.stdout);

// Another option
// const reverseStream = new Transform({
//   transform(chunk, encoding, cb) {
//     let reverse = '';
//     for (const char of chunk.toString().trim()) {
//       reverse = char + reverse;
//     }
//     cb(null, reverse + '\n');
//   },
// });

// process.stdin
//   .pipe(upperCaseStream)
//   .pipe(reverseCaseStream)
//   .pipe(process.stdout);

// // Pipe to file
// const filePath = './files/stdin-dump.txt';
// const writeStream = fs.createWriteStream(filePath);
// process.stdin.pipe(writeStream);

// //Pipe to stdout
// process.stdin.pipe(process.stdout);
