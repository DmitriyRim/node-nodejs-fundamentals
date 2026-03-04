import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const restore = async () => {
  const pathToSnapshot = resolve(__dirname, 'snapshot.json');

  try {
    const snapshotJson = await readFile(pathToSnapshot);
    const { rootPath, entries } = JSON.parse(snapshotJson.toString());
    const pathToNewFolder = rootPath + '_restored';

    await mkdir(pathToNewFolder);

    entries.forEach(async element => {
      const { type, path, content } = element;
      const pathToFile = resolve(pathToNewFolder, path);

      if(type === 'directory') {
        return await mkdir(pathToFile);
      }

      await writeFile(pathToFile, Buffer.from(content, 'base64').toString('utf8'), {
        encoding: 'utf8',
        flag: 'wx'
      })
    });
  } catch {
    throw new Error('FS operation failed');
  }
};

await restore();
