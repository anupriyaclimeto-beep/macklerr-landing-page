import { sendContactEmail } from '../../server/contactMail.js';

function jsonResponse(statusCode, body) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  };
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { ok: false, error: 'Method not allowed' });
  }

  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const full_name = String(body.full_name || '').trim();
    const company_name = String(body.company_name || '').trim();
    const email = String(body.email || '').trim();
    const country_code = String(body.country_code || '').trim();
    const mobile = String(body.mobile || '').trim();
    const query = String(body.query || '').trim();
    const source = body.source === 'waitlist' ? 'waitlist' : 'contact';

    if (!full_name || !company_name || !email || !mobile || !query) {
      return jsonResponse(400, { ok: false, error: 'Missing required fields' });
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
    return jsonResponse(200, { ok: true });
  } catch (err) {
    console.error('Netlify contact email failed:', err.message);
    const statusCode = err.code === 'MAIL_NOT_CONFIGURED' ? 503 : 500;
    return jsonResponse(statusCode, { ok: false, error: err.message });
  }
}
