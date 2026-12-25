import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword
} from "firebase/auth";
import { firebaseAuth } from "../lib/firebase";

const labels = {
  en: {
    eyebrow: "Private workspace",
    title: "Company inbox",
    description: "Recent messages from the Elesraa Yahoo mailbox.",
    signInTitle: "Sign in",
    registerTitle: "Register",
    emailLabel: "Email",
    passwordLabel: "Password",
    signIn: "Sign in",
    register: "Create account",
    checking: "Checking your account…",
    submitting: "Please wait…",
    accessHint: "Sign in or create an account to continue.",
    firebaseNotConfigured: "Account sign-in is not configured yet.",
    emailVerificationSent: "Check your email for a verification link, then sign in.",
    emailUnverified: "Verify your email address, then sign out and sign in again.",
    accessDenied: "This account does not have access.",
    authCheckFailed: "Could not verify your account. Please try again later.",
    signInFailed: "Sign in failed. Check your email and password.",
    registerFailed: "Could not create your account. Please try again.",
    invalidEmail: "Enter a valid email address.",
    weakPassword: "Use a stronger password.",
    emailInUse: "An account already exists for this email.",
    invalidCredentials: "Email or password is incorrect.",
    tooManyRequests: "Too many attempts. Please try again later.",
    networkError: "Could not connect. Check your internet connection.",
    work: "Work-focused",
    all: "All recent",
    refresh: "Refresh",
    signOut: "Sign out",
    sessionExpired: "Your sign-in expired. Sign in again to continue.",
    noWork: "No likely work messages in the recent inbox. Check All recent in case a work email was filtered.",
    noMessages: "No recent messages were found.",
    selectMessage: "Select a message to read it.",
    loading: "Loading…",
    noSubject: "(No subject)",
    noBody: "This email has no readable plain-text body.",
    truncated: "Only part of this long message is shown.",
    promotional: "Likely promotion",
    error: "Something went wrong."
  },
  ar: {
    eyebrow: "مساحة عمل خاصة",
    title: "بريد الشركة",
    description: "أحدث الرسائل في بريد الإسراء على Yahoo.",
    signInTitle: "تسجيل الدخول",
    registerTitle: "إنشاء حساب",
    emailLabel: "البريد الإلكتروني",
    passwordLabel: "كلمة المرور",
    signIn: "تسجيل الدخول",
    register: "إنشاء حساب",
    checking: "جارٍ التحقق من حسابك…",
    submitting: "يرجى الانتظار…",
    accessHint: "سجّل الدخول أو أنشئ حسابًا للمتابعة.",
    firebaseNotConfigured: "لم يتم إعداد تسجيل الدخول بعد.",
    emailVerificationSent: "تحقق من بريدك الإلكتروني وافتح رابط التفعيل، ثم سجّل الدخول.",
    emailUnverified: "فعّل بريدك الإلكتروني، ثم سجّل الخروج والدخول مرة أخرى.",
    accessDenied: "لا يمكن لهذا الحساب الوصول إلى هذه الصفحة.",
    authCheckFailed: "تعذر التحقق من حسابك. حاول مرة أخرى لاحقًا.",
    signInFailed: "تعذر تسجيل الدخول. تحقق من البريد الإلكتروني وكلمة المرور.",
    registerFailed: "تعذر إنشاء الحساب. حاول مرة أخرى.",
    invalidEmail: "أدخل بريدًا إلكترونيًا صحيحًا.",
    weakPassword: "اختر كلمة مرور أقوى.",
    emailInUse: "يوجد حساب مسجل بهذا البريد الإلكتروني.",
    invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    tooManyRequests: "محاولات كثيرة. حاول مرة أخرى لاحقًا.",
    networkError: "تعذر الاتصال. تحقق من اتصال الإنترنت.",
    work: "رسائل العمل",
    all: "كل الرسائل الحديثة",
    refresh: "تحديث",
    signOut: "تسجيل الخروج",
    sessionExpired: "انتهت صلاحية تسجيل الدخول. سجّل الدخول مرة أخرى للمتابعة.",
    noWork: "لا توجد رسائل عمل محتملة ضمن الرسائل الحديثة. راجع كل الرسائل تحسبًا لتصفية رسالة عمل.",
    noMessages: "لم يتم العثور على رسائل حديثة.",
    selectMessage: "اختر رسالة لقراءتها.",
    loading: "جارٍ التحميل…",
    noSubject: "(بلا موضوع)",
    noBody: "لا يحتوي هذا البريد على نص عادي قابل للعرض.",
    truncated: "يظهر جزء من هذه الرسالة الطويلة فقط.",
    promotional: "ترويجية على الأرجح",
    error: "حدث خطأ."
  }
};

async function requestInbox(uid, user, signal, fallbackError) {
  if (!user) throw new Error(fallbackError);

  const idToken = await user.getIdToken();
  const query = uid === undefined ? "" : `?uid=${encodeURIComponent(uid)}`;
  const response = await fetch(`/api/inbox${query}`, {
    headers: { Authorization: `Bearer ${idToken}` },
    cache: "no-store",
    signal
  });
  const result = await response.json();

  if (!response.ok) {
    const error = new Error(result.error || fallbackError);
    error.status = response.status;
    throw error;
  }
  return result;
}

function getAuthenticationError(error, text, mode) {
  const messages = {
    "auth/email-already-in-use": text.emailInUse,
    "auth/invalid-email": text.invalidEmail,
    "auth/weak-password": text.weakPassword,
    "auth/invalid-credential": text.invalidCredentials,
    "auth/user-not-found": text.invalidCredentials,
    "auth/wrong-password": text.invalidCredentials,
    "auth/too-many-requests": text.tooManyRequests,
    "auth/network-request-failed": text.networkError
  };

  return messages[error.code] || (mode === "register" ? text.registerFailed : text.signInFailed);
}

function formatDate(value, locale, options) {
  if (!value) return "";

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString(locale, options);
}

export default function Inbox({ language, authState, onSignOut }) {
  const text = labels[language];
  const [authMode, setAuthMode] = useState("signIn");
  const [formEmail, setFormEmail] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [selectedUid, setSelectedUid] = useState(null);
  const [filter, setFilter] = useState("work");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authState.status === "authorized") return;
    setMessages([]);
    setSelectedMessage(null);
    setSelectedUid(null);
  }, [authState.status]);

  useEffect(() => {
    if (authState.status !== "authorized" || !authState.user) return undefined;

    const controller = new AbortController();
    let active = true;
    setLoading(true);
    setError("");

    requestInbox(undefined, authState.user, controller.signal, text.error)
      .then(result => {
        if (active) setMessages(result.messages);
      })
      .catch(async requestError => {
        if (!active || requestError.name === "AbortError") return;

        if (requestError.status === 401 || requestError.status === 403) {
          setMessages([]);
          setSelectedMessage(null);
          setSelectedUid(null);
          try {
            await onSignOut();
          } catch (signOutError) {
            setError(signOutError.message || text.error);
            return;
          }
          setError(requestError.status === 403 ? text.accessDenied : text.sessionExpired);
        } else {
          setError(requestError.message || text.error);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [authState.status, authState.user, onSignOut, text.error]);

  const submitAuthentication = async event => {
    event.preventDefault();
    setAuthLoading(true);
    setError("");
    setNotice("");

    try {
      if (!firebaseAuth) throw new Error(text.firebaseNotConfigured);
      const normalizedEmail = formEmail.trim();

      if (authMode === "register") {
        const credential = await createUserWithEmailAndPassword(firebaseAuth, normalizedEmail, formPassword);
        let verificationError;
        try {
          await sendEmailVerification(credential.user);
        } catch (requestError) {
          verificationError = requestError;
        }
        await onSignOut();
        if (verificationError) throw verificationError;

        setAuthMode("signIn");
        setFormPassword("");
        setNotice(text.emailVerificationSent);
      } else {
        await signInWithEmailAndPassword(firebaseAuth, normalizedEmail, formPassword);
        setFormPassword("");
      }
    } catch (authError) {
      setError(authError.message === text.firebaseNotConfigured
        ? text.firebaseNotConfigured
        : getAuthenticationError(authError, text, authMode));
    } finally {
      setAuthLoading(false);
    }
  };

  const setAuthenticationMode = mode => {
    setAuthMode(mode);
    setError("");
    setNotice("");
  };

  const refresh = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await requestInbox(undefined, authState.user, undefined, text.error);
      setMessages(result.messages);
      setSelectedMessage(null);
      setSelectedUid(null);
    } catch (requestError) {
      if (requestError.status === 401 || requestError.status === 403) {
        setMessages([]);
        setSelectedMessage(null);
        setSelectedUid(null);
        try {
          await onSignOut();
          setError(requestError.status === 403 ? text.accessDenied : text.sessionExpired);
        } catch (signOutError) {
          setError(signOutError.message || text.error);
        }
      } else {
        setError(requestError.message || text.error);
      }
    } finally {
      setLoading(false);
    }
  };

  const openMessage = async uid => {
    setSelectedUid(uid);
    setSelectedMessage(null);
    setError("");
    setLoading(true);

    try {
      const message = await requestInbox(uid, authState.user, undefined, text.error);
      setSelectedMessage(message);
    } catch (requestError) {
      if (requestError.status === 401 || requestError.status === 403) {
        setMessages([]);
        setSelectedMessage(null);
        setSelectedUid(null);
        try {
          await onSignOut();
          setError(requestError.status === 403 ? text.accessDenied : text.sessionExpired);
        } catch (signOutError) {
          setError(signOutError.message || text.error);
        }
      } else {
        setError(requestError.message || text.error);
      }
    } finally {
      setLoading(false);
    }
  };

  const lockInbox = async () => {
    setLoading(true);
    setError("");
    let signOutError = "";

    try {
      if (authState.user && firebaseAuth) {
        const idToken = await authState.user.getIdToken();
        const response = await fetch("/api/auth/logout", {
          method: "POST",
          headers: { Authorization: `Bearer ${idToken}` },
          cache: "no-store"
        });
        if (!response.ok) {
          const result = await response.json();
          throw new Error(result.error || text.error);
        }
      }
    } catch (requestError) {
      signOutError = requestError.message || text.error;
    }

    try {
      await onSignOut();
    } catch (requestError) {
      signOutError = requestError.message || text.error;
    }

    setMessages([]);
    setSelectedMessage(null);
    setSelectedUid(null);
    setError(signOutError);
    setLoading(false);
  };

  const visibleMessages = filter === "work"
    ? messages.filter(message => !message.isPromotional)
    : messages;
  const dateLocale = language === "ar" ? "ar-EG" : "en";
  const canAccessInbox = authState.status === "authorized";

  return (
    <section className="min-h-[65vh] bg-cream px-[7vw] py-[70px]">
      <div className="mx-auto max-w-6xl">
        {canAccessInbox ? (
          <>
            <p className="mb-5 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.18em]">
              <span className="h-px w-[34px] bg-gold"></span><span>{text.eyebrow}</span>
            </p>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <div>
                <h1 className="m-0 font-serif text-[clamp(40px,5vw,64px)] leading-tight">{text.title}</h1>
                <p className="mt-3 text-sm text-[#59645b]">{text.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs text-[#59645b]">{authState.user.email}</span>
                <button className="rounded-sm border border-brand px-4 py-2 text-sm font-semibold" onClick={refresh} disabled={loading}>{text.refresh}</button>
                <button className="rounded-sm bg-brand px-4 py-2 text-sm font-semibold text-white" onClick={lockInbox} disabled={loading}>{text.signOut}</button>
              </div>
            </div>
            <div className="grid min-h-[440px] overflow-hidden rounded-sm border border-line bg-paper md:grid-cols-[minmax(260px,0.8fr)_minmax(0,1.4fr)]">
              <div className="border-b border-line md:border-b-0 md:border-e">
                <div className="flex flex-wrap gap-2 border-b border-line p-4">
                  <button className={`rounded-full px-3 py-2 text-xs font-semibold ${filter === "work" ? "bg-brand text-white" : "bg-cream"}`} onClick={() => setFilter("work")}>
                    {text.work}
                  </button>
                  <button className={`rounded-full px-3 py-2 text-xs font-semibold ${filter === "all" ? "bg-brand text-white" : "bg-cream"}`} onClick={() => setFilter("all")}>
                    {text.all} ({messages.length})
                  </button>
                </div>
                <ul className="m-0 max-h-[560px] list-none overflow-y-auto p-0">
                  {visibleMessages.map(message => (
                    <li key={message.uid}>
                      <button
                        aria-current={selectedUid === message.uid ? "true" : undefined}
                        className={`w-full border-b border-line p-4 text-start transition-colors hover:bg-cream ${selectedUid === message.uid ? "bg-cream" : ""}`}
                        onClick={() => openMessage(message.uid)}
                      >
                        <span className="flex items-start justify-between gap-3">
                          <span className={`truncate text-sm ${message.seen ? "font-medium" : "font-bold"}`}>{message.from || "—"}</span>
                          <time className="shrink-0 text-[10px] text-[#59645b]" dateTime={message.date || undefined}>{formatDate(message.date, dateLocale, { dateStyle: "short" })}</time>
                        </span>
                        <span className="mt-1 block truncate text-xs text-[#59645b]">{message.subject || text.noSubject}</span>
                        {message.isPromotional && <span className="mt-2 inline-block rounded-full bg-cream px-2 py-1 text-[10px]">{text.promotional}</span>}
                      </button>
                    </li>
                  ))}
                  {visibleMessages.length === 0 && (
                    <li className="p-5 text-sm leading-6 text-[#59645b]">
                      {loading ? text.loading : messages.length === 0 ? text.noMessages : text.noWork}
                    </li>
                  )}
                </ul>
              </div>
              <article className="min-w-0 p-6 md:p-8">
                {selectedMessage ? (
                  <>
                    <p className="text-xs text-[#59645b]">{selectedMessage.from}</p>
                    <h2 className="mb-2 mt-2 break-words font-serif text-2xl">{selectedMessage.subject || text.noSubject}</h2>
                    <time className="text-xs text-[#59645b]" dateTime={selectedMessage.date || undefined}>
                      {formatDate(selectedMessage.date, dateLocale, { dateStyle: "medium", timeStyle: "short" })}
                    </time>
                    <div className="my-6 h-px bg-line"></div>
                    <div className="whitespace-pre-wrap break-words text-sm leading-7">
                      {selectedMessage.body || text.noBody}
                    </div>
                    {selectedMessage.isTruncated && <p className="mt-5 text-xs text-[#59645b]">{text.truncated}</p>}
                  </>
                ) : loading ? (
                  <p className="text-sm text-[#59645b]" role="status">{text.loading}</p>
                ) : (
                  <p className="text-sm text-[#59645b]">{text.selectMessage}</p>
                )}
              </article>
            </div>
          </>
        ) : (
          <div className="max-w-xl">
            <h1 className="mb-6 font-serif text-[clamp(40px,5vw,64px)] leading-tight">
              {(authState.status === "signed-out" || authState.status === "unconfigured") && authMode === "register"
                ? text.registerTitle
                : text.signInTitle}
            </h1>
            <div className="rounded-sm border border-line bg-paper p-6">
              {authState.status === "signed-out" || authState.status === "unconfigured" ? (
                <>
                  <p className="mb-5 text-xs leading-6 text-[#59645b]">{text.accessHint}</p>
                  {authState.status === "unconfigured" && (
                    <p className="mb-5 text-sm text-red-700" role="status">{text.firebaseNotConfigured}</p>
                  )}
                  <div className="mb-5 flex gap-2" role="group" aria-label={text.signInTitle}>
                    <button
                      aria-pressed={authMode === "signIn"}
                      className={`rounded-full px-3 py-2 text-xs font-semibold ${authMode === "signIn" ? "bg-brand text-white" : "bg-cream"}`}
                      onClick={() => setAuthenticationMode("signIn")}
                      type="button"
                    >
                      {text.signIn}
                    </button>
                    <button
                      aria-pressed={authMode === "register"}
                      className={`rounded-full px-3 py-2 text-xs font-semibold ${authMode === "register" ? "bg-brand text-white" : "bg-cream"}`}
                      onClick={() => setAuthenticationMode("register")}
                      type="button"
                    >
                      {text.registerTitle}
                    </button>
                  </div>
                  {notice && <p className="mb-4 text-sm text-[#59645b]" role="status">{notice}</p>}
                  <form className="space-y-4" onSubmit={submitAuthentication}>
                    <div>
                      <label className="mb-2 block text-sm font-semibold" htmlFor="account-email">{text.emailLabel}</label>
                      <input
                        autoComplete="email"
                        className="w-full rounded-sm border border-line bg-white px-3 py-3 text-sm"
                        id="account-email"
                        onChange={event => setFormEmail(event.target.value)}
                        required
                        type="email"
                        value={formEmail}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold" htmlFor="account-password">{text.passwordLabel}</label>
                      <input
                        autoComplete={authMode === "register" ? "new-password" : "current-password"}
                        className="w-full rounded-sm border border-line bg-white px-3 py-3 text-sm"
                        id="account-password"
                        minLength={authMode === "register" ? 6 : undefined}
                        onChange={event => setFormPassword(event.target.value)}
                        required
                        type="password"
                        value={formPassword}
                      />
                    </div>
                    <button className="w-full rounded-sm bg-brand px-5 py-3 text-sm font-semibold text-white disabled:opacity-60" disabled={!firebaseAuth || authLoading} type="submit">
                      {authLoading ? text.submitting : authMode === "register" ? text.register : text.signIn}
                    </button>
                  </form>
                </>
              ) : authState.status === "checking" ? (
                <p className="text-sm text-[#59645b]" role="status">{text.checking}</p>
              ) : authState.status === "denied" ? (
                <>
                  <p className="text-sm leading-6 text-[#59645b]">
                    {authState.reason === "email-unverified" ? text.emailUnverified : text.accessDenied}
                  </p>
                  <button className="mt-4 rounded-sm bg-brand px-5 py-3 text-sm font-semibold text-white" onClick={lockInbox} disabled={loading} type="button">
                    {text.signOut}
                  </button>
                </>
              ) : authState.status === "error" && authState.user ? (
                <>
                  <p className="text-sm leading-6 text-[#59645b]">{text.authCheckFailed}</p>
                  <button className="mt-4 rounded-sm bg-brand px-5 py-3 text-sm font-semibold text-white" onClick={lockInbox} disabled={loading} type="button">
                    {text.signOut}
                  </button>
                </>
              ) : (
                <p className="text-sm leading-6 text-[#59645b]">{text.authCheckFailed}</p>
              )}
            </div>
          </div>
        )}
        {error && <p className="mt-5 text-sm text-red-700" role="alert">{error}</p>}
      </div>
    </section>
  );
}
