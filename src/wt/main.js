import { readFile } from 'node:fs/promises';
import os from 'node:os';
import { Worker } from 'node:worker_threads';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const main = async () => {
  const pathToWorker = resolve(__dirname, 'worker.js');
  const pathToJson = resolve(__dirname, 'workspace', 'data.json');
  const data = await readFile(pathToJson);
  const arr = JSON.parse(data.toString());
  const len = Math.floor(arr.length / os.cpus().length);
  const result = [];

  for (let i = 0; i < arr.length; i += len) {
    result.push(arr.slice(i, i + len));
  }

  const workers = result.map((arr) => {
    return new Promise((resolve, reject) => {
      const worker = new Worker(pathToWorker);

      worker.postMessage(arr);
      worker.on('message', (data) => resolve(data));
      worker.once('error', (err) => reject(err));
    })
  })

  console.log(mergeArrays(await Promise.all(workers)));

  function merge(left, right) {
    let merged = [];
    let leftIndex = 0;
    let rightIndex = 0;

    while (leftIndex < left.length && rightIndex < right.length) {
      if (left[leftIndex] < right[rightIndex]) {
        merged.push(left[leftIndex]);
        leftIndex++;
      } else {
        merged.push(right[rightIndex]);
        rightIndex++;
      }
    }

    return merged.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
  }

  function mergeArrays(arrays) {
    if (arrays.length === 0) return [];
    if (arrays.length === 1) return arrays[0];
    const middle = Math.floor(arrays.length / 2);
    const left = arrays.slice(0, middle);
    const right = arrays.slice(middle);
    return merge(mergeArrays(left), mergeArrays(right));
  }
};

await main();