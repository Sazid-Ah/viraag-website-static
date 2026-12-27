export const WEBSITE_API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://p92xn1t9-8080.inc1.devtunnels.ms'
).replace(/\/$/, '');

const PENDING_KEY = 'viraag_pending_website_leads';

function readQueue() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(PENDING_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeQueue(items) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PENDING_KEY, JSON.stringify(items.slice(-25)));
  } catch {
    // Ignore storage quota errors
  }
}

export function validateContact(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return { ok: false, error: 'Please enter your email or mobile number.' };

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
  const digits = trimmed.replace(/[^\d]/g, '');
  const isPhone = /^\d{10,15}$/.test(digits);

  if (!isEmail && !isPhone) {
    return {
      ok: false,
      error: 'Enter a valid email address or 10–15 digit mobile number.',
    };
  }

  return { ok: true, contact: trimmed };
}

async function postLead(payload, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${WEBSITE_API_BASE_URL}/api/website/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        source: 'viraag.com',
      }),
      signal: controller.signal,
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return {
        ok: false,
        networkError: false,
        message: data?.message || 'Could not save your details. Please try again.',
      };
    }

    return { ok: true, data: data?.data || {} };
  } catch {
    return {
      ok: false,
      networkError: true,
      message: 'Server temporarily unreachable.',
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function flushPendingLeads() {
  if (typeof window === 'undefined') return 0;
  const queue = readQueue();
  if (queue.length === 0) return 0;

  const remaining = [];
  let synced = 0;

  for (const item of queue) {
    const result = await postLead(item, 6000);
    if (result.ok) {
      synced += 1;
    } else if (result.networkError) {
      remaining.push(item);
    }
  }

  writeQueue(remaining);
  return synced;
}

export async function submitWebsiteLead({
  name = '',
  contact,
  inquiryType = 'download_link',
  message = '',
  consentGiven = false,
}) {
  const check = validateContact(contact);
  if (!check.ok) {
    return { ok: false, error: check.error };
  }

  if (!consentGiven) {
    return {
      ok: false,
      error: 'Please check the privacy consent box so we can safely save your request.',
    };
  }

  const payload = {
    name: String(name || '').trim().slice(0, 100),
    contact: check.contact,
    inquiryType,
    message: String(message || '').trim().slice(0, 1000),
    consentGiven: true,
  };

  const result = await postLead(payload);
  if (result.ok) {
    return {
      ok: true,
      queued: false,
      referenceCode: result.data?.referenceCode || 'SAVED',
      alreadyRegistered: Boolean(result.data?.alreadyRegistered),
    };
  }

  if (result.networkError) {
    const queue = readQueue();
    queue.push({ ...payload, queuedAt: new Date().toISOString() });
    writeQueue(queue);
    return {
      ok: true,
      queued: true,
      referenceCode: 'PENDING-SYNC',
    };
  }

  return { ok: false, error: result.message };
}
