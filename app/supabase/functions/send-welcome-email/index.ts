import { createClient } from 'jsr:@supabase/supabase-js@2';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  });
}

function escapeHtml(raw: string): string {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildWelcomeHtml(displayName?: string): string {
  const safeName = displayName ? escapeHtml(displayName.trim()) : '';
  const personalization = safeName ? `Cześć, ${safeName}` : 'Cześć, witaj w Maturozie';
  const siteUrl = Deno.env.get('PUBLIC_SITE_URL') || 'http://localhost:5173';

  // shortcut: inline SVG stripped by Gmail/Outlook; add hosted PNG of Spajk once public HTTPS domain is live
  return `<!doctype html>
<html lang="pl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dziękujemy za rejestrację w Maturozie</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F4F3EF;color:#181917;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F3EF;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#FFFFFF;border:1px solid #E4E2DA;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="height:4px;background-color:#154734;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:16px 28px;background-color:#FBFBF9;border-bottom:1px solid #E4E2DA;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td valign="middle">
                      <table role="presentation" cellspacing="0" cellpadding="0">
                        <tr>
                          <td valign="middle" style="padding-right:10px;">
                            <table role="presentation" width="24" height="24" cellspacing="0" cellpadding="0">
                              <tr>
                                <td align="center" valign="middle" width="24" height="24" style="width:24px;height:24px;background-color:#154734;border-radius:6px;font-family:Georgia,'Times New Roman',serif;font-size:14px;font-weight:700;line-height:24px;color:#FFFFFF;">
                                  M
                                </td>
                              </tr>
                            </table>
                          </td>
                          <td valign="middle">
                            <span style="font-size:16px;font-weight:600;color:#181917;letter-spacing:-0.01em;">Maturoza</span>
                          </td>
                        </tr>
                      </table>
                    </td>
                    <td align="right" valign="middle" style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:12px;color:#5C5E58;">
                      Biologia · Matura 2027
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 28px 24px 28px;">
                <p style="margin:0 0 20px 0;font-size:13px;font-weight:500;color:#154734;">
                  ${personalization}
                </p>
                <h1 style="margin:0 0 10px 0;font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:400;line-height:1.22;letter-spacing:-0.02em;color:#181917;">
                  Dziękujemy za rejestrację w Maturozie
                </h1>
                <p style="margin:0 0 10px 0;font-size:14px;line-height:1.6;color:#5C5E58;">
                  Twoje konto jest już aktywne. Od teraz opanowane wymagania podstawy 2027, powtórki fiszek FSRS i rozwiązane zadania CKE synchronizują się automatycznie w chmurze.
                </p>
                <p style="margin:0;font-size:13px;line-height:1.5;color:#6E7068;">
                  Na start czeka na Ciebie Dział I (Chemizm życia) oraz 8 schematów z zakrywaniem etykiet.
                </p>

                <div style="margin-top:20px;padding-top:16px;border-top:1px solid #E4E2DA;">
                  <p style="margin:0 0 2px 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:15px;color:#154734;">
                    Zespół Maturozy i Spajk
                  </p>
                  <p style="margin:0;font-size:12px;color:#5C5E58;">
                    Do zobaczenia w notatkach
                  </p>
                </div>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:24px;">
                  <tr>
                    <td align="center">
                      <table role="presentation" cellspacing="0" cellpadding="0">
                        <tr>
                          <td style="background-color:#154734;border-radius:8px;">
                            <a href="${siteUrl}" style="display:inline-block;padding:13px 26px;font-size:14px;font-weight:500;color:#FFFFFF;text-decoration:none;">
                              Przejdź do nauki &#8594;
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;background-color:#FBFBF9;border-top:1px solid #E4E2DA;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td valign="middle" style="font-size:12px;font-weight:600;color:#181917;">
                      Maturoza · Biologia 2027
                    </td>
                    <td align="right" valign="middle" style="font-size:12px;color:#6E7068;">
                      Wiadomość powitalna po utworzeniu konta
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { status: 200, headers: CORS_HEADERS });
  }
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  const authHeader = req.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return jsonResponse({ error: 'Missing Authorization header' }, 401);
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    return jsonResponse({ error: 'Empty bearer token' }, 401);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse({ error: 'Server misconfigured' }, 500);
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey);
  const {
    data: { user },
    error: authErr,
  } = await adminClient.auth.getUser(token);

  if (authErr || !user?.email) {
    return jsonResponse({ error: 'Invalid or expired user token' }, 401);
  }

  const resendKey = Deno.env.get('RESEND_API_KEY');
  if (!resendKey) {
    return jsonResponse({ sent: false, reason: 'not_configured' }, 200);
  }

  // Atomowe zabezpieczenie przed duplikatem (wysyłka dokładnie raz na konto)
  const { error: claimErr } = await adminClient
    .from('user_welcome_emails')
    .insert({ user_id: user.id });

  if (claimErr) {
    if (claimErr.code === '23505') {
      return jsonResponse({ sent: false, reason: 'already_sent' }, 200);
    }
    return jsonResponse({ sent: false, reason: 'db_error' }, 500);
  }

  const rawName =
    typeof user.user_metadata?.full_name === 'string'
      ? user.user_metadata.full_name
      : typeof user.user_metadata?.name === 'string'
        ? user.user_metadata.name
        : undefined;

  const fromEmail = Deno.env.get('WELCOME_FROM_EMAIL') || 'Maturoza <onboarding@resend.dev>';
  const plainText = [
    rawName ? `Cześć ${rawName.trim()},` : 'Cześć,',
    '',
    'Dziękujemy za rejestrację w aplikacji Maturoza (Biologia Matura 2027).',
    'Twoje konto jest aktywne — postępy nauki, fiszki FSRS i zadania CKE zapisują się teraz bezpiecznie w chmurze.',
  ].join('\n');

  const emailRes = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [user.email],
      subject: 'Dziękujemy za rejestrację w Maturozie',
      html: buildWelcomeHtml(rawName),
      text: plainText,
    }),
  });

  if (!emailRes.ok) {
    console.error('Resend API error status:', emailRes.status);
    await adminClient.from('user_welcome_emails').delete().eq('user_id', user.id);
    return jsonResponse({ sent: false, reason: 'email_provider_error' }, 502);
  }

  return jsonResponse({ sent: true }, 200);
});
