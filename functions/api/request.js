// Cloudflare Pages Function: POST /api/request
// Receives quote / synthesis / consulting / contact forms and emails them to the company.
// Needs two environment variables set in Cloudflare (Settings > Variables):
//   RESEND_API_KEY  - API key from resend.com (free tier is enough)
//   TO_EMAIL        - where requests are delivered, e.g. info@reaxyn.com.tr
// Until they are set this returns 503 and the site shows the email address instead.
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export async function onRequestPost({ request, env }) {
  if (!env.RESEND_API_KEY || !env.TO_EMAIL) return new Response('not configured', { status: 503 });
  let body;
  try { body = await request.json(); } catch { return new Response('bad json', { status: 400 }); }
  if (body.website) return new Response('ok'); // honeypot
  if (!body.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email)) return new Response('bad email', { status: 400 });

  const { kind = 'contact', items, ...fields } = body;
  const rows = Object.entries(fields).filter(([k]) => k !== 'website')
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join('');
  const itemRows = Array.isArray(items) ? items.slice(0, 100)
    .map((i) => `<tr><td>${esc(i.code)}</td><td>${esc(i.name)}</td><td>${esc(i.size)}</td><td>${esc(i.qty)}</td></tr>`).join('') : '';
  const html = `<h2>REAXYN - ${esc(kind)}</h2><table>${rows}</table>` +
    (itemRows ? `<h3>Ürünler</h3><table border="1" cellpadding="4"><tr><th>Kod</th><th>Ürün</th><th>Ambalaj</th><th>Adet</th></tr>${itemRows}</table>` : '');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.FROM_EMAIL || 'REAXYN Web <web@reaxyn.com.tr>',
      to: [env.TO_EMAIL],
      reply_to: body.email,
      subject: `[REAXYN] ${kind} - ${String(fields.name || '').slice(0, 80)}`,
      html,
    }),
  });
  return new Response(res.ok ? 'ok' : 'send failed', { status: res.ok ? 200 : 502 });
}
