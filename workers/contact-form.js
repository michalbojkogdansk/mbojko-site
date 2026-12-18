// Daily cap on submissions per IP, for every topic. Best-effort: the counter lives in the memory of
// this worker instance (no KV bound), so it can reset when the instance is recycled and is not
// shared between instances. It slows down repeated clicking, it is not a hard guarantee.
// Only requests that passed Turnstile are counted.
const DAILY_LIMIT = 10;
const ALLOWED_HOSTNAMES = ['mbojko.com', 'www.mbojko.com'];
const hits = new Map();
function overLimit(ip) {
  const day = new Date().toISOString().slice(0, 10);
  if (hits.size > 2000) { for (const [k, v] of hits) if (v.day !== day) hits.delete(k); }
  const e = hits.get(ip);
  if (!e || e.day !== day) { hits.set(ip, { day, n: 1 }); return false; }
  e.n++;
  return e.n > DAILY_LIMIT;
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors() });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });

    let body;
    try { body = await request.json(); }
    catch { return jsonError('Invalid request', 400); }

    const { name, email, organisation, topic, message, turnstileToken, attachment, photoAttachment } = body || {};
    if (!name || !email || !topic || !message) return jsonError('Missing required fields', 400);
    if (!turnstileToken) return jsonError('Human verification required', 400);

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const isCto = String(topic).startsWith('CTO Talks');

    // Attachments are only part of the CTO Talks card flow.
    if (!isCto && (attachment != null || photoAttachment != null)) return jsonError('Attachments are not accepted for this topic', 400);

    // Optional PNG attachment (used by the CTO Talks card page). Strictly validated:
    // PNG only, size-capped, base64 only.
    let attachments;
    if (attachment !== undefined && attachment !== null) {
      const okName = typeof attachment.name === 'string' && /^[A-Za-z0-9._-]{1,80}\.png$/.test(attachment.name);
      const okBody = typeof attachment.content === 'string' && attachment.content.length <= 4000000 &&
        attachment.content.startsWith('iVBORw0KGgo') && /^[A-Za-z0-9+/]+={0,2}$/.test(attachment.content);
      if (!okName || !okBody) return jsonError('Invalid attachment', 400);
      attachments = [{ name: attachment.name, content: attachment.content }];
    }

    // Optional separate photo (JPG, PNG or WEBP). Lenient on purpose: an invalid photo is dropped
    // and the card itself is still delivered.
    const cardAttached = !!attachments;
    let photoAttached = false;
    if (photoAttachment && typeof photoAttachment === 'object') {
      const m = typeof photoAttachment.name === 'string' && /^[A-Za-z0-9._-]{1,80}\.(jpg|png|webp)$/.exec(photoAttachment.name);
      const c = photoAttachment.content;
      const magic = { jpg: '/9j/', png: 'iVBORw0KGgo', webp: 'UklGR' };
      if (m && typeof c === 'string' && c.length <= 4000000 && c.startsWith(magic[m[1]]) && /^[A-Za-z0-9+/]+={0,2}$/.test(c)) {
        attachments = attachments || [];
        attachments.push({ name: photoAttachment.name, content: c });
        photoAttached = true;
      }
    }

    const tsRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: turnstileToken, remoteip: ip })
    });
    const tsData = await tsRes.json();
    if (!tsData.success || !ALLOWED_HOSTNAMES.includes(tsData.hostname)) {
      console.error('Turnstile rejected', tsData['error-codes'], tsData.hostname);
      return jsonError('Human verification failed', 403);
    }

    if (overLimit(ip)) {
      return jsonError(isCto
        ? 'Dzienny limit wysyłek został wyczerpany. Spróbuj jutro albo napisz do mnie.'
        : 'Daily limit reached. Please try again tomorrow or email me directly.', 429);
    }

    const emailPayload = {
      sender: { name: 'mbojko.com contact form', email: 'michal@mbojko.com' },
      to: [{ email: 'michal@mbojko.com', name: 'Michal Bojko' }],
      replyTo: { email, name },
      subject: ('[mbojko.com] ' + topic + ' - ' + name).replace(/[\r\n]+/g, ' ').slice(0, 200),
      ...(attachments ? { attachment: attachments } : {}),
      htmlContent: '<h2>New contact form submission</h2><p><b>Name:</b> ' + esc(name) + '</p><p><b>Email:</b> ' + esc(email) + '</p><p><b>Organisation:</b> ' + esc(organisation||'-') + '</p><p><b>Topic:</b> ' + esc(topic) + '</p><p><b>Message:</b><br>' + esc(message).replace(/\n/g,'<br>') + '</p>'
    };

    const emailRes = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json', 'api-key': env.BREVO_API_KEY },
      body: JSON.stringify(emailPayload)
    });

    if (!emailRes.ok) {
      console.error('Brevo error', emailRes.status, await emailRes.text());
      return jsonError('Failed to send. Please try again later or email me directly.', 502);
    }
    return new Response(JSON.stringify({ ok: true, attached: cardAttached, photoAttached }), { status: 200, headers: { 'Content-Type': 'application/json', ...cors() } });
  }
};
function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function cors() { return { 'Access-Control-Allow-Origin': 'https://mbojko.com', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' }; }
function jsonError(msg, status) { return new Response(JSON.stringify({ error: msg }), { status, headers: { 'Content-Type': 'application/json', ...cors() } }); }
