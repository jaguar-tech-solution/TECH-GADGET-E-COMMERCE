import { ShieldCheck, LogIn, UserPlus2, AlertCircleIcon, CheckCircle2 } from "lucide-react";
import AuthButton from "../ui/AuthButton";
import SignUp from "../../auth/SignUp";
import Login from "../../auth/Login";
//import { Link } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom"
import { useState } from "react";

const Authcard = ({
    mode,
    onModeChange,
    onGoogleAuth,


}) => {
    const [bannerError, setBannerError] = useState("");
    const [bannerSuccess, setBannerSuccess] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Called by SignUp/Login after the API call succeeds.
    // Sends the user back to the page ProtectedRoute bounced them from
    // (location.state.from), or to the default page.
    const handleAuthSucces = () => {
        setBannerError("");
        navigate(location.state?.from || "/", { replace: true });

    }

    //called by signup or login when api call fails
    //clears any old success message so only one banner shows at a time.
    const handleAuthError = (message) => {
        setBannerSuccess("");
        setBannerError(message);

    }
    // Wraps the parent's onModeChange so that:
    //  - tabs are locked while a request is running (no switching mid-submit)
    //  - an error from one form doesn't carry over to the other form
    const switchMode = (next) => {
        if (isSubmitting || next === mode) return;
        setBannerError("");
        setBannerSuccess("")
        onModeChange?.(next)
    }

    const isRegister = mode === "register";
    console.log(isRegister)

    return (
        <section aria-labelledby="auth-card-heading" className="w-full max-w-[520px] rounded-xl border border-border bg-surface shadow-md overflow-hidden">
            <div className="px-xl py-md bg-surface-subtle border-b border-border flex items-center text-label font-semibold">
                <span className="inline-flex items-center gap-xs text-ink tracking-wide uppercase">
                    <span className="w-2 h-2 rounded-full bg-brand-accent" aria-hidden="true" />
                    Store Security
                </span>

                <span className="inline-flex items-center gap-xs text-ink-secondary">

                    <ShieldCheck className="w-4 h-4 text-brand-secondary" aria-hidden="true" />

                </span>
            </div>
            {/* Card Body */}
            <div className="p-xl table:p-2xl space-y-xl">
                {/* Mode switcher tabs */}
                <div className="grid grid-cols-2 p-xs rounded-lg bg-surface-subtle border border-border"
                    role="tablist"
                    aria-label="Authentication"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={!isRegister}
                        onClick={() => switchMode("login")}
                        className={`min-h-touch-min rounded-md text-supporting font-semibold inline-flex items-center justify-center gap-xs transition-all duration-fast focus-visible:outline-2 focus-visible:outline-focus-ring ${!isRegister
                            ? "bg-surface text-ink shadow-sm"
                            : "text-ink-secondary hover:text-ink"
                            }`}

                    >

                        <LogIn className="w-4 h-4" aria-hidden="true" />
                        <span>Sign In</span>

                    </button>

                    <button
                        type="button"
                        role="tab"
                        aria-selected={isRegister}
                        onClick={() => switchMode("register")}
                        className={`min-h-touch-min rounded-md text-supporting font-semibold inline-flex items-center justify-center gap-xs transition-all duration-fast focus-visible:outline-2 focus-visible:outline-focus-ring ${isRegister
                            ? "bg-surface text-ink shadow-sm"
                            : "text-ink-secondary hover:text-ink"
                            }`}
                    >

                        <UserPlus2 className="w-4 h-4" aria-hidden="true" />
                        <span>Create Account</span>

                    </button>

                </div>
                {/* Heading and Subtitle */}
                <div className="space-y-xs">
                    <h1 id="auth-card-heading" className="text-section-heading font-bold text-ink">
                        {isRegister ? "Create your Digi Store Profile" : "Access your Digi store vault"}

                    </h1>
                    <p className="text-supporting text-ink-secondary">
                        {isRegister
                            ? "Set up your account to register devices, and track verified orders."
                            : "Sign in to manage registered devices and verified store orders."}
                    </p>
                </div>
                {bannerError && (
                    <div
                        role="alert"
                        className="p-md rounded-md bg-status-error-bg border border-status-error-border text-status-error-text text-supporting flex items-start gap-sm"
                    >
                        <AlertCircleIcon className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{bannerError}</span>
                    </div>
                )}
                {bannerSuccess && (
                    <div
                        role="status"
                        className="p-md rounded-md bg-status-success-bg border border-status-success-border text-status-success-text text-supporting flex items-start gap-sm"
                    >
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{bannerSuccess}</span>
                    </div>
                )}

                <AuthButton
                    disabled={isSubmitting}
                    onGoogleClick={onGoogleAuth}
                />

                {/* Active form */}
                <div role="tabpanel">
                    {isRegister ? (
                        <SignUp
                            onSuccess={handleAuthSucces}
                            onError={handleAuthError}
                            onSubmittingChange={setIsSubmitting}
                            key="register"
                        />
                    ) : (
                        <Login
                            key="login"
                            onSuccess={handleAuthSucces}
                            onError={handleAuthError}
                            onSubmittingChange={setIsSubmitting}


                        />
                    )}
                </div>

                {/* Form footer */}
                <div className="pt-sm text-center space-y-md">
                    <p className="text-supporting text-ink-secondary">
                        {isRegister ? "Already have an account? " : "New to The Digi Store? "}
                        <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={() => switchMode(isRegister ? "login" : "register")}
                            className="font-semibold text-ink-link hover:underline disabled:opacity-50"
                        >
                            {isRegister ? "Sign in" : "Create your profile"}
                        </button>
                    </p>
                </div>

            </div>

        </section>
    )
}

export default Authcard