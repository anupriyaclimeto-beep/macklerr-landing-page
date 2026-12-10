import fs from 'node:fs';
import path from 'node:path';
import nodemailer from 'nodemailer';

const ENV_PATH = path.resolve(process.cwd(), '.env');

export function loadEnvFile() {
  if (!fs.existsSync(ENV_PATH)) return;
  const lines = fs.readFileSync(ENV_PATH, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, '');
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 65536) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

export async function sendContactEmail({
  source,
  full_name,
  company_name = '',
  email,
  country_code,
  mobile,
  query,
}) {
  loadEnvFile();
  const toEmail = process.env.CONTACT_TO_EMAIL || 'info@maklerr.com';
  const formLabel = source === 'waitlist' ? 'Waitlist Form' : 'Contact Us Form';
  const subject = `[maklerr. ${formLabel}] New submission from ${full_name}${company_name ? ` (${company_name})` : ''}`;
  const fullPhone = `${country_code} ${mobile}`;

  const textBody = [
    `New ${formLabel} submission on maklerr.`,
    '',
    `Name: ${full_name}`,
    `Company: ${company_name || '-'}`,
    `Email: ${email}`,
    `Mobile: ${fullPhone}`,
    `Source: ${formLabel}`,
    '',
    'Query:',
    query,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #0a0a0a; max-width: 600px; line-height: 1.5;">
      <h2 style="margin-bottom: 16px;">New ${escapeHtml(formLabel)} Submission</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tr><td style="padding: 8px; border: 1px solid #e4e4e7; font-weight: bold; width: 130px;">Source</td><td style="padding: 8px; border: 1px solid #e4e4e7;">${escapeHtml(formLabel)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e4e4e7; font-weight: bold;">Full Name</td><td style="padding: 8px; border: 1px solid #e4e4e7;">${escapeHtml(full_name)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e4e4e7; font-weight: bold;">Company Name</td><td style="padding: 8px; border: 1px solid #e4e4e7;">${escapeHtml(company_name || '-')}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e4e4e7; font-weight: bold;">Email</td><td style="padding: 8px; border: 1px solid #e4e4e7;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e4e4e7; font-weight: bold;">Mobile</td><td style="padding: 8px; border: 1px solid #e4e4e7;">${escapeHtml(fullPhone)}</td></tr>
      </table>
      <div style="padding: 12px; background: #fafafa; border: 1px solid #e4e4e7; border-radius: 6px;">
        <strong>Query:</strong><br />
        <p style="margin: 8px 0 0; white-space: pre-wrap;">${escapeHtml(query)}</p>
      </div>
    </div>
  `;

  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    const port = Number(process.env.SMTP_PORT) || 465;
    const host = process.env.SMTP_HOST || 'smtpout.secureserver.net';
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: port === 587,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"maklerr." <${process.env.SMTP_USER}>`,
      to: toEmail,
      replyTo: email,
      subject,
      text: textBody,
      html: htmlBody,
    });
    return;
  }

  if (process.env.RESEND_API_KEY) {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || 'maklerr. <onboarding@resend.dev>',
        to: [toEmail],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });
    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`Resend API error: ${errText}`);
    }
    return;
  }

  const err = new Error('SMTP_USER / SMTP_PASS not configured on server');
  err.code = 'MAIL_NOT_CONFIGURED';
  throw err;
}

export async function handleContactRequest(req, res) {
  try {
    const body = await readJsonBody(req);
    const full_name = String(body.full_name || '').trim();
    const company_name = String(body.company_name || '').trim();
    const email = String(body.email || '').trim();
    const country_code = String(body.country_code || '').trim();
    const mobile = String(body.mobile || '').trim();
    const query = String(body.query || '').trim();
    const source = body.source === 'waitlist' ? 'waitlist' : 'contact';

    if (!full_name || !company_name || !email || !mobile || !query) {
      sendJson(res, 400, { ok: false, error: 'Missing required fields' });
      return;
    }

    await sendContactEmail({
      source,
      full_name,
      company_name,
      email,
      country_code,
      mobile,
      query,
    });
    sendJson(res, 200, { ok: true });
  } catch (err) {
    console.error('Contact email failed:', err.message);
    const status = err.code === 'MAIL_NOT_CONFIGURED' ? 503 : 500;
    sendJson(res, status, { ok: false, error: err.message });
  }
}
