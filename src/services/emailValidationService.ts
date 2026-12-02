import { TESTIMONIAL_CONSTRAINTS } from '../types/testimonial';

export type EmailValidationResult =
  | {
      ok: true;
      normalizedEmail: string;
      domain: string;
      emailStatus: 'VALID';
    }
  | {
      ok: false;
      reason: 'INVALID_SYNTAX' | 'INVALID_DOMAIN' | 'NO_MX_RECORD' | 'DISPOSABLE_EMAIL' | 'API_ERROR';
      message: string;
    };

const INVALID_EMAIL_MESSAGE =
  'Alamat email tidak dapat divalidasi. Silakan periksa kembali alamat email kamu.';
const API_FAILURE_MESSAGE =
  'Sistem sedang mengalami gangguan saat memeriksa email. Silakan coba beberapa saat lagi.';

const DISPOSABLE_DOMAINS_BLOCKLIST = new Set([
  'mailinator.com',
  'tempmail.com',
  'temp-mail.org',
  'temp-mail.io',
  '10minutemail.com',
  '10minutemail.net',
  'guerrillamail.com',
  'guerrillamail.org',
  'sharklasers.com',
  'yopmail.com',
  'yopmail.fr',
  'trashmail.com',
  'getnada.com',
  'mohmal.com',
  'dispostable.com',
  'maildrop.cc',
  'mintemail.com',
  'throwawaymail.com',
  'fakeinbox.com',
  'emailondeck.com',
  'tempr.email',
  'burnermail.io',
  'mailsac.com',
]);

interface DnsAnswer {
  type?: number;
  data?: string;
}

interface DnsJsonResponse {
  Status?: number;
  Answer?: DnsAnswer[];
}

async function fetchJsonWithTimeout<T>(
  url: string,
  options: RequestInit = {},
  timeoutMs = 7000
): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}

export function validateEmailSyntax(rawEmail: string): {
  valid: boolean;
  normalized: string;
  domain: string;
} {
  const normalized = rawEmail.trim().toLowerCase();

  if (
    normalized.length < TESTIMONIAL_CONSTRAINTS.EMAIL_MIN_LENGTH ||
    normalized.length > TESTIMONIAL_CONSTRAINTS.EMAIL_MAX_LENGTH ||
    !TESTIMONIAL_CONSTRAINTS.EMAIL_PATTERN.test(normalized)
  ) {
    return { valid: false, normalized, domain: '' };
  }

  const parts = normalized.split('@');
  if (parts.length !== 2) {
    return { valid: false, normalized, domain: '' };
  }

  const [localPart, domain] = parts;
  if (
    !localPart ||
    localPart.length > 64 ||
    localPart.startsWith('.') ||
    localPart.endsWith('.') ||
    localPart.includes('..')
  ) {
    return { valid: false, normalized, domain: '' };
  }

  if (
    !domain ||
    domain.length > 253 ||
    domain.startsWith('.') ||
    domain.endsWith('.') ||
    domain.includes('..') ||
    !domain.includes('.')
  ) {
    return { valid: false, normalized, domain: '' };
  }

  const labels = domain.split('.');
  const tld = labels[labels.length - 1];
  if (!tld || tld.length < 2 || !/^[a-z]{2,24}$/.test(tld)) {
    return { valid: false, normalized, domain: '' };
  }

  const hasValidLabels = labels.every(
    (label) =>
      label.length >= 1 &&
      label.length <= 63 &&
      /^[a-z0-9-]+$/.test(label) &&
      !label.startsWith('-') &&
      !label.endsWith('-')
  );

  if (!hasValidLabels) {
    return { valid: false, normalized, domain: '' };
  }

  return { valid: true, normalized, domain };
}

async function checkDomainAndMxRecord(
  domain: string
): Promise<'VALID' | 'INVALID_DOMAIN' | 'NO_MX_RECORD' | 'API_ERROR'> {
  const endpoints: Array<{ url: string; init?: RequestInit }> = [
    {
      url: `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`,
    },
    {
      url: `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`,
      init: {
        headers: {
          Accept: 'application/dns-json',
        },
      },
    },
  ];

  let lastError: unknown = null;

  for (const endpoint of endpoints) {
    try {
      const data = await fetchJsonWithTimeout<DnsJsonResponse>(endpoint.url, endpoint.init);

      if (typeof data.Status !== 'number') {
        throw new Error('Malformed DNS response');
      }

      // Status 3 = NXDOMAIN (domain tidak ditemukan)
      if (data.Status === 3 || data.Status !== 0) {
        return 'INVALID_DOMAIN';
      }

      const mxAnswers = (data.Answer ?? []).filter((record) => {
        if (record.type !== 15 || typeof record.data !== 'string') {
          return false;
        }
        const trimmed = record.data.trim();
        // Abaikan RFC 7505 Null MX ("0 .")
        return trimmed.length > 0 && trimmed !== '0 .';
      });

      if (mxAnswers.length === 0) {
        return 'NO_MX_RECORD';
      }

      return 'VALID';
    } catch (error) {
      lastError = error;
    }
  }

  console.error('DNS MX validation error:', lastError);
  return 'API_ERROR';
}

async function checkDisposableEmail(
  normalizedEmail: string,
  domain: string
): Promise<'ALLOWED' | 'DISPOSABLE' | 'API_ERROR'> {
  if (DISPOSABLE_DOMAINS_BLOCKLIST.has(domain)) {
    return 'DISPOSABLE';
  }

  const endpoints: Array<{
    url: string;
    parseDisposable: (payload: Record<string, unknown>) => boolean | null;
  }> = [
    {
      url: `https://disposable.debounce.io/?email=${encodeURIComponent(normalizedEmail)}`,
      parseDisposable: (payload) => {
        if (typeof payload.disposable === 'boolean') return payload.disposable;
        if (payload.disposable === 'true') return true;
        if (payload.disposable === 'false') return false;
        return null;
      },
    },
    {
      url: `https://open.kickbox.com/v1/disposable/${encodeURIComponent(domain)}`,
      parseDisposable: (payload) => {
        if (typeof payload.disposable === 'boolean') return payload.disposable;
        return null;
      },
    },
  ];

  let lastError: unknown = null;

  for (const endpoint of endpoints) {
    try {
      const payload = await fetchJsonWithTimeout<Record<string, unknown>>(endpoint.url);
      const isDisposable = endpoint.parseDisposable(payload);
      if (isDisposable === null) {
        throw new Error('Unexpected disposable API payload');
      }
      return isDisposable ? 'DISPOSABLE' : 'ALLOWED';
    } catch (error) {
      lastError = error;
    }
  }

  console.error('Disposable email validation error:', lastError);
  return 'API_ERROR';
}

const VALIDATION_CACHE_TTL_MS = 120_000;
const emailValidationCache = new Map<
  string,
  { expiresAt: number; result: EmailValidationResult }
>();

/**
 * Menjalankan pemeriksaan email otomatis tanpa login dan tanpa OTP:
 * 1. Syntax validation
 * 2. Domain availability check (DNS-over-HTTPS)
 * 3. MX record check
 * 4. Disposable email detection
 *
 * Fail-closed: jika layanan pemeriksaan mengalami gangguan,
 * email tidak pernah dianggap valid.
 */
export async function validateEmailAddress(rawEmail: string): Promise<EmailValidationResult> {
  const syntax = validateEmailSyntax(rawEmail);
  if (!syntax.valid) {
    return {
      ok: false,
      reason: 'INVALID_SYNTAX',
      message: INVALID_EMAIL_MESSAGE,
    };
  }

  const cached = emailValidationCache.get(syntax.normalized);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.result;
  }

  const [mxResult, disposableResult] = await Promise.all([
    checkDomainAndMxRecord(syntax.domain),
    checkDisposableEmail(syntax.normalized, syntax.domain),
  ]);

  let result: EmailValidationResult;

  if (mxResult === 'INVALID_DOMAIN') {
    result = {
      ok: false,
      reason: 'INVALID_DOMAIN',
      message: INVALID_EMAIL_MESSAGE,
    };
  } else if (mxResult === 'NO_MX_RECORD') {
    result = {
      ok: false,
      reason: 'NO_MX_RECORD',
      message: INVALID_EMAIL_MESSAGE,
    };
  } else if (disposableResult === 'DISPOSABLE') {
    result = {
      ok: false,
      reason: 'DISPOSABLE_EMAIL',
      message:
        'Alamat email sementara (disposable) tidak diperbolehkan. Silakan gunakan alamat email aktif kamu.',
    };
  } else if (mxResult === 'API_ERROR' || disposableResult === 'API_ERROR') {
    // Jangan cache API_ERROR agar percobaan ulang selalu memeriksa API kembali
    return {
      ok: false,
      reason: 'API_ERROR',
      message: API_FAILURE_MESSAGE,
    };
  } else {
    result = {
      ok: true,
      normalizedEmail: syntax.normalized,
      domain: syntax.domain,
      emailStatus: 'VALID',
    };
  }

  emailValidationCache.set(syntax.normalized, {
    expiresAt: Date.now() + VALIDATION_CACHE_TTL_MS,
    result,
  });

  return result;
}
