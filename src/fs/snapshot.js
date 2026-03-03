import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const snapshot = async () => {
  // Write your code here
  // Recursively scan workspace directory
  // Write snapshot.json with:
  // - rootPath: absolute path to workspace
  // - entries: flat array of relative paths and metadata

  const rootPath = resolve(__dirname, 'workspace');
  const pathToJson = resolve(__dirname, 'snapshot.json');

  try {
    const dataFiles = await readdir(rootPath, {
      recursive: true,
    });

    const data = {
      rootPath,
      'entries': await Promise.all(dataFiles.map(async (item) => {
        const path = resolve(rootPath, item);
        const itemInfo = await stat(path);

        if(itemInfo.isDirectory()) {
          return { 
            path: item, 
            type: "directory" };
        }

        return { 
          path: item, 
          type: "file", 
          size: itemInfo.size, 
          content: await readFile(path, 'base64') 
        }
      }))
    }
    
    await writeFile(pathToJson, JSON.stringify(data, null, 2));
  } catch (error) {
    throw new Error('FS operation failed')    
  }
};

await snapshot();