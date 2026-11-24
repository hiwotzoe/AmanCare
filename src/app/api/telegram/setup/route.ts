import { NextRequest, NextResponse } from 'next/server';
import { getWebhookInfo, setTelegramWebhook, deleteWebhook } from '@/lib/telegram/client';

export const runtime = 'nodejs';

/**
 * GET /api/telegram/setup - Inspect current webhook status
 */
export async function GET() {
  try {
    const info = await getWebhookInfo();
    return NextResponse.json({
      status: 'success',
      webhookInfo: info,
      instructions: {
        toRegisterWebhook: 'Send a POST request to this endpoint with { "url": "https://your-domain.com/api/telegram/webhook" }',
        orSetEnv: 'Set NEXT_PUBLIC_APP_URL in your environment and POST empty body.',
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to fetch webhook info. Check TELEGRAM_BOT_TOKEN.' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/telegram/setup - Register or delete webhook
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const action = body.action || 'set';

    if (action === 'delete') {
      const result = await deleteWebhook();
      return NextResponse.json({ status: 'deleted', result });
    }

    const appUrl = body.url || process.env.NEXT_PUBLIC_APP_URL;
    if (!appUrl) {
      return NextResponse.json(
        { error: 'Please provide "url" in JSON body or configure NEXT_PUBLIC_APP_URL in .env.local' },
        { status: 400 }
      );
    }

    const webhookUrl = appUrl.endsWith('/api/telegram/webhook')
      ? appUrl
      : `${appUrl.replace(/\/$/, '')}/api/telegram/webhook`;

    const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
    const result = await setTelegramWebhook(webhookUrl, secret);

    return NextResponse.json({
      status: 'webhook_configured',
      targetUrl: webhookUrl,
      telegramResult: result,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to configure webhook.' },
      { status: 500 }
    );
  }
}
