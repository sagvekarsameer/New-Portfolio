import {NextRequest, NextResponse} from 'next/server';

interface ContactPayload {
  inquiryId?: unknown;
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    const inquiryId = typeof body.inquiryId === 'string' ? body.inquiryId.trim() : '';
    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 200) : '';
    const topic =
      typeof body.topic === 'string' ? body.topic.trim().slice(0, 80) : 'General Inquiry';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 4000) : '';

    if (name.length < 2) {
      return NextResponse.json(
        {error: 'Please share your name (at least 2 characters).'},
        {status: 400}
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        {error: 'Please enter a valid email address so I can reply.'},
        {status: 400}
      );
    }

    if (message.length < 5) {
      return NextResponse.json(
        {error: 'Please add a short note about what we are working on.'},
        {status: 400}
      );
    }

    const deliveredChannels: string[] = ['firestore'];
    const resendKey = process.env.RESEND_API_KEY?.trim();
    const ownerEmail =
      process.env.OWNER_NOTIFICATION_EMAIL?.trim() || 'sagvekarsameer21@gmail.com';
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio Alerts <onboarding@resend.dev>';

    if (resendKey) {
      try {
        const emailResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [ownerEmail],
            reply_to: email,
            subject: `New portfolio inquiry: ${topic} — from ${name}`,
            html: `
              <div style="font-family: sans-serif; color: #1C1A17; line-height: 1.6;">
                <h2 style="margin-bottom: 8px;">New message from ${escapeHtml(name)}</h2>
                <p style="margin: 4px 0;"><strong>Topic:</strong> ${escapeHtml(topic)}</p>
                <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
                ${
                  inquiryId
                    ? `<p style="margin: 4px 0;"><strong>Inquiry ID:</strong> ${escapeHtml(inquiryId)}</p>`
                    : ''
                }
                <hr style="border: none; border-top: 1px solid #E4DFD3; margin: 16px 0;" />
                <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
              </div>
            `,
          }),
        });
        if (emailResponse.ok) {
          deliveredChannels.push('email');
        }
      } catch (err) {
        console.error('Resend notification dispatch error:', err);
      }
    }

    const webhookUrl = process.env.NOTIFICATION_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        const isNtfy = webhookUrl.includes('ntfy.sh');
        const webhookResponse = await fetch(webhookUrl, {
          method: 'POST',
          headers: isNtfy
            ? {
                Title: `New portfolio inquiry from ${name}`,
                Tags: 'envelope',
              }
            : {'Content-Type': 'application/json'},
          body: isNtfy
            ? `Topic: ${topic}\nFrom: ${name} (${email})\n\n${message}`
            : JSON.stringify({
                content: `**New portfolio inquiry** from **${name}** (${email})\n**Topic:** ${topic}\n> ${message}`,
                text: `New portfolio inquiry from ${name} (${email}) — ${topic}: ${message}`,
              }),
        });
        if (webhookResponse.ok) {
          deliveredChannels.push('webhook');
        }
      } catch (err) {
        console.error('Webhook notification dispatch error:', err);
      }
    }

    return NextResponse.json({
      ok: true,
      receivedAt: new Date().toISOString(),
      channels: deliveredChannels,
      message: `Thanks, ${name}! Your note on "${topic}" is saved and Sameer has been notified.`,
    });
  } catch {
    return NextResponse.json(
      {error: 'Unable to parse your note. Please email sagvekarsameer2025@gmail.com directly.'},
      {status: 400}
    );
  }
}

export async function GET() {
  return NextResponse.json({
    emailConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
    webhookConfigured: Boolean(process.env.NOTIFICATION_WEBHOOK_URL?.trim()),
  });
}
