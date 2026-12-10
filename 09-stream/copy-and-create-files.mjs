import fs from 'fs';
import path from 'path';

console.log(process.argv);
// How to run program: node copy-and-create-file.mjs <sourceDir> <destinationDir>
if (!process.argv[2] || !process.argv[3]) {
  console.log(
    'You should write - node copy-and-create-file.mjs <sourceDir> <destinationDir>',
  );
  process.exit(1);
}

const sourceDir = process.argv[2];
const destinationDir = process.argv[3];

if (!fs.existsSync(sourceDir)) {
  console.warn(`Source dir ${sourceDir} does not exist`);
  console.log('Exiting');
  process.exit(1);
}

if (!fs.existsSync(destinationDir)) {
  fs.mkdirSync(destinationDir);
  console.log(`Destination dir ${destinationDir} was created`);
}

fs.readdir(sourceDir, (err, filesNames) => {
  if (err) {
    console.log(err);
    process.exit(1);
  }
  filesNames.forEach((fileName, index) => {
    const sourceFilePath = path.join(sourceDir, fileName);
    const destinationFilePath = path.join(
      destinationDir,
      `${index + 1} ${fileName}`,
    );
    const readStream = fs.createReadStream(sourceFilePath);
    const writeStream = fs.createWriteStream(destinationFilePath);

    readStream.pipe(writeStream);

    writeStream.on('finish', () => {
      console.log(`File ${fileName} was copied`);
    });
  });
  console.log('end');
});
