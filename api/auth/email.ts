import { Request, Response } from "express";
import { supabase, supabaseAnon } from "../lib/supabase.js";
import bcrypt from "bcrypt";


const BASE_URL = process.env.NODE_ENV === 'production'
    ? 'https://enggbot.vercel.app'
    : (process.env.BASE_URL || process.env.CLIENT_URL || 'http://localhost:5173');

const AUTH_REDIRECT_URL = process.env.NODE_ENV === 'production'
    ? `${BASE_URL}/AI_UI/?auth_success=true`
    : (process.env.AUTH_REDIRECT_URL || 'http://localhost:3001/?auth_success=true');


const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface OtpSendBody {
    email: string;
    firstname?: string;
    lastname?: string;
    type?: 'signup' | 'login';
}

interface OtpVerifyBody {
    email: string;
    token: string;
    firstname?: string;
    lastname?: string;
    password?: string;
    purpose?: 'reset';
}

declare module 'express-session' {
    interface SessionData {
        passwordReset?: {
            email: string;
            userId: string | number;
            expiresAt: number;
        };
    }
}

const PASSWORD_RESET_TTL_MS = 10 * 60 * 1000;

export const initEmailAuth = (app: any) => {
    console.log("Initializing Email OTP Auth routes");

    app.post("/api/auth/otp/send", async (req: Request, res: Response) => {
        try {
            // ... variables ...
            const { email, firstname, lastname, type } = req.body as OtpSendBody;

            console.log(`OTP send request for email: ${email}, type: ${type}`);

            // Validate email
            if (!email || !EMAIL_REGEX.test(email)) {
                return res.status(400).json({ error: "Invalid email address" });
            }

            // For signup, ensure we don't overwrite an existing user
            if (type === 'signup') {
                const { data: existingUser } = await supabase
                    .from('users')
                    .select('id')
                    .eq('email', email.toLowerCase())
                    .single();

                if (existingUser) {
                    return res.status(409).json({ error: "User already exists. Please sign in." });
                }
            }

            // Send OTP via Supabase (Use Anon client for auth flow)
            // For login, we set shouldCreateUser: false to prevent silent account creation without name
            const { error } = await supabaseAnon.auth.signInWithOtp({
                email: email.toLowerCase(),
                options: {
                    shouldCreateUser: type === 'signup',
                }
            });

            if (error) {
                console.error("Supabase OTP send error:", error);
                return res.status(400).json({ error: error.message });
            }

            console.log("OTP sent successfully to:", email);
            return res.status(200).json({
                success: true,
                message: "OTP sent to your email"
            });

        } catch (error) {
            console.error("OTP send error:", error);
            return res.status(500).json({ error: "An unexpected error occurred" });
        }
    });

    // Verify OTP endpoint
    app.post("/api/auth/otp/verify", async (req: Request, res: Response) => {
        try {
            const { email, token, firstname, lastname, password, purpose } = req.body as OtpVerifyBody;

            console.log(`OTP verify request for email: ${email}`);

            if (!email || !token) {
                return res.status(400).json({ error: "Email and code are required" });
            }

            // Verify OTP via Supabase (Use Anon client to avoid checking out session on Admin client)
            const { data: authData, error: authError } = await supabaseAnon.auth.verifyOtp({
                email: email.toLowerCase(),
                token,
                type: 'email',
            });

            if (authError || !authData.user) {
                console.error("Supabase OTP verify error:", authError);
                return res.status(401).json({ error: "Invalid code or expired" });
            }

            console.log("Supabase auth successful for:", authData.user.id);

            // Upsert user in our public.users table
            // We do this to ensure we have a local record of the user (mirroring Supabase auth user)
            // and to store extra fields like name.

            const updates: any = {
                email: email.toLowerCase(),


            };

            // Only update name fields if provided (e.g. during signup)
            if (firstname) updates.firstname = firstname;
            if (lastname) updates.lastname = lastname;
            if (firstname && lastname) updates.name = `${firstname} ${lastname}`;

            // Hash and store password if provided (signup with password)
            if (password) {
                const saltRounds = 10;
                updates.password_hash = await bcrypt.hash(password, saltRounds);
            }

            try {

                const { data: existingUser, error: selectError } = await supabase
                    .from('users')
                    .select('*')
                    .eq('email', email.toLowerCase())
                    .maybeSingle();

                console.log("Checking for existing user:", email.toLowerCase());
                console.log("existingUser:", existingUser);
                console.log("selectError:", selectError);

                if (purpose === 'reset') {
                    if (selectError) throw selectError;
                    if (!existingUser) {
                        return res.status(404).json({ error: "No account found for this email." });
                    }
                    req.session.passwordReset = {
                        email: email.toLowerCase(),
                        userId: existingUser.id,
                        expiresAt: Date.now() + PASSWORD_RESET_TTL_MS,
                    };
                    return req.session.save((saveErr) => {
                        if (saveErr) {
                            console.error("Session save error:", saveErr);
                            return res.status(500).json({ error: "Failed to verify reset session" });
                        }
                        console.log("OTP verified for password reset:", existingUser.id);
                        return res.status(200).json({
                            success: true,
                            verified: true,
                            message: "Code verified. Enter your new password."
                        });
                    });
                }

                let publicUser;

                if (existingUser) {
                    console.log("Updating existing user:", existingUser.id);

                    const { data: updated, error: updateError } = await supabase
                        .from('users')
                        .update(updates)
                        .eq('id', existingUser.id)
                        .select()
                        .single();

                    if (updateError) throw updateError;
                    publicUser = updated;
                    console.log("Updated user:", publicUser);
                } else {
                    console.log("Creating new user with:", updates);


                    const { data: created, error: createError } = await supabase
                        .from('users')
                        .insert(updates)
                        .select()
                        .single();

                    if (createError) {
                        console.error("Insert error:", createError);
                        throw createError;
                    }
                    publicUser = created;
                    console.log("Created new user:", publicUser);
                }

                // Log the user into the Express session
                req.login(publicUser, (loginErr) => {
                    if (loginErr) {
                        console.error("Session login error:", loginErr);
                        return res.status(500).json({ error: "Failed to create session" });
                    }

                    if (req.body.remember === true) {
                        req.session.cookie.maxAge = 30 * 24 * 60 * 60 * 1000;
                    }
                    console.log("Session created for user:", publicUser.id);
                    return res.status(200).json({
                        success: true,
                        user: publicUser,
                        message: "Login successful",
                        redirectUrl: AUTH_REDIRECT_URL
                    });
                });
                return; // Stop execution here as response is sent in callback

            } catch (dbError: any) {
                console.error("Database upsert error (Login proceeded via Auth only):", dbError);
                // If DB fails (e.g. columns missing), we can still fallback to a basic session 



                if (dbError.code === '42703') {
                    return res.status(500).json({ error: "Database needs migration. Please run the email_auth_migration.sql script." });
                }

                throw dbError;
            }

        } catch (error: any) {
            console.error("OTP verify error:", error);

            return res.status(500).json({
                error: `Verification failed: ${error.message || String(error)}`
            });
        }
    });

    console.log("Email OTP Auth routes initialized");
};
