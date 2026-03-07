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

/*
Вам следует реализовать функцию в отдельном файле:

verify.js — реализовать функцию, которая считывает checksums.json файл, содержащий объект, где ключи — это имена файлов, а значения — ожидаемые шестнадцатеричные хэши SHA256:
{ 
 "file1.txt ": "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824", 
 "file2.txt ": "486ea46224d1bb4fb680f34f7c9ad96a8f24ec88be73ea8e5a6c65260e9cb8a7" 
}
Для каждого указанного файла рассчитайте его фактический хэш SHA256 с помощью Streams API и выведите результат на экран:
file1.txt — OK
file2.txt — FAIL
Если checksums.json не существует, должно быть сгенерировано исключение Error с сообщением FS operation failed .
*/