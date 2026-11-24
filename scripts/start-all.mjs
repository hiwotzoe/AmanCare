import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('====================================================');
console.log('🌸  Aman Care (አማን ኬር) — High-Speed Bot Runner');
console.log('====================================================\n');

const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';

// Use production mode if built (10x faster response time than dev mode)
const isBuilt = fs.existsSync(path.resolve(process.cwd(), '.next', 'BUILD_ID'));
const runCommand = isBuilt ? 'start' : 'dev';

if (isBuilt) {
  console.log('⚡ Running in OPTIMIZED PRODUCTION MODE for fastest response speed.');
} else {
  console.log('▶ Running in development mode (run "npm run build" for max speed).');
}

const nextServer = spawn(npmCmd, ['run', runCommand], {
  stdio: 'inherit',
  shell: true,
});

// Wait 3.5 seconds for server to bind before starting poller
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
}, 3500);

process.on('SIGINT', () => {
  console.log('\nStopping Aman Care Bot...');
  nextServer.kill();
  process.exit(0);
});
