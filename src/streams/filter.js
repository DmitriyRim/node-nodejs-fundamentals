import { Transform } from 'node:stream';

const filter = () => {
  let pattern;
  let str = '';

  process.argv.forEach((arg, index, args) => {
    if(arg === '--pattern') {
      pattern = args[index + 1];
    }
  })
  
  const lineCounter =   new Transform({
    transform(chunk, enc, cb) {
      str += chunk.toString();

      const lines = str.split('\n');
      str = lines.pop();

      lines.forEach(line => {
        if(line.includes(pattern)) {
          this.push(line + '\n');
        }
      })
      
      cb();
    },
  });

  process.stdin.pipe(lineCounter).pipe(process.stdout);
};

filter();

// shell - "hello","world","test" | node src/streams/filter.js "--"  --pattern test