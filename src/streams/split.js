import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'url';
import { createReadStream, createWriteStream } from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const split = async () => {
  const rootPath = resolve(__dirname, 'workspace');
  const pathToFile = resolve(rootPath, 'source.txt');
  let count = 1;
  let lines = 10;
  let buffer = [];
  let str = '';

  process.argv.forEach((arg, index, args) => {
    if(arg === '--lines') {
      lines = Number(args[index + 1]);
    }
  })

  try {
    const read = createReadStream(pathToFile, { encoding: 'utf8' });

    read.on('data', chunk => {
      const parts = (str + chunk).split('\n');

      str = parts.pop();

      parts.forEach(line => {
        buffer.push(line);

        if(buffer.length === lines) {
          const writeStream = createWriteStream(resolve(rootPath, `chunk_${count++}.txt`));
          writeStream.write(buffer.join('\n'));
          writeStream.end();

          buffer = [];
        }
      })
    })

    read.on('end', () => {
      if(buffer.length || str) {
        buffer.push(str);

        const file = createWriteStream(resolve(rootPath, `chunk_${count}.txt`));
        file.write(buffer.join('\n'));
        file.end();
      }
    })
  } catch (error) {
    throw new Error('FS operation failed');
  }
};

await split();