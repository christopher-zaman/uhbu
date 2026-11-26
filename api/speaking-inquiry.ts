import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

const fields = [
  { name: 'organization', label: 'Organization', max: 150, required: true },
  { name: 'contactName', label: 'Contact name', max: 120, required: true },
  { name: 'email', label: 'Email', max: 254, required: true },
  { name: 'phone', label: 'Phone', max: 40 },
  { name: 'eventName', label: 'Event name', max: 150, required: true },
  { name: 'eventDate', label: 'Proposed date', max: 10 },
  { name: 'eventFormat', label: 'Event format', max: 20, required: true },
  { name: 'eventLocation', label: 'Location', max: 200 },
  { name: 'audienceSize', label: 'Estimated audience size', max: 12 },
  { name: 'sessionLength', label: 'Session length', max: 100 },
  { name: 'topic', label: 'Requested topic', max: 200 },
  { name: 'speakerBudget', label: 'Estimated speaker budget', max: 100 },
  { name: 'details', label: 'Additional details', max: 2000 },
];

const eventFormats = new Set(['In person', 'Virtual', 'Hybrid', 'Undecided']);
const emailPattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Invalid inquiry.' });
  }

  const inquiry: Record<string, string> = {};

  for (const { name, label, max, required } of fields) {
    const raw = body[name] ?? '';
    if (typeof raw !== 'string') {
      return res.status(400).json({ error: `Invalid ${label.toLowerCase()}.` });
    }

    const value = raw.trim();

    if ((required && !value) || value.length > max) {
      return res.status(400).json({ error: `Check the ${label.toLowerCase()} field.` });
    }

    inquiry[name] = value;
  }

  if (
    !emailPattern.test(inquiry.email) ||
    !eventFormats.has(inquiry.eventFormat) ||
    (inquiry.eventDate && !/^\d{4}-\d{2}-\d{2}$/.test(inquiry.eventDate)) ||
    (inquiry.audienceSize && !/^[1-9]\d*$/.test(inquiry.audienceSize))
  ) {
    return res.status(400).json({ error: 'Check your email and event details.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.FROM_EMAIL;
  const bookingInbox = process.env.SPEAKING_INQUIRY_TO_EMAIL;

  if (!apiKey || !from || !bookingInbox) {
    console.error('Speaking inquiry email configuration is incomplete.');
    return res.status(503).json({ error: 'The inquiry form is temporarily unavailable.' });
  }

  const resend = new Resend(apiKey);
  const inquiryText = fields
    .map(({ name, label }) => `${label}: ${inquiry[name] || 'Not provided'}`)
    .join('\n\n');

  try {
    const { error } = await resend.emails.send({
      from,
      to: bookingInbox,
      replyTo: inquiry.email,
      subject: 'New speaking inquiry for Amanda Gaskin',
      text: inquiryText,
    });

    if (error) {
      console.error('Speaking inquiry notification failed:', error.name);
      return res.status(502).json({ error: 'We could not send your inquiry. Please try again.' });
    }
  } catch {
    console.error('Speaking inquiry notification failed.');
    return res.status(502).json({ error: 'We could not send your inquiry. Please try again.' });
  }

  try {
    const { error } = await resend.emails.send({
      from,
      to: inquiry.email,
      replyTo: bookingInbox,
      subject: 'We received your speaking inquiry',
      text: [
        'Thank you for inviting Amanda Gaskin to speak at your event.',
        'We received your inquiry and will follow up about availability and next steps.',
        'Ultimate Health Direct Primary Care',
      ].join('\n\n'),
    });

    if (error) {
      console.error('Speaking inquiry acknowledgment failed:', error.name);
    }
  } catch {
    console.error('Speaking inquiry acknowledgment failed.');
  }

  return res.status(200).json({ ok: true });
}