import { access } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dynamic = async () => {
  const rootPath = resolve(__dirname, 'plugins');
  const pathToFile = resolve(rootPath, `${process.argv[2]}.js`);

  try {
    await access(pathToFile);
    const module = await import(pathToFileURL(pathToFile));

    console.log(module.run());
  } catch {
    console.log('Plugin not found');
    process.exit(1);
  }
};

await dynamic();