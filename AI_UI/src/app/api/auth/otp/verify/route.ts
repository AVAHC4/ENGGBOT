export const runtime = 'nodejs';

import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';  
import { supabaseAdmin } from '@/lib/supabase-admin';  
import bcrypt from 'bcryptjs';
import {
    PASSWORD_RESET_COOKIE,
    PASSWORD_RESET_TTL_SECONDS,
    createPasswordResetToken,
} from '@/lib/password-reset-token';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, token, firstname, lastname, password, purpose } = body;

        if (!email || !token) {
            return NextResponse.json({ error: "Email and code are required" }, { status: 400 });
        }

        const normalizedEmail = email.toLowerCase();

        const { data: authData, error: authError } = await supabase.auth.verifyOtp({
            email: normalizedEmail,
            token,
            type: 'email',
        });

        if (authError || !authData.user) {
            console.error("Supabase OTP verify error:", authError);
            return NextResponse.json({ error: "Invalid code or expired" }, { status: 401 });
        }

        if (purpose === 'reset') {
            const { data: existingUser, error: selectError } = await supabaseAdmin
                .from('users')
                .select('id, email, password_hash')
                .eq('email', normalizedEmail)
                .maybeSingle();

            if (selectError) {
                console.error("Database lookup error during password reset:", selectError);
                return NextResponse.json({ error: "Database error during verification." }, { status: 500 });
            }

            if (!existingUser) {
                return NextResponse.json({ error: "No account found for this email." }, { status: 404 });
            }

            const resetToken = createPasswordResetToken({
                userId: existingUser.id,
                email: normalizedEmail,
                passwordHash: existingUser.password_hash,
            });

            const response = NextResponse.json({
                success: true,
                verified: true,
                message: "Code verified. Enter your new password.",
            });
            response.cookies.set(PASSWORD_RESET_COOKIE, resetToken, {
                httpOnly: true,
                sameSite: 'lax',
                secure: process.env.NODE_ENV === 'production',
                path: '/',
                maxAge: PASSWORD_RESET_TTL_SECONDS,
            });
            return response;
        }

         
        const updates: any = {
            email: normalizedEmail,
            updated_at: new Date().toISOString(),
        };
        if (firstname) updates.firstname = firstname;
        if (lastname) updates.lastname = lastname;
        if (firstname && lastname) updates.name = `${firstname} ${lastname}`;

         
        if (password) {
            const saltRounds = 10;
            updates.password_hash = await bcrypt.hash(password, saltRounds);
        }

        let publicUser;

         
        try {
             
            const { data: existingUser } = await supabaseAdmin
                .from('users')
                .select('*')
                .eq('email', email.toLowerCase())
                .maybeSingle();

            if (existingUser) {
                 
                const { data: updated, error: updateError } = await supabaseAdmin
                    .from('users')
                    .update(updates)
                    .eq('id', existingUser.id)
                    .select()
                    .single();

                if (updateError) throw updateError;
                publicUser = updated;
            } else {
                 
                 
                 
                 
                 

                const { data: created, error: createError } = await supabaseAdmin
                    .from('users')
                    .insert(updates)
                    .select()
                    .single();

                if (createError) throw createError;
                publicUser = created;
            }

        } catch (dbError: any) {
            console.error("Database upsert error:", dbError);
            if (dbError.code === '42703') {
                return NextResponse.json({ error: "Database needs migration (Undefined column)." }, { status: 500 });
            }
             
             
            return NextResponse.json({ error: "Database error during user creation." }, { status: 500 });
        }

         
         
        return NextResponse.json({
            success: true,
            user: publicUser,
            message: "Login successful",
            redirectUrl: '/AI_UI/?auth_success=true'
        });

    } catch (error: any) {
        console.error("OTP verify error: ", error);
        return NextResponse.json({ error: `Verification failed: ${error.message}` }, { status: 500 });
    }
}
