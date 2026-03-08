import { spawn } from 'node:child_process';

const execCommand = () => {
  const command = process.argv.length > 2 ? process.argv.slice(2).join(' ') : '' ;
  const [cmd, ...args] = command.split(' ');
  const cp = spawn(cmd, args);

  cp.stdout.pipe(process.stdout);
  cp.stderr.pipe(process.stderr);

  cp.on('exit', (code) => {
    process.exit(code);
  })

  cp.on('error', (err) => {
    console.log(err);
    process.exit(1);
  })
};

execCommand();