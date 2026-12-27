import { useEffect, useState, type FormEvent } from "react";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { Link } from "wouter";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { setRedirectToChat, type UserData } from "@/lib/auth-storage";
import google from "@/assets/auth/icon-google.svg";
import { AuthPanel } from "./auth-panel";
import "./auth-page.css";

const apiUrl = import.meta.env.VITE_API_URL || window.location.origin;

interface AuthResponse {
  user?: UserData;
  redirectUrl?: string;
  error?: string;
  message?: string;
  verified?: boolean;
}

async function postAuth(path: string, body: object): Promise<AuthResponse> {
  const response = await fetch(`${apiUrl}/api/auth/${path}`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data: AuthResponse = await response.json();
  if (!response.ok) throw new Error(data.error || "Authentication failed. Please try again.");
  return data;
}

function finishSignIn({ user, redirectUrl }: AuthResponse) {
  const destination = new URL(redirectUrl || "/AI_UI/?auth_success=true", window.location.origin);
  if (user) {
    const profile = { id: user.id, name: user.name, email: user.email, avatar: user.avatar };
    localStorage.setItem("authenticated", "true");
    localStorage.setItem("user", JSON.stringify(profile));
    localStorage.setItem("user_data", JSON.stringify(profile));
    setRedirectToChat();
    if (user.name) destination.searchParams.set("user_name", user.name);
    if (user.email) destination.searchParams.set("user_email", user.email);
    if (user.avatar) destination.searchParams.set("user_avatar", user.avatar);
  }
  window.location.replace(destination.href);
}

function PasswordField({ confirm = false, signUp, onForgot, label, placeholder }: {
  confirm?: boolean;
  signUp: boolean;
  onForgot?: () => void;
  label?: string;
  placeholder?: string;
}) {
  const [visible, setVisible] = useState(false);
  const id = confirm ? "confirmPassword" : "password";
  const fieldLabel = label || (confirm ? "Confirm password" : "Password");
  const Icon = visible ? EyeOff : Eye;
  return (
    <div className="auth-field">
      <div className="flex items-center justify-between">
        <label htmlFor={id}>{fieldLabel}</label>
        {onForgot && (
          <button className="auth-link text-xs" type="button" onClick={onForgot}>
            Forgot password?
          </button>
        )}
      </div>
      <div className="auth-input">
        <input id={id} name={id} type={visible ? "text" : "password"} required
          minLength={signUp ? 6 : undefined} autoComplete={signUp ? "new-password" : "current-password"}
          placeholder={placeholder || (confirm ? "Confirm your password" : "Enter your password")} />
        <button className="auth-eye" type="button" onClick={() => setVisible(!visible)}
          aria-label={`${visible ? "Hide" : "Show"} ${fieldLabel.toLowerCase()}`}>
          <Icon size={14} />
        </button>
      </div>
    </div>
  );
}

export function AuthPage({ signUp = false }: { signUp?: boolean }) {
  const [email, setEmail] = useState("");
  const [remember, setRemember] = useState(false);
  const [emailCode, setEmailCode] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);
  const [resettingPassword, setResettingPassword] = useState(false);
  const [registration, setRegistration] = useState<{ firstname: string; lastname: string; password?: string }>();
  const [verifying, setVerifying] = useState(false);
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [googlePending, setGooglePending] = useState(false);
  const [error, setError] = useState(() => new URLSearchParams(window.location.search).get("error") || "");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (document.cookie.includes("auth_attempt=") && !document.cookie.includes("auth_success=true")) {
      document.cookie = "auth_attempt=; max-age=0; path=/";
    }
  }, []);

  useEffect(() => {
    if (!googlePending) return;
    const timeout = window.setTimeout(() => {
      setGooglePending(false);
      setError("Connection to Google timed out. Please try again.");
    }, 8000);
    return () => window.clearTimeout(timeout);
  }, [googlePending]);

  function connectGoogle() {
    setError("");
    setNotice("");
    setGooglePending(true);
    document.cookie = "auth_attempt=true; max-age=300; path=/";
    setRedirectToChat();
    const state = Math.random().toString(36).slice(2);
    sessionStorage.setItem("oauth_state", state);
    window.location.replace(`${apiUrl}/api/auth/google?state=${state}&prompt=select_account`);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || googlePending) return;
    setError("");
    setNotice("");
    setBusy(true);
    const fields = new FormData(event.currentTarget);
    const password = String(fields.get("password") || "");
    try {
      if (resettingPassword) {
        if (password !== fields.get("confirmPassword")) {
          setError("Passwords do not match.");
          return;
        }
        const data = await postAuth("reset-password", { password });
        resetForm();
        setNotice(data.message || "Password updated. Sign in with your new password.");
      } else if (verifying) {
        if (forgotPassword) {
          const data = await postAuth("otp/verify", { email, token: otp, purpose: "reset" });
          if (!data.verified) {
            throw new Error("Password reset is temporarily unavailable. Please try again.");
          }
          setOtp("");
          setVerifying(false);
          setResettingPassword(true);
        } else {
          finishSignIn(await postAuth("otp/verify", { email, token: otp, ...registration, remember }));
        }
      } else if (signUp || emailCode || forgotPassword) {
        if (signUp && !emailCode && password !== fields.get("confirmPassword")) {
          setError("Passwords do not match.");
          return;
        }
        const names = signUp ? {
          firstname: String(fields.get("firstname")).trim(),
          lastname: String(fields.get("lastname")).trim(),
        } : undefined;
        if (names && (!names.firstname || !names.lastname)) {
          setError("Enter your first and last name.");
          return;
        }
        await postAuth("otp/send", { email, ...names, type: signUp ? "signup" : "login" });
        if (names) setRegistration(emailCode ? names : { ...names, password });
        setVerifying(true);
      } else {
        finishSignIn(await postAuth("login-password", { email, password, remember }));
      }
    } catch (err) {
      setError(err instanceof Error && !(err instanceof SyntaxError)
        ? err.message
        : resettingPassword ? "Unable to reset password. Please try again." : "Unable to sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function resetForm() {
    setError("");
    setNotice("");
    setOtp("");
    setVerifying(false);
    setRegistration(undefined);
    setEmailCode(false);
    setForgotPassword(false);
    setResettingPassword(false);
  }

  const action = signUp ? "Sign up" : "Sign in";
  const submitText = resettingPassword ? "Reset password" : verifying ? "Verify code" : (emailCode || forgotPassword) ? "Send code" : action;
  const heading = resettingPassword
    ? "Set a new password"
    : verifying
      ? "Verify your email"
      : forgotPassword
        ? "Reset your password"
        : signUp
          ? "Create your account"
          : "Sign in to your account";
  const backText = (forgotPassword || resettingPassword)
    ? "Back to sign in"
    : verifying
      ? "Use a different email"
      : "Use password instead";
  return (
    <main className="auth-page grid min-h-screen w-full overflow-hidden lg:h-dvh lg:grid-cols-12">
      <AuthPanel signUp={signUp} />
      <div className="order-1 flex items-center justify-center px-4 py-10 lg:order-2 lg:col-span-7 lg:px-8 xl:col-span-8">
        <section className="auth-card flex w-full max-w-md flex-col gap-6 rounded-xl border p-6 sm:p-8">
          <h2 className="text-center text-2xl font-medium">
            {heading}
          </h2>
          {!verifying && !emailCode && !forgotPassword && !resettingPassword && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <button className="auth-button" type="button" disabled={busy || googlePending} onClick={connectGoogle}>
                  <img width="16" height="16" src={google} alt="" /> Google
                </button>
                <button className="auth-button" type="button" disabled={busy || googlePending}
                  onClick={() => {
                    setError("");
                    setNotice("");
                    setEmailCode(true);
                  }}>
                  <KeyRound size={16} aria-hidden="true" /> Via OTP
                </button>
              </div>
              <div className="auth-muted flex items-center gap-4 text-sm">
                <span className="auth-divider flex-1" /> Or continue with <span className="auth-divider flex-1" />
              </div>
            </>
          )}
          <form className="flex flex-col gap-6" onSubmit={submit}>
            <div className="flex flex-col gap-4">
              {resettingPassword ? (
                <>
                  <p className="auth-muted break-all text-center text-sm">Choose a new password for {email}</p>
                  <PasswordField key="reset-new" signUp label="New password" placeholder="Enter your new password" />
                  <PasswordField key="reset-confirm" signUp confirm label="Confirm new password" placeholder="Confirm your new password" />
                </>
              ) : verifying ? (
                <div className="flex flex-col items-center gap-4">
                  <p className="auth-muted break-all text-center text-sm">Enter the code sent to {email}</p>
                  <InputOTP maxLength={6} value={otp} onChange={setOtp} autoFocus
                    aria-label="Verification code" autoComplete="one-time-code" pattern="[0-9]*">
                    <InputOTPGroup>
                      {[0, 1, 2, 3, 4, 5].map(index => <InputOTPSlot key={index} index={index} />)}
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              ) : (
                <>
                  {signUp && (
                    <div className="grid grid-cols-2 gap-3">
                      {(["firstname", "lastname"] as const).map(name => (
                        <div key={name} className="auth-field min-w-0">
                          <label htmlFor={name}>{name === "firstname" ? "First name" : "Last name"}</label>
                          <div className="auth-input">
                            <input id={name} name={name} required autoComplete={name === "firstname" ? "given-name" : "family-name"}
                              placeholder={name === "firstname" ? "First name" : "Last name"} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="auth-field">
                    <label htmlFor="email">Email</label>
                    <div className="auth-input">
                      <input id="email" type="email" name="email" required autoComplete="email"
                        placeholder="you@company.com" value={email} onChange={event => setEmail(event.target.value)} />
                    </div>
                  </div>
                  {!emailCode && !forgotPassword && (
                    <PasswordField signUp={signUp} onForgot={signUp ? undefined : () => {
                      setError("");
                      setNotice("");
                      setForgotPassword(true);
                    }} />
                  )}
                  {signUp && !emailCode && <PasswordField signUp confirm />}
                  {!signUp && !forgotPassword && (
                    <label className="auth-muted flex cursor-pointer items-center gap-3 text-sm">
                      <input type="checkbox" className="auth-remember" checked={remember}
                        onChange={event => setRemember(event.target.checked)} />
                      Remember me for 30 days
                    </label>
                  )}
                </>
              )}
              {(error || googlePending) && (
                <p role="status" className="text-sm text-red-500">{googlePending ? "Connecting to Google…" : error}</p>
              )}
              {notice && !error && !googlePending && (
                <p role="status" className="text-sm text-emerald-600 dark:text-emerald-400">{notice}</p>
              )}
            </div>
            <button type="submit" className="auth-button auth-submit"
              disabled={busy || googlePending || (verifying && otp.length !== 6)}>
              {busy ? "Please wait…" : submitText}
            </button>
            {(verifying || emailCode || forgotPassword || resettingPassword) && (
              <button className="auth-link self-center text-sm" type="button" disabled={busy} onClick={resetForm}>
                {backText}
              </button>
            )}
          </form>
          <hr className="auth-divider border-0" />
          <footer className="auth-muted flex flex-col gap-3 text-center text-sm">
            <p>
              {signUp ? "Already have an account?" : "Don't have an account?"}{" "}
              <Link className="auth-link" href={signUp ? "/login" : "/sign-up"}>{signUp ? "Sign in" : "Sign up"}</Link>
              {" or "}<a className="auth-link" href="/#features">learn more</a>
            </p>
            <p className="text-xs">
              By signing {signUp ? "up" : "in"} you agree to our{" "}
              <a className="auth-link" href="/#terms">Terms</a> and{" "}
              <a className="auth-link" href="/#privacy">Privacy Policy</a>.
            </p>
          </footer>
        </section>
      </div>
    </main>
  );
}
