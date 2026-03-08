import { parentPort, workerData } from 'worker_threads';

// Receive array from main thread
// Sort in ascending order
// Send back to main thread

parentPort.on('message', (data) => {
  console.log(data)
  parentPort.postMessage(data.slice().sort((a, b) => a - b));
});
