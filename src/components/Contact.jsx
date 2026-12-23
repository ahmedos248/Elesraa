export default function Contact({ text }) {
  return (
    <section className="flex min-h-[360px] items-center justify-between bg-cream px-[9vw] py-[70px] max-[760px]:min-h-[430px] max-[760px]:flex-col max-[760px]:items-start" id="contact">
      <div>
        <p className="mb-[26px] flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.18em]"><span className="h-px w-[34px] bg-gold"></span><span>{text.contactEyebrow}</span></p>
        <h2 className="m-0 font-serif text-[clamp(44px,5vw,68px)] leading-[1.02] tracking-[-.035em] max-[760px]:text-[44px]">{text.contactTitleOne}<br />{text.contactTitleTwo}</h2>
        <div className="mt-7 space-y-2 text-sm">
          <p><strong>{text.phoneLabel}</strong>: <a className="underline underline-offset-4" href="tel:+201211196168" dir="ltr">01211196168</a> <span>·</span> <a className="underline underline-offset-4" href="tel:+201003485537" dir="ltr">01003485537</a></p>
          <p><strong>{text.faxLabel}</strong>: <span dir="ltr">02 2591 8798</span></p>
          <p><strong>{text.emailLabel}</strong>: <a className="underline underline-offset-4" href="mailto:elisraa_co@yahoo.com" dir="ltr">elisraa_co@yahoo.com</a></p>
          <p><strong>{text.websiteLabel}</strong>: <a className="underline underline-offset-4" href="https://www.elesraaco.yolasite.com" target="_blank" rel="noreferrer">www.elesraaco.yolasite.com</a></p>
          <p><strong>{text.addressLabel}</strong>: <span>{text.companyAddress}</span></p>
        </div>
      </div>
      <a className="flex size-[180px] items-center justify-center gap-[14px] rounded-full bg-brand font-serif text-lg text-white transition-transform hover:rotate-[-5deg] hover:scale-[1.03] max-[760px]:size-[150px] max-[760px]:self-end" href="tel:+201211196168" aria-label={text.callLabel}>
        <span>{text.contactCall}</span><b>↗</b>
      </a>
    </section>
  );
}
