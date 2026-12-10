import { sendContactEmail } from '../server/contactMail.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body =
      typeof req.body === 'string'
        ? JSON.parse(req.body || '{}')
        : req.body || {};

    const full_name = String(body.full_name || '').trim();
    const company_name = String(body.company_name || '').trim();
    const email = String(body.email || '').trim();
    const country_code = String(body.country_code || '').trim();
    const mobile = String(body.mobile || '').trim();
    const query = String(body.query || '').trim();
    const source = body.source === 'waitlist' ? 'waitlist' : 'contact';

    if (!full_name || !company_name || !email || !mobile || !query) {
      return res.status(400).json({ ok: false, error: 'Missing required fields' });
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
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Vercel contact email failed:', err.message);
    const status = err.code === 'MAIL_NOT_CONFIGURED' ? 503 : 500;
    return res.status(status).json({ ok: false, error: err.message });
  }
}
