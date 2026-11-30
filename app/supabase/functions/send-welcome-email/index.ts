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
                            <svg width="24" height="24" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:block;">
                              <rect width="64" height="64" rx="14" fill="#154734"/>
                              <path d="M22 14C22 24 42 26 42 36C42 46 22 48 22 50" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
                              <path d="M42 14C42 24 22 26 22 36C22 46 42 48 42 50" stroke="#9AD5B8" stroke-width="3.2" stroke-linecap="round"/>
                              <line x1="25" y1="20" x2="39" y2="20" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
                              <line x1="25" y1="32" x2="39" y2="32" stroke="#9AD5B8" stroke-opacity="0.85" stroke-width="2" stroke-linecap="round"/>
                              <line x1="25" y1="44" x2="39" y2="44" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
                            </svg>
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
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td width="92" valign="top" style="padding-right:20px;">
                      <svg width="84" height="84" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:block;">
                        <circle cx="48" cy="50" r="42" fill="#EEF5F1"/>
                        <path d="M78 15 L80.1 19.6 L85.1 20.2 L81.4 23.6 L82.4 28.5 L78 26 L73.6 28.5 L74.6 23.6 L70.9 20.2 L75.9 19.6 Z" fill="#B45309"/>
                        <ellipse cx="48" cy="83" rx="22" ry="3.5" fill="#154734" fill-opacity="0.12"/>
                        <path d="M22 65 C15 62 12 55 15 48 C11 43 13 35 19 32 C18 25 24 19 31 20 C35 14 44 13 50 17 C57 14 66 17 69 24 C76 26 80 34 77 42 C80 49 77 59 71 64 C66 68 58 70 48 70 C36 70 27 68 22 65 Z" fill="#6B4C35"/>
                        <path d="M23 56 C19 52 19 46 23 42 C21 36 25 29 31 28 C33 22 41 19 48 22 C54 19 62 22 64 28 C70 30 72 37 69 43 L27 59 Z" fill="#856146"/>
                        <circle cx="34" cy="34" r="5.5" fill="#6B4C35"/>
                        <circle cx="34" cy="34" r="3" fill="#F2D0B6"/>
                        <circle cx="62" cy="34" r="5.5" fill="#6B4C35"/>
                        <circle cx="62" cy="34" r="3" fill="#F2D0B6"/>
                        <ellipse cx="48" cy="64" rx="18" ry="14" fill="#FDF6E7"/>
                        <path d="M31 49 C31 38 39 31 48 31 C57 31 65 38 65 49 C65 58 58 63 48 63 C38 63 31 58 31 49 Z" fill="#FDF6E7"/>
                        <ellipse cx="37.5" cy="51" rx="3.4" ry="2" fill="#EFA892" opacity="0.65"/>
                        <ellipse cx="58.5" cy="51" rx="3.4" ry="2" fill="#EFA892" opacity="0.65"/>
                        <circle cx="42" cy="45" r="3.1" fill="#181917"/>
                        <circle cx="42.9" cy="43.8" r="1.1" fill="#FFFFFF"/>
                        <circle cx="54" cy="45" r="3.1" fill="#181917"/>
                        <circle cx="54.9" cy="43.8" r="1.1" fill="#FFFFFF"/>
                        <ellipse cx="48" cy="50.5" rx="3.3" ry="2.3" fill="#292524"/>
                        <circle cx="47.1" cy="49.9" r="0.7" fill="#FFFFFF" opacity="0.75"/>
                        <path d="M43.5 55 Q48 59 52.5 55" stroke="#292524" stroke-width="1.6" stroke-linecap="round"/>
                        <path d="M34 60 Q48 65 62 60 L60 64 Q48 69 36 64 Z" fill="#154734"/>
                        <path d="M53 63 L57 71 L51 71.5 L49 64 Z" fill="#154734"/>
                        <path d="M32 62 L23 51" stroke="#FDF6E7" stroke-width="4.5" stroke-linecap="round"/>
                        <circle cx="22.5" cy="50.5" r="2.8" fill="#A68265"/>
                        <path d="M64 62 L73 51" stroke="#FDF6E7" stroke-width="4.5" stroke-linecap="round"/>
                        <circle cx="73.5" cy="50.5" r="2.8" fill="#A68265"/>
                        <ellipse cx="38" cy="79" rx="5.5" ry="3.2" fill="#856146"/>
                        <ellipse cx="58" cy="79" rx="5.5" ry="3.2" fill="#856146"/>
                      </svg>
                    </td>
                    <td valign="top">
                      <h1 style="margin:0 0 10px 0;font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:400;line-height:1.22;letter-spacing:-0.02em;color:#181917;">
                        Dziękujemy za rejestrację w Maturozie
                      </h1>
                      <p style="margin:0 0 10px 0;font-size:14px;line-height:1.6;color:#5C5E58;">
                        Twoje konto jest już aktywne. Od teraz opanowane wymagania podstawy 2027, powtórki fiszek FSRS i rozwiązane zadania CKE synchronizują się automatycznie w chmurze.
                      </p>
                      <p style="margin:0;font-size:13px;line-height:1.5;color:#6E7068;">
                        Na start czeka na Ciebie Dział I (Chemizm życia) oraz 8 schematów z zakrywaniem etykiet.
                      </p>
                    </td>
                  </tr>
                </table>

                <div style="margin-top:20px;padding-top:16px;border-top:1px solid #E4E2DA;">
                  <svg width="96" height="20" viewBox="0 0 96 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:block;margin-bottom:4px;">
                    <path d="M2 14 C12 4, 20 18, 30 9 C38 2, 46 15, 58 10 C68 6, 78 13, 92 8" stroke="#154734" stroke-width="1.6" stroke-linecap="round"/>
                  </svg>
                  <p style="margin:0;font-size:12px;color:#5C5E58;">
                    Do zobaczenia w notatkach — Zespół Maturozy i Spajk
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
