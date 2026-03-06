import { createWriteStream } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const merge = async () => {
  const rootPath = resolve(__dirname, 'workspace', 'parts');
  const pathToMerge = resolve(__dirname, 'workspace', 'merged.txt');
  let filesToMerge;

  process.argv.forEach((arg, index, arr) => {
    if(arg === '--files') {
      filesToMerge = arr[index + 1] ? arr[index + 1]?.split(',') : [];
    }
  })

  try {
    const writeStream = createWriteStream(pathToMerge);

    if(!filesToMerge) {
      const files = await readdir(rootPath, { recursive: true });

      filesToMerge = files.filter(item => extname(resolve(rootPath, item)) === '.txt').sort();
    }

    if(filesToMerge.length === 0) {
      throw new Error();
    }

    for(let file of filesToMerge) {
      const pathToFile = resolve(rootPath, file);
      const text = await readFile(pathToFile)

      writeStream.write(text + '\n');
    }

    writeStream.end();
  } catch (err) {
    throw new Error('FS operation failed');    
  }
};

await merge();