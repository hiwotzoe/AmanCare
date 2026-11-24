import fs from 'fs';
import path from 'path';

// Parse .env.local if present
const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const [key, ...rest] = trimmed.split('=');
      if (key && rest.length > 0) {
        process.env[key.trim()] = rest.join('=').trim();
      }
    }
  });
}

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token || token.includes('your_telegram')) {
  console.error('\n❌ ERROR: TELEGRAM_BOT_TOKEN is not set in .env.local!\n');
  console.log('Please add your token to .env.local:\nTELEGRAM_BOT_TOKEN=123456789:ABCdef...\n');
  process.exit(1);
}

const LOCAL_WEBHOOK_URL = process.env.LOCAL_WEBHOOK_URL || 'http://127.0.0.1:3000/api/telegram/webhook';
const API_BASE = `https://api.telegram.org/bot${token}`;

console.log('🤖 Aman Care Telegram Local Polling Runner');
console.log('-------------------------------------------');
console.log(`Forwarding updates to: ${LOCAL_WEBHOOK_URL}`);
console.log('Make sure "npm run dev" is running in another terminal.\n');

async function run() {
  // Clear any existing webhook so long-polling works
  try {
    const delRes = await fetch(`${API_BASE}/deleteWebhook`);
    const delData = await delRes.json();
    if (delData.ok) {
      console.log('✅ Webhook cleared for local polling mode.');
    }
  } catch (err) {
    console.warn('Could not reset webhook:', err.message);
  }

  let offset = 0;
  console.log('🟢 ========================================================');
  console.log('🟢 Aman Care Bot is LIVE and actively listening!');
  console.log('🟢 Keep this terminal OPEN while chatting on Telegram.');
  console.log('🟢 (Only press Ctrl+C when you want to turn off the bot.)');
  console.log('🟢 ========================================================\n');

  while (true) {
    try {
      const res = await fetch(`${API_BASE}/getUpdates?offset=${offset}&timeout=20`);
      const data = await res.json();

      if (data.ok && Array.isArray(data.result)) {
        for (const update of data.result) {
          offset = update.update_id + 1;
          const user = update.message?.from?.first_name || update.callback_query?.from?.first_name || 'User';
          const text = update.message?.text || update.callback_query?.data || '[Button Tap]';
          console.log(`📩 [${new Date().toLocaleTimeString()}] From ${user}: ${text}`);

          // Forward to local Next.js route handler
          try {
            const hookRes = await fetch(LOCAL_WEBHOOK_URL, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(update),
            });
            if (hookRes.ok) {
              console.log(`  └─► ✅ Replied to ${user}! (Listening for next message...)`);
            }
          } catch (postErr) {
            console.error(`⚠️ Could not reach ${LOCAL_WEBHOOK_URL}. Is "npm run dev" running?`);
          }
        }
      }
    } catch (pollErr) {
      console.error('Polling error, retrying in 3s:', pollErr.message);
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
}

run();
