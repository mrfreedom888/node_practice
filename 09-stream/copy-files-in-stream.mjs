import fs from 'fs';

const fileName = './files/file.txt';
const copyFileName = './files.file-copy.txt';

const readStream = fs.createReadStream(fileName);
const writeStream = fs.createWriteStream(copyFileName);

readStream.pipe(writeStream);

readStream.on('end', () => console.log('read stream ended'));
writeStream.on('finish', () => console.log('file was copied'));
writeStream.on('close', () => console.log('write stream closed'));
