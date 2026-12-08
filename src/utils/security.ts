/**
 * Security utilities for validating external URLs, sanitizing text inputs,
 * and safely handling clipboard or mailto actions.
 */

const ALLOWED_EXTERNAL_HOSTS = new Set([
  'github.com',
  'www.github.com',
  'linkedin.com',
  'www.linkedin.com',
  'api.github.com',
]);

export function isSafeExternalUrl(rawUrl: string | null | undefined): rawUrl is string {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function sanitizePlainText(value: string, maxLength = 2000): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function validateEmailAddress(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function buildSafeMailtoUrl(params: {
  recipient: string;
  subject: string;
  body: string;
}): string {
  const safeSubject = encodeURIComponent(sanitizePlainText(params.subject, 200));
  const safeBody = encodeURIComponent(sanitizePlainText(params.body, 2000));
  return `mailto:${params.recipient}?subject=${safeSubject}&body=${safeBody}`;
}
