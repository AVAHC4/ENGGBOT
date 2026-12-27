import { createHash, createHmac, timingSafeEqual } from 'crypto';

export const PASSWORD_RESET_COOKIE = 'password_reset';
export const PASSWORD_RESET_TTL_SECONDS = 10 * 60;

export interface PasswordResetPayload {
  userId: string | number;
  email: string;
  exp: number;
  tag: string;
}

function getSigningKey(): Buffer {
  const baseSecret =
    process.env.APP_SESSION_SECRET ||
    process.env.SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!baseSecret) {
    throw new Error('Missing server secret for password reset token signing');
  }

  return createHmac('sha256', baseSecret).update('enggbot:password-reset:v1').digest();
}

export function hashPasswordTag(passwordHash?: string | null): string {
  return createHash('sha256').update(passwordHash || '').digest('hex').slice(0, 16);
}

export function createPasswordResetToken(params: {
  userId: string | number;
  email: string;
  passwordHash?: string | null;
}): string {
  const payload: PasswordResetPayload = {
    userId: params.userId,
    email: params.email.toLowerCase(),
    exp: Date.now() + PASSWORD_RESET_TTL_SECONDS * 1000,
    tag: hashPasswordTag(params.passwordHash),
  };

  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = createHmac('sha256', getSigningKey()).update(encoded).digest('base64url');
  return `${encoded}.${signature}`;
}

export function verifyPasswordResetToken(token?: string | null): PasswordResetPayload | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const expectedSig = createHmac('sha256', getSigningKey()).update(encoded).digest('base64url');
  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');

  if (providedBuf.length !== expectedBuf.length || !timingSafeEqual(providedBuf, expectedBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as Partial<PasswordResetPayload>;
    if (
      (typeof payload.userId !== 'string' && typeof payload.userId !== 'number') ||
      typeof payload.email !== 'string' ||
      typeof payload.exp !== 'number' ||
      typeof payload.tag !== 'string'
    ) {
      return null;
    }

    if (payload.exp <= Date.now()) {
      return null;
    }

    return payload as PasswordResetPayload;
  } catch {
    return null;
  }
}
