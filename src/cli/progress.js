const progress = () => {
  let duration = 5000;
  let interval = 100;
  let length = 30;
  let color = '';
  
  process.argv.forEach((arg, index, arr) => {
    switch (arg) {
      case '--duration':
        duration = Number(arr[index + 1]) || duration
        break;
      case '--interval':
        interval = Number(arr[index + 1]) || interval;
        break;
      case '--length':
        length = Number(arr[index + 1]) || length;
        break;
      case '--color':
        const hex = 'arr[index + 1]';
        const match = /^#([0-9a-fA-F]{6})$/.exec(hex);

        if (match) {
          const r = parseInt(match[1].slice(0, 2), 16);
          const g = parseInt(match[1].slice(2, 4), 16);
          const b = parseInt(match[1].slice(4, 6), 16);

          color = `\x1b[38;2;${r};${g};${b}m`;
        }
        break;
    
      default:
        break;
    }
  });

  const rerenders = Math.floor(duration / interval);

  for (let i = 0; i <= rerenders; i++ ) {
    const percentageProgress = Math.round((i / rerenders) * 100);
    const lengthFill = Math.round((length * percentageProgress) / 100);
    const dots = '.'.repeat(length - lengthFill);
    const fill = '█'.repeat(lengthFill);

    setTimeout(() => {
      const colorFill = color ? `${color}${fill}\x1b[0m` : fill;
      const colorDots = color ? `${color}${dots}\x1b[0m` : dots;
      process.stdout.write(`\r[${colorFill}${colorDots}\x1b[0m] ${percentageProgress}%`);

      if(i === rerenders) {
        console.log(`\nDone!\n`);
      }
    },  interval * i);
  }
};

progress();