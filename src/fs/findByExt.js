import { readdir, stat } from 'node:fs/promises';
import { dirname, resolve, extname } from 'node:path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const findByExt = async () => {
  const rootPath = resolve(__dirname, 'workspace');
  let ext = 'txt';
  const result = [];

  process.argv.forEach((arg, index, arr) => {
    if (arr[index - 1] === '--ext' && arg) {
      ext = arg;
    } 
  } );

  try {
    const files = await readdir(rootPath, {
      recursive: true
    });

    for (const file of files) {
      const path = resolve(rootPath, file);
      const itemInfo = await stat(path);
      const extnameFile = extname(file).toLowerCase();

      if (itemInfo.isFile() && extnameFile === `.${ext.toLowerCase()}`) {
        result.push(file);
      }
    }

    console.log(result.sort().join('\n'));
  } catch {
    throw new Error('FS operation failed') 
  }
};

await findByExt();