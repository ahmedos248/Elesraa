export default function Footer({ text, inboxAuthenticated }) {
  const inboxLinkText = inboxAuthenticated ? text.navCompanyInbox : text.navSignIn;

  return (
    <footer className="border-t border-line bg-paper px-[5vw]">
      <div className="grid grid-cols-[1.4fr_.7fr_1fr] gap-12 py-12 max-[760px]:grid-cols-2 max-[760px]:gap-9 max-[480px]:grid-cols-1">
        <div>
          <a className="flex items-center gap-3" href="/" aria-label={text.brandLogoAlt}>
            <img className="h-[76px] w-[116px] object-contain" src="/assets/elesraa-logo.png" alt={text.brandLogoAlt} />
          </a>
          <p className="mt-3 max-w-[280px] text-xs leading-6 text-[#696d69]">{text.footerDescription}</p>
        </div>
        <div>
          <h2 className="mb-4 mt-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#777d78]">{text.footerNavigation}</h2>
          <nav className="flex flex-col items-start gap-3 text-xs font-semibold" aria-label={text.mainNavLabel}>
            <a className="transition-colors hover:text-brand" href="/">{text.navHome}</a>
            <a className="transition-colors hover:text-brand" href="/collections">{text.navCollections}</a>
            <a className="transition-colors hover:text-brand" href="/about">{text.navAbout}</a>
            <a className="transition-colors hover:text-brand" href="/contact">{text.navContact}</a>
            <a className="transition-colors hover:text-brand" href="/inbox">{inboxLinkText}</a>
          </nav>
        </div>
        <div>
          <h2 className="mb-4 mt-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#777d78]">{text.footerContact}</h2>
          <div className="flex flex-col items-start gap-3 text-xs leading-5">
            <a className="font-semibold transition-colors hover:text-brand" href="tel:+201211196168" dir="ltr">01211196168</a>
            <a className="transition-colors hover:text-brand" href="mailto:elisraa_co@yahoo.com" dir="ltr">elisraa_co@yahoo.com</a>
            <p className="m-0 max-w-[280px] text-[#696d69]">{text.companyAddress}</p>
          </div>
        </div>
      </div>
      <div className="flex min-h-[58px] items-center justify-between border-t border-line text-[10px] text-[#777d78] max-[480px]:min-h-12">
        <span>© {new Date().getFullYear()} {text.footerCompany}</span>
        <a className="transition-colors hover:text-brand" href="https://www.elesraaco.yolasite.com" target="_blank" rel="noreferrer">www.elesraaco.yolasite.com</a>
      </div>
    </footer>
  );
}
