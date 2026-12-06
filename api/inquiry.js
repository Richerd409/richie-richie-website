import { metric } from '@vercel/functions';

function getIstParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = {};
  formatter.formatToParts(date).forEach((p) => {
    if (p.type !== 'literal') parts[p.type] = p.value;
  });
  return {
    weekday: parts.weekday,
    hour: parseInt(parts.hour, 10),
    minute: parseInt(parts.minute, 10),
    formattedIst: `${parts.hour}:${parts.minute} IST`,
  };
}

function generateUpcomingSlots() {
  // Consultation windows in IST (UTC+5:30): 10:30, 14:30, 17:30, 20:00 IST
  // Converted to UTC hours/minutes: 05:00, 09:00, 12:00, 14:30 UTC
  const utcTimes = [
    { h: 5, m: 0 },
    { h: 9, m: 0 },
    { h: 12, m: 0 },
    { h: 14, m: 30 },
  ];

  const now = new Date();
  const minBookableMs = now.getTime() + 90 * 60 * 1000;
  const days = [];

  for (let offset = 0; offset < 9 && days.length < 5; offset++) {
    const base = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + offset));
    const dayOfWeek = base.getUTCDay(); // 0 = Sunday
    if (dayOfWeek === 0) continue;

    const slots = [];
    for (const t of utcTimes) {
      const slotDate = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate(), t.h, t.m, 0));
      if (slotDate.getTime() > minBookableMs) {
        slots.push(slotDate.toISOString());
      }
    }

    if (slots.length > 0) {
      days.push({
        dateUtc: base.toISOString().slice(0, 10),
        slots,
      });
    }
  }

  return days;
}

function formatIcsDate(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(val) {
  return String(val || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

function buildIcsInvite({ referenceId, name, email, country, services, slotIso }) {
  const start = new Date(slotIso);
  if (Number.isNaN(start.getTime())) return null;
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  const summary = `Richie&Richie Agency Consultation (${referenceId})`;
  const description = `International Growth Consultation with Richerd Gabriel Parker (Richie&Richie Agency).\nReference: ${referenceId}\nClient: ${name} (${email})\nTarget Market: ${country || 'International'}\nScope: ${services || 'Consultation'}\nWhatsApp Desk: +91 99449 58020`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//RichieAndRichie Agency//Global Consultation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${referenceId}@richieandrichie.com`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'LOCATION:Online / WhatsApp Video (+91 99449 58020)',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export async function GET() {
  const startedAt = performance.now();
  try {
    const ist = getIstParts();
    const isDeskOpen = ist.weekday !== 'Sun' && ist.hour >= 9 && ist.hour < 21;
    const days = generateUpcomingSlots();

    metric('inquiries.submitted', 1, { outcome: 'slots_loaded', engagement: 'availability' });
    return Response.json({
      hqTimeIst: ist.formattedIst,
      hqWeekday: ist.weekday,
      isDeskOpen,
      deskHours: '09:00 – 21:00 IST (Mon–Sat)',
      days,
    });
  } catch (error) {
    console.error('Availability GET error:', error);
    return Response.json({ error: 'Unable to fetch availability.' }, { status: 500 });
  } finally {
    metric('inquiries.duration_ms', Math.round(performance.now() - startedAt));
  }
}

export async function POST(request) {
  const startedAt = performance.now();
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      metric('inquiries.submitted', 1, { outcome: 'bad_request', engagement: 'unknown' });
      return Response.json({ error: 'Invalid JSON request body.' }, { status: 400 });
    }

    const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const email = typeof body?.email === 'string' ? body.email.trim().slice(0, 160) : '';
    const company = typeof body?.company === 'string' ? body.company.trim().slice(0, 140) : '';
    const country = typeof body?.country === 'string' ? body.country.trim().slice(0, 120) : 'International';
    const engagement = typeof body?.engagement === 'string' ? body.engagement.trim().slice(0, 80) : 'Custom Inquiry';
    const services = typeof body?.services === 'string' ? body.services.trim().slice(0, 300) : '';
    const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 2000) : '';
    const slotIso = typeof body?.slotIso === 'string' ? body.slotIso.trim() : '';
    const visitorTimezone = typeof body?.visitorTimezone === 'string' ? body.visitorTimezone.trim().slice(0, 80) : 'UTC';
    const blueprintId = typeof body?.blueprintId === 'string' ? body.blueprintId.trim().slice(0, 40) : '';

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      metric('inquiries.submitted', 1, { outcome: 'validation_error', engagement });
      return Response.json(
        { error: 'Please provide a valid name, email address, and project brief.' },
        { status: 400 }
      );
    }

    const referenceId = 'RR-2026-' + Math.floor(1000 + Math.random() * 9000);
    const receivedAt = new Date().toISOString();

    const record = {
      referenceId,
      receivedAt,
      name,
      email,
      company,
      country,
      engagement,
      services,
      blueprintId,
      slotIso,
      visitorTimezone,
      message,
    };

    // Structured runtime log visible in Vercel Observability / Runtime Logs
    console.log('NEW_AGENCY_INQUIRY', JSON.stringify(record));

    // Optional webhook forward (e.g., Slack, Make, Zapier, CRM) if configured in Vercel env vars
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    let webhookForwarded = false;
    if (webhookUrl) {
      try {
        const wRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
        });
        webhookForwarded = wRes.ok;
      } catch (err) {
        console.error('Lead webhook forward error:', err?.message || err);
      }
    }

    const slotHuman = slotIso
      ? `${new Date(slotIso).toLocaleString('en-US', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })} IST`
      : 'Flexible / Async First';

    const whatsappText =
      `Hello Richie&Richie Agency (Ref: ${referenceId}),\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      (company ? `Company: ${company}\n` : '') +
      `Target Market: ${country}\n` +
      `Model: ${engagement}\n` +
      (services ? `Services: ${services}\n` : '') +
      (blueprintId ? `Blueprint ID: ${blueprintId}\n` : '') +
      `Preferred Slot: ${slotHuman} (${visitorTimezone})\n\n` +
      `Brief:\n${message}`;

    const icsContent = slotIso
      ? buildIcsInvite({ referenceId, name, email, country, services, slotIso })
      : null;

    metric('inquiries.submitted', 1, { outcome: 'success', engagement });
    return Response.json({
      ok: true,
      referenceId,
      receivedAt,
      webhookForwarded,
      slotHuman,
      icsContent,
      whatsappUrl: 'https://wa.me/919944958020?text=' + encodeURIComponent(whatsappText),
      summary: `Brief logged (${referenceId}) for ${country}. ${slotIso ? 'Consultation slot reserved: ' + slotHuman + '.' : 'Our desk will respond within 1 business day.'}`,
    });
  } catch (error) {
    console.error('Inquiry POST error:', error);
    metric('inquiries.submitted', 1, { outcome: 'error', engagement: 'unknown' });
    return Response.json({ error: 'Failed to submit inquiry.' }, { status: 500 });
  } finally {
    metric('inquiries.duration_ms', Math.round(performance.now() - startedAt));
  }
}
