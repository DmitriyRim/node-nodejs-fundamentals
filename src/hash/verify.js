import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const verify = async () => {
  const rootPath = resolve(__dirname, 'workspace');
  const rootChecksums = resolve(__dirname, 'checksums.json');

  try {
    const { default: checksData } =  await import(pathToFileURL(rootChecksums), { with: { type: 'json' } });

    Object.keys(checksData).forEach((key) => {
      const pathToFile = resolve(rootPath, key.trim());
      const input = createReadStream(pathToFile);
      const hash = createHash('sha256');

      input.on('readable', () => {
        const data = input.read();
        if (data)
          hash.update(data);
        else {
          const hexHash = hash.digest('hex');
          // console.log(hexHash)
          console.log(`${key}- ${hexHash === checksData[key] ? 'OK' : 'FAIL' }`)
        }
      });
    })
  } catch {
    throw new Error('FS operation failed');
  }
};

await verify();