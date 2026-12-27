export const runtime = 'nodejs';

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import { supabaseAdmin } from '@/lib/supabase-admin';
import {
  PASSWORD_RESET_COOKIE,
  hashPasswordTag,
  verifyPasswordResetToken,
} from '@/lib/password-reset-token';

const MIN_PASSWORD_LENGTH = 6;

function clearCookieResponse(error: string, status: number) {
  const response = NextResponse.json({ error }, { status });
  response.cookies.set(PASSWORD_RESET_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return response;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { password } = body as { password?: string };

    const token = cookies().get(PASSWORD_RESET_COOKIE)?.value;
    const payload = verifyPasswordResetToken(token);

    if (!payload) {
      return clearCookieResponse('Verification expired. Please request a new code.', 401);
    }

    if (typeof password !== 'string' || password.length < MIN_PASSWORD_LENGTH) {
      return NextResponse.json(
        { error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` },
        { status: 400 }
      );
    }

    const { data: user, error: findError } = await supabaseAdmin
      .from('users')
      .select('id, email, password_hash')
      .eq('id', payload.userId)
      .maybeSingle();

    if (findError) {
      console.error('Error loading user for password reset:', findError);
      return NextResponse.json({ error: 'Failed to update password' }, { status: 500 });
    }

    if (!user || hashPasswordTag(user.password_hash) !== payload.tag) {
      return clearCookieResponse('Verification expired. Please request a new code.', 401);
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const { error: updateError } = await supabaseAdmin
      .from('users')
      .update({
        password_hash: passwordHash,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id);

    if (updateError) {
      console.error('Error resetting password:', updateError);
      if (updateError.code === '42703') {
        return NextResponse.json(
          { error: 'Database needs migration. Please run the email_auth_migration.sql script in Supabase.' },
          { status: 500 }
        );
      }
      return NextResponse.json({ error: 'Failed to update password' }, { status: 500 });
    }

    const response = NextResponse.json({
      success: true,
      message: 'Password updated. Sign in with your new password.',
    });
    response.cookies.set(PASSWORD_RESET_COOKIE, '', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 0,
    });
    return response;
  } catch (error: any) {
    console.error('Reset password error:', error);
    return NextResponse.json(
      { error: `Password reset failed: ${error.message || String(error)}` },
      { status: 500 }
    );
  }
}
