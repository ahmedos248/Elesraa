export default function Header({ text, language, menuOpen, setMenuOpen, toggleLanguage, inboxAuthenticated }) {
  const closeMenu = () => setMenuOpen(false);
  const inboxLinkText = inboxAuthenticated ? text.navCompanyInbox : text.navSignIn;

  return (
    <header className="relative z-20 flex h-[100px] items-center justify-between border-b border-line bg-paper/95 px-[5vw] max-[760px]:h-[84px]" id="top">
      <a className="flex items-center gap-3" href="/" aria-label={text.brandLogoAlt}>
        <img className="h-[88px] w-[132px] object-contain max-[760px]:h-[72px] max-[760px]:w-[108px]" src="/assets/elesraa-logo.png" alt={text.brandLogoAlt} />
      </a>
      <button
        className={`menu-button group flex h-11 w-11 flex-col items-end justify-center gap-[7px] border-0 bg-transparent min-[761px]:hidden ${menuOpen ? "open" : ""}`}
        type="button"
        aria-label={text.menuLabel}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(open => !open)}
      >
        <span className="h-px w-6 bg-ink transition-all group-[.open]:translate-y-1 group-[.open]:rotate-45 group-[.open]:w-[22px]"></span>
        <span className="h-px w-[17px] bg-ink transition-all group-[.open]:-translate-y-1 group-[.open]:-rotate-45 group-[.open]:w-[22px]"></span>
      </button>
      <nav
        className={`nav-links flex items-center gap-[34px] text-[13px] font-semibold max-[1000px]:gap-[18px] max-[760px]:absolute max-[760px]:left-0 max-[760px]:right-0 max-[760px]:top-[84px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-6 max-[760px]:border-b max-[760px]:border-line max-[760px]:bg-paper max-[760px]:px-[5vw] max-[760px]:py-7 ${menuOpen ? "max-[760px]:!flex" : "max-[760px]:hidden"}`}
        aria-label={text.mainNavLabel}
      >
        <a className="relative after:absolute after:-bottom-[7px] after:left-0 after:h-px after:w-0 after:bg-brand after:transition-all hover:after:w-full" href="/collections" onClick={closeMenu}>{text.navCollections}</a>
        <a className="relative after:absolute after:-bottom-[7px] after:left-0 after:h-px after:w-0 after:bg-brand after:transition-all hover:after:w-full" href="/about" onClick={closeMenu}>{text.navAbout}</a>
        <a className="relative after:absolute after:-bottom-[7px] after:left-0 after:h-px after:w-0 after:bg-brand after:transition-all hover:after:w-full" href="/contact" onClick={closeMenu}>{text.navContact}</a>
        <a className="relative after:absolute after:-bottom-[7px] after:left-0 after:h-px after:w-0 after:bg-brand after:transition-all hover:after:w-full" href="/inbox" onClick={closeMenu}>{inboxLinkText}</a>
        <button className="lang-toggle cursor-pointer rounded-full border border-line bg-transparent px-4 py-3 text-[11px] font-semibold" type="button" aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"} onClick={toggleLanguage}>
          {language === "en" ? "العربية" : "English"}
        </button>
        <a className="rounded-full border border-brand px-[18px] py-[13px]" href="/contact" onClick={closeMenu}>
          {text.navCatalog} <span className="ms-3">↗</span>
        </a>
      </nav>
    </header>
  );
}
