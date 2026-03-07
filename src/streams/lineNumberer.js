import { Transform } from 'node:stream';

const lineNumberer = async () => {
  let count = 1;

  const lineCounter =   new Transform({
    transform(chunk, enc, cb) {
      this.push(
        chunk
          .toString()
          .split('\n')
          .map(line => line ? `${count++} | ${line}` : line)
          .join('\n')
      );
      cb();
    }
  });

    process.stdin.pipe(lineCounter).pipe(process.stdout);
};

lineNumberer();
// shell - "hello","world" | node src/streams/lineNumberer.js