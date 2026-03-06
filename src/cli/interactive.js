import os from 'node:os';
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const interactive = () => {
  const rl = readline.createInterface({ input, output, prompt: '> ' });

  rl.prompt();

  rl.on('line', (input) => {
    const [command] = input.trim().toLowerCase().split(' ');

    switch (command) {
      case 'uptime':
        console.log(`Uptime: ${os.uptime()}s`);
        break;
      case 'cwd':
        console.log(process.cwd());
        break;
      case 'date':
        console.log(new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 19));
        break;
      case 'exit':
        rl.close();
        return;
      default: 
        console.log('Unknown command');
        break;
    }
    rl.prompt();
  });

  rl.on('close', () => {
    console.log('\nGoodbye!');
  })
};

interactive();