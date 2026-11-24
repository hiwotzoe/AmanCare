import { spawn } from 'child_process';
import path from 'path';

console.log('====================================================');
console.log('🌸  Aman Care (አማን ኬር) — Local Telegram Bot Runner');
console.log('====================================================\n');

// 1. Start Next.js development server
console.log('▶ Starting local Next.js server...');
const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';

const nextServer = spawn(npmCmd, ['run', 'dev'], {
  stdio: 'inherit',
  shell: true,
});

// Wait 4 seconds for Next.js to bind to port 3000 before starting polling
setTimeout(() => {
  console.log('\n▶ Connecting to Telegram Bot...');
  const poller = spawn('node', ['scripts/poll-bot.mjs'], {
    stdio: 'inherit',
    shell: true,
  });

  poller.on('close', (code) => {
    console.log(`Telegram poller stopped with code ${code}`);
    nextServer.kill();
    process.exit(code || 0);
  });
}, 4000);

process.on('SIGINT', () => {
  console.log('\nStopping Aman Care Bot...');
  nextServer.kill();
  process.exit(0);
});
