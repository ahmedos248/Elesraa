import { useState } from "react";

const labels = {
  en: {
    eyebrow: "Private workspace",
    title: "Company inbox",
    description: "Recent messages from the Elesraa Yahoo mailbox.",
    accessLabel: "Inbox access token",
    accessPlaceholder: "Enter the token configured for this project",
    connect: "Open inbox",
    connecting: "Connecting…",
    accessHint: "This inbox is private. Your access token is sent only to this project's backend and is not saved in the browser.",
    work: "Work-focused",
    all: "All recent",
    refresh: "Refresh",
    signOut: "Lock inbox",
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
    accessLabel: "رمز الدخول إلى البريد",
    accessPlaceholder: "أدخل الرمز المُعدّ لهذا المشروع",
    connect: "فتح البريد",
    connecting: "جارٍ الاتصال…",
    accessHint: "هذا البريد خاص. يُرسل رمز الدخول إلى خادم المشروع فقط ولا يُحفظ في المتصفح.",
    work: "رسائل العمل",
    all: "كل الرسائل الحديثة",
    refresh: "تحديث",
    signOut: "قفل البريد",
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

function formatDate(value, locale, options) {
  if (!value) return "";

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString(locale, options);
}

export default function Inbox({ language }) {
  const text = labels[language];
  const [tokenInput, setTokenInput] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [selectedUid, setSelectedUid] = useState(null);
  const [filter, setFilter] = useState("work");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const requestInbox = async (token, uid) => {
    const query = uid === undefined ? "" : `?uid=${encodeURIComponent(uid)}`;
    const response = await fetch(`/api/inbox${query}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const result = await response.json();

    if (!response.ok) throw new Error(result.error || text.error);
    return result;
  };

  const connect = async event => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await requestInbox(tokenInput.trim());
      setAccessToken(tokenInput.trim());
      setTokenInput("");
      setMessages(result.messages);
      setSelectedMessage(null);
      setSelectedUid(null);
    } catch (requestError) {
      setError(requestError.message || text.error);
    } finally {
      setLoading(false);
    }
  };

  const refresh = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await requestInbox(accessToken);
      setMessages(result.messages);
      setSelectedMessage(null);
      setSelectedUid(null);
    } catch (requestError) {
      setError(requestError.message || text.error);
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
      const message = await requestInbox(accessToken, uid);
      setSelectedMessage(message);
    } catch (requestError) {
      setError(requestError.message || text.error);
    } finally {
      setLoading(false);
    }
  };

  const lockInbox = () => {
    setAccessToken("");
    setMessages([]);
    setSelectedMessage(null);
    setSelectedUid(null);
    setError("");
  };

  const visibleMessages = filter === "work"
    ? messages.filter(message => !message.isPromotional)
    : messages;
  const dateLocale = language === "ar" ? "ar-EG" : "en";

  return (
    <section className="min-h-[65vh] bg-cream px-[7vw] py-[70px]">
      <div className="mx-auto max-w-6xl">
        <p className="mb-5 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.18em]">
          <span className="h-px w-[34px] bg-gold"></span><span>{text.eyebrow}</span>
        </p>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h1 className="m-0 font-serif text-[clamp(40px,5vw,64px)] leading-tight">{text.title}</h1>
            <p className="mt-3 text-sm text-[#59645b]">{text.description}</p>
          </div>
          {accessToken && (
            <div className="flex gap-2">
              <button className="rounded-sm border border-brand px-4 py-2 text-sm font-semibold" onClick={refresh} disabled={loading}>{text.refresh}</button>
              <button className="rounded-sm bg-brand px-4 py-2 text-sm font-semibold text-white" onClick={lockInbox}>{text.signOut}</button>
            </div>
          )}
        </div>

        {!accessToken ? (
          <form className="max-w-xl rounded-sm border border-line bg-paper p-6" onSubmit={connect}>
            <label className="mb-2 block text-sm font-semibold" htmlFor="inbox-token">{text.accessLabel}</label>
            <div className="flex flex-wrap gap-3">
              <input
                autoComplete="off"
                className="min-w-0 flex-1 rounded-sm border border-line bg-white px-3 py-3 text-sm"
                id="inbox-token"
                onChange={event => setTokenInput(event.target.value)}
                placeholder={text.accessPlaceholder}
                required
                type="password"
                value={tokenInput}
              />
              <button className="rounded-sm bg-brand px-5 py-3 text-sm font-semibold text-white disabled:opacity-60" disabled={loading} type="submit">
                {loading ? text.connecting : text.connect}
              </button>
            </div>
            <p className="mt-3 text-xs leading-6 text-[#59645b]">{text.accessHint}</p>
          </form>
        ) : (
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
                    {messages.length === 0 ? text.noMessages : text.noWork}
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
              ) : selectedUid !== null ? (
                <p className="text-sm text-[#59645b]">{loading ? text.loading : text.selectMessage}</p>
              ) : (
                <p className="text-sm text-[#59645b]">{text.selectMessage}</p>
              )}
              {error && <p className="mt-5 text-sm text-red-700" role="alert">{error}</p>}
            </article>
          </div>
        )}
        {error && !accessToken && <p className="mt-4 text-sm text-red-700" role="alert">{error}</p>}
      </div>
    </section>
  );
}
