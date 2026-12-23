import { useEffect, useRef, useState } from "react";

const linens = [
  ["linen-01.jpeg", "Textile Fabric Swatches", "عينات أقمشة", "linen"],
  ["linen-02.jpeg", "Colored Napkin Collection", "مجموعة مناديل ملونة", "linen"],
  ["linen-03.jpeg", "Guestroom Uniform 8032", "زي غرف الضيوف 8032", "hospitality"],
  ["linen-04.jpeg", "Housekeeping Uniform 8033", "زي التدبير الفندقي 8033", "hospitality"],
  ["linen-05.jpeg", "Front Desk Uniform 8034", "زي الاستقبال 8034", "hospitality"],
  ["linen-06.jpeg", "Service Team Uniform 8035", "زي فريق الخدمة 8035", "hospitality"],
  ["linen-07.jpeg", "Dining Service Uniform 8036", "زي خدمة الطعام 8036", "hospitality"],
  ["linen-08.jpeg", "Reception Collection 8031", "مجموعة الاستقبال 8031", "hospitality"],
  ["linen-09.jpeg", "Waitstaff Collection", "مجموعة زي طاقم الخدمة", "hospitality"],
  ["linen-10.jpeg", "Culinary Attire", "ملابس الطهاة", "chef"],
  ["linen-11.jpeg", "Chef Jacket Selection", "تشكيلة سترات الطهاة", "chef"],
  ["linen-12.jpeg", "Professional Kitchenwear", "ملابس مطبخ احترافية", "chef"],
  ["linen-13.jpeg", "Housekeeping Apparel", "ملابس التدبير الفندقي", "hospitality"],
  ["linen-14.jpeg", "Restaurant Staff Wear", "زي فريق المطعم", "hospitality"],
  ["linen-15.jpeg", "Team Uniform Series", "مجموعة أزياء الفرق", "hospitality"],
  ["linen-16.jpeg", "Classic Service Collection", "مجموعة الخدمة الكلاسيكية", "hospitality"]
];

const uniforms = [
  ["uniform-01.jpeg", "Hospitality Shirt Series", "قمصان الضيافة", "hospitality"],
  ["uniform-02.jpeg", "Executive Chef Jacket", "سترة طاهٍ تنفيذية", "chef"],
  ["uniform-03.jpeg", "Chef Collection 8038", "مجموعة الطهاة 8038", "chef"],
  ["uniform-04.jpeg", "Kitchen Uniform 8039", "زي المطبخ 8039", "chef"],
  ["uniform-05.jpeg", "Culinary Team 8040", "زي فريق الطهي 8040", "chef"],
  ["uniform-06.jpeg", "Front of House 8041", "زي فريق الاستقبال 8041", "hospitality"],
  ["uniform-07.jpeg", "Chef Attire 8042", "ملابس الطهاة 8042", "chef"],
  ["uniform-08.jpeg", "Industrial Workwear 9001", "ملابس صناعية 9001", "workwear"],
  ["uniform-09.jpeg", "Corporate Work Jacket", "سترة عمل مهنية", "workwear"],
  ["uniform-10.jpeg", "Technical Uniform 9007", "زي فني 9007", "workwear"],
  ["uniform-11.jpeg", "Reflective Safety Jacket", "سترة سلامة عاكسة", "workwear"]
];

const galleryItems = [
  ...linens.map(([file, ...details]) => [`linens/${file}`, ...details]),
  ...uniforms.map(([file, ...details]) => [`uniforms/${file}`, ...details])
];

const categoryNames = {
  en: {
    linen: "Home & Linen",
    hospitality: "Hospitality",
    workwear: "Workwear",
    chef: "Chef & Kitchen"
  },
  ar: {
    linen: "مفروشات وبياضات",
    hospitality: "الضيافة",
    workwear: "ملابس العمل",
    chef: "الطهاة والمطبخ"
  }
};

const filters = [
  ["all", "filterAll"],
  ["linen", "filterLinen"],
  ["hospitality", "filterHospitality"],
  ["workwear", "filterWorkwear"],
  ["chef", "filterChef"]
];

const copy = {
  en: {
    pageTitle: "Elesraa | Home & Hotel Furnishings",
    pageDescription: "Elesraa Company — home furnishings, hotel supplies and professional uniforms.",
    brandLogoAlt: "Elesraa Company — home and hotel furnishings",
    footerCompany: "Elesraa Company",
    navCollections: "Collections",
    navAbout: "About",
    navContact: "Contact",
    navCatalog: "Request catalog",
    menuLabel: "Open menu",
    mainNavLabel: "Main navigation",
    heroEyebrow: "Made for exceptional hospitality",
    heroTitleOne: "Comfort, style",
    heroTitleTwo: "and distinction.",
    heroDescription: "Elevating hotels and homes with considered furnishings, refined linens and professional uniforms.",
    heroCta: "Explore collections",
    heroContact: "Speak with our team",
    heroImagesLabel: "Featured Elesraa furnishings and uniforms",
    heroFabricAlt: "Textile fabric swatches",
    heroChefAlt: "Professional chef uniform",
    heroSafetyAlt: "Reflective safety workwear",
    productStyles: "Product styles",
    highlightsLabel: "Company highlights",
    statUniforms: "Hotel & staff uniforms",
    statLinens: "Bedding & bath linens",
    statFabric: "TC 200–400 fabrics",
    statExports: "Export markets",
    portfolioEyebrow: "Our portfolio",
    portfolioTitleOne: "Designed for every",
    portfolioTitleTwo: "professional setting.",
    portfolioDescription: "From welcoming guests to supporting every team member, our collections bring coordinated quality to the complete hospitality experience.",
    filterLabel: "Filter portfolio",
    filterAll: "All",
    filterLinen: "Home & Linen",
    filterHospitality: "Hospitality",
    filterWorkwear: "Workwear",
    filterChef: "Chef & Kitchen",
    capabilitiesEyebrow: "Capabilities & reach",
    capabilitiesTitleOne: "Made for hospitality.",
    capabilitiesTitleTwo: "Finished your way.",
    capabilitiesDescription: "The company specializes in hotel supplies and uniform production, with custom logo work for hotels, resorts and sports clubs.",
    capUniformTitle: "Uniform production",
    capUniformDescription: "Reception and management uniforms; gabardine trousers, shirts and ties; agricultural and cleaning-team uniforms.",
    capBeddingTitle: "Bedding & table linen",
    capBeddingDescription: "Bed sheets, pillowcases and duvet covers in TC 200–400 fabrics, alongside tablecloths and napkins.",
    capBathTitle: "Bath & guest supplies",
    capBathDescription: "Towels, bath sheets, floor mats, bathrobes and slippers, made to requested sizes, weights, colors and yarns.",
    capBrandingTitle: "Custom branding",
    capBrandingDescription: "Logo engraving and embroidery for hotels, resorts and sports clubs.",
    capCottonTitle: "Egyptian cotton",
    capCottonDescription: "The company profile states all products are 100% Egyptian cotton.",
    capMarketsTitle: "Markets",
    capMarketsDescription: "Local market and exports to Europe, Asia, Africa and the Gulf.",
    aboutImageAlt: "Chef wearing a professional kitchen uniform",
    aboutEyebrow: "About Elesraa",
    aboutTitleOne: "One partner.",
    aboutTitleTwo: "Every detail.",
    aboutDescription: "Elesraa supplies hospitality uniforms and furnishings for local and international markets, with custom sizing and finishing to suit each client.",
    aboutUniforms: "Uniforms for reception, management, agricultural and cleaning teams",
    aboutLinens: "Bedding, towels, bath pieces, and table and banquet linens",
    aboutBranding: "Custom logo design, printing and embroidery",
    aboutCta: "Build your order",
    contactEyebrow: "Start a project",
    contactTitleOne: "Let’s furnish your next",
    contactTitleTwo: "exceptional space.",
    phoneLabel: "Phone",
    faxLabel: "Fax",
    emailLabel: "Email",
    websiteLabel: "Website",
    addressLabel: "Address",
    companyAddress: "22 Sheikh Abdel Latif St., Al-Mabida, El-Gamalia, Cairo, Egypt",
    contactCall: "Call us",
    callLabel: "Call Elesraa",
    lightboxClose: "Close"
  },
  ar: {
    pageTitle: "الإسراء | المفروشات المنزلية والفندقية",
    pageDescription: "شركة الإسراء للمفروشات المنزلية والفندقية ومستلزمات الفنادق واليونيفورم.",
    brandLogoAlt: "شركة الإسراء للمفروشات المنزلية والفندقية",
    footerCompany: "شركة الإسراء",
    navCollections: "المجموعات",
    navAbout: "من نحن",
    navContact: "تواصل معنا",
    navCatalog: "اطلب الكتالوج",
    menuLabel: "فتح القائمة",
    mainNavLabel: "القائمة الرئيسية",
    heroEyebrow: "تفاصيل تصنع ضيافة استثنائية",
    heroTitleOne: "راحة وأناقة",
    heroTitleTwo: "تليق بضيوفك.",
    heroDescription: "نرتقي بتجربة الفنادق والمنازل عبر المفروشات المختارة والبياضات الراقية والزيّ المهني.",
    heroCta: "استكشف المجموعات",
    heroContact: "تحدث مع فريقنا",
    heroImagesLabel: "مختارات من مفروشات وأزياء الإسراء",
    heroFabricAlt: "عينات من الأقمشة",
    heroChefAlt: "زيّ طاهٍ محترف",
    heroSafetyAlt: "ملابس عمل عاكسة للسلامة",
    productStyles: "تصميم ومنتج",
    highlightsLabel: "نبذة عن الشركة",
    statUniforms: "أزياء الفنادق والفرق",
    statLinens: "مفروشات وبياضات الحمام",
    statFabric: "أقمشة TC من 200 إلى 400",
    statExports: "أسواق التصدير",
    portfolioEyebrow: "مجموعتنا",
    portfolioTitleOne: "مصمّمة لكل",
    portfolioTitleTwo: "بيئة مهنية.",
    portfolioDescription: "من استقبال الضيوف إلى تجهيز فرق العمل، تجمع مجموعاتنا بين الجودة والتناسق لتلبية احتياجات قطاع الضيافة.",
    filterLabel: "تصفية المجموعة",
    filterAll: "الكل",
    filterLinen: "مفروشات وبياضات",
    filterHospitality: "الضيافة",
    filterWorkwear: "ملابس العمل",
    filterChef: "الطهاة والمطبخ",
    capabilitiesEyebrow: "قدراتنا وانتشارنا",
    capabilitiesTitleOne: "صناعة تلبي احتياجات الضيافة.",
    capabilitiesTitleTwo: "وتشطيب حسب الطلب.",
    capabilitiesDescription: "تتخصص الشركة في إنتاج مستلزمات الفنادق واليونيفورم، وتوفر تصميم شعارات مخصصة للفنادق والمنتجعات والأندية الرياضية.",
    capUniformTitle: "إنتاج اليونيفورم",
    capUniformDescription: "أزياء الاستقبال والإدارة؛ وبناطيل الجبردين والقمصان وربطات العنق؛ وأزياء الفرق الزراعية وعمال النظافة.",
    capBeddingTitle: "مفروشات الأسرّة والموائد",
    capBeddingDescription: "ملايات وأكياس مخدات وأكياس لحاف بأقمشة من TC 200 إلى TC 400، إضافة إلى مفارش السفرة والمناديل.",
    capBathTitle: "مستلزمات الحمام والضيوف",
    capBathDescription: "فوط وبشاكير ودواسات وبرانس وشباشب، بمقاسات وأوزان وألوان وخيوط حسب طلب العميل.",
    capBrandingTitle: "هوية مخصصة",
    capBrandingDescription: "تنفيذ الشعارات بالحفر أو التطريز للفنادق والمنتجعات والأندية الرياضية.",
    capCottonTitle: "القطن المصري",
    capCottonDescription: "يذكر ملف الشركة أن جميع منتجاتها من القطن المصري بنسبة 100٪.",
    capMarketsTitle: "الأسواق",
    capMarketsDescription: "السوق المحلي وأسواق التصدير في أوروبا وآسيا وأفريقيا والخليج.",
    aboutImageAlt: "طاهٍ يرتدي زيّ مطبخ مهني",
    aboutEyebrow: "عن شركة الإسراء",
    aboutTitleOne: "شريك واحد.",
    aboutTitleTwo: "كل التفاصيل.",
    aboutDescription: "توفر شركة الإسراء اليونيفورم والمفروشات الفندقية للسوق المحلي والأسواق الدولية، مع تنفيذ المقاسات والتشطيبات وفق احتياج العميل.",
    aboutUniforms: "أزياء الاستقبال والإدارة والفرق الزراعية وعمال النظافة",
    aboutLinens: "ملايات وأغطية أسرّة ومناشف وبرانس وشباشب ومفارش موائد وولائم",
    aboutBranding: "تصميم الشعارات وطباعتها أو تطريزها حسب الطلب",
    aboutCta: "جهّز طلبك",
    contactEyebrow: "ابدأ مشروعك",
    contactTitleOne: "لنجهّز مساحتك",
    contactTitleTwo: "بتفاصيل استثنائية.",
    phoneLabel: "الموبايل",
    faxLabel: "فاكس",
    emailLabel: "البريد الإلكتروني",
    websiteLabel: "الموقع الإلكتروني",
    addressLabel: "العنوان",
    companyAddress: "٢٢ شارع الشيخ عبد اللطيف، المبيضة، الجمالية، القاهرة",
    contactCall: "اتصل بنا",
    callLabel: "اتصل بشركة الإسراء",
    lightboxClose: "إغلاق"
  }
};

function App() {
  const [language, setLanguage] = useState("en");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const dialogRef = useRef(null);
  const text = copy[language];
  const visibleItems = galleryItems
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => selectedCategory === "all" || item[3] === selectedCategory);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = text.pageTitle;
    document.querySelector('meta[name="description"]').content = text.pageDescription;
  }, [language, text]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (lightboxItem && !dialog.open) dialog.showModal();
    if (!lightboxItem && dialog.open) dialog.close();
  }, [lightboxItem]);

  const toggleLanguage = () => setLanguage(current => current === "en" ? "ar" : "en");

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="m-0 bg-paper font-sans text-ink">
      <header className="relative z-20 flex h-[100px] items-center justify-between border-b border-line bg-paper/95 px-[5vw] max-[760px]:h-[84px]" id="top">
        <a className="flex items-center gap-3" href="#top" aria-label={text.brandLogoAlt}>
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
          <a className="relative after:absolute after:-bottom-[7px] after:left-0 after:h-px after:w-0 after:bg-brand after:transition-all hover:after:w-full" href="#collections" onClick={closeMenu}>{text.navCollections}</a>
          <a className="relative after:absolute after:-bottom-[7px] after:left-0 after:h-px after:w-0 after:bg-brand after:transition-all hover:after:w-full" href="#about" onClick={closeMenu}>{text.navAbout}</a>
          <a className="relative after:absolute after:-bottom-[7px] after:left-0 after:h-px after:w-0 after:bg-brand after:transition-all hover:after:w-full" href="#contact" onClick={closeMenu}>{text.navContact}</a>
          <button className="lang-toggle cursor-pointer rounded-full border border-line bg-transparent px-4 py-3 text-[11px] font-semibold" type="button" aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"} onClick={toggleLanguage}>
            {language === "en" ? "العربية" : "English"}
          </button>
          <a className="rounded-full border border-brand px-[18px] py-[13px] max-[760px]:px-[18px]" href="#contact" onClick={closeMenu}>
            {text.navCatalog} <span className="ms-3">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="grid min-h-[660px] grid-cols-[47%_53%] overflow-hidden bg-cream max-[1000px]:grid-cols-2 max-[760px]:grid-cols-1">
          <div className="flex flex-col justify-center py-[104px] pl-[9vw] pr-[4vw] max-[1000px]:pl-[6vw] max-[760px]:min-h-[490px] max-[760px]:px-[7vw] max-[760px]:py-[70px] max-[480px]:min-h-[520px]">
            <p className="mb-[26px] flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.18em]"><span className="h-px w-[34px] bg-gold"></span><span>{text.heroEyebrow}</span></p>
            <h1 className="m-0 font-serif text-[clamp(60px,6.3vw,92px)] leading-[.91] tracking-[-.055em] max-[760px]:text-[58px]">
              {text.heroTitleOne}<br /><em className="text-[#788177]">{text.heroTitleTwo}</em>
            </h1>
            <p className="my-8 mb-9 max-w-[470px] text-[15px] leading-[1.75] text-[#5d645f]">{text.heroDescription}</p>
            <div className="flex items-center gap-7 max-[480px]:flex-col max-[480px]:items-start max-[480px]:gap-[18px]">
              <a className="inline-flex h-[52px] items-center justify-center rounded-sm bg-brand px-[22px] text-xs font-bold text-white" href="#collections">
                {text.heroCta}<span className="ms-7 text-base">↗</span>
              </a>
              <a className="border-b border-[#aaa] pb-[5px] text-xs font-bold" href="#contact">{text.heroContact}<span className="ms-2">→</span></a>
            </div>
          </div>
          <div className="relative min-h-[660px] max-[760px]:min-h-[500px] max-[480px]:min-h-[430px]" aria-label={text.heroImagesLabel}>
            <div className="absolute bottom-0 left-[3%] right-[28%] top-0 overflow-hidden bg-[#ddd]">
              <img className="h-full w-full object-cover object-[52%_center] transition-transform duration-[800ms] hover:scale-[1.025]" src="/assets/linens/linen-01.jpeg" alt={text.heroFabricAlt} />
            </div>
            <div className="absolute right-[4%] top-[7%] h-[41%] w-[27%] overflow-hidden bg-[#ddd] max-[760px]:right-[3%] max-[760px]:w-1/4">
              <img className="h-full w-full object-cover object-[center_18%] transition-transform duration-[800ms] hover:scale-[1.025]" src="/assets/uniforms/uniform-01.jpeg" alt={text.heroChefAlt} />
            </div>
            <div className="absolute bottom-[7%] right-[4%] h-[41%] w-[27%] overflow-hidden bg-[#ddd] max-[760px]:right-[3%] max-[760px]:w-1/4">
              <img className="h-full w-full object-cover transition-transform duration-[800ms] hover:scale-[1.025]" src="/assets/uniforms/uniform-07.jpeg" alt={text.heroSafetyAlt} />
            </div>
            <div className="absolute bottom-[7%] right-[21.5%] z-[3] flex size-28 flex-col items-center justify-center rounded-full border border-line bg-paper shadow-[0_12px_35px_rgba(25,33,29,.08)] max-[760px]:right-[21%] max-[760px]:size-24">
              <strong className="font-serif text-[28px]">27+</strong><span className="mt-1 text-[8px] uppercase tracking-[.12em]">{text.productStyles}</span>
            </div>
          </div>
        </section>

        <section className="grid min-h-[118px] grid-cols-4 border-b border-line bg-paper px-[5vw] max-[760px]:grid-cols-2 max-[760px]:px-0" aria-label={text.highlightsLabel}>
          <div className="flex items-center gap-[14px] border-r border-line px-[2vw] last:border-r-0 max-[760px]:min-h-[86px] max-[760px]:border-b"><strong className="font-serif text-[22px] text-gold max-[480px]:text-lg">01</strong><span className="max-w-[150px] text-[11px] font-semibold leading-[1.5] max-[480px]:text-[9px]">{text.statUniforms}</span></div>
          <div className="flex items-center gap-[14px] border-r border-line px-[2vw] last:border-r-0 max-[760px]:min-h-[86px] max-[760px]:border-b"><strong className="font-serif text-[22px] text-gold max-[480px]:text-lg">02</strong><span className="max-w-[150px] text-[11px] font-semibold leading-[1.5] max-[480px]:text-[9px]">{text.statLinens}</span></div>
          <div className="flex items-center gap-[14px] border-r border-line px-[2vw] last:border-r-0 max-[760px]:min-h-[86px] max-[760px]:border-b"><strong className="font-serif text-[22px] text-gold max-[480px]:text-lg">03</strong><span className="max-w-[150px] text-[11px] font-semibold leading-[1.5] max-[480px]:text-[9px]">{text.statFabric}</span></div>
          <div className="flex items-center gap-[14px] border-r border-line px-[2vw] last:border-r-0 max-[760px]:min-h-[86px] max-[760px]:border-b"><strong className="font-serif text-[22px] text-gold max-[480px]:text-lg">04</strong><span className="max-w-[150px] text-[11px] font-semibold leading-[1.5] max-[480px]:text-[9px]">{text.statExports}</span></div>
        </section>

        <section className="px-[5vw] py-[110px] pb-[120px] max-[760px]:py-[75px]" id="collections">
          <div className="mb-12 grid grid-cols-[1fr_380px] items-end max-[760px]:grid-cols-1 max-[760px]:gap-[22px]">
            <div>
              <p className="mb-[26px] flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.18em]"><span className="h-px w-[34px] bg-gold"></span><span>{text.portfolioEyebrow}</span></p>
              <h2 className="m-0 font-serif text-[clamp(44px,5vw,68px)] leading-[1.02] tracking-[-.035em] max-[760px]:text-[44px]">{text.portfolioTitleOne}<br />{text.portfolioTitleTwo}</h2>
            </div>
            <p className="mb-2 text-sm leading-[1.75] text-[#696d69] max-[760px]:max-w-[520px]">{text.portfolioDescription}</p>
          </div>

          <div className="mb-6 flex gap-2 overflow-x-auto" role="tablist" aria-label={text.filterLabel}>
            {filters.map(([category, label]) => {
              const selected = selectedCategory === category;
              return (
                <button
                  className={`filter min-h-10 shrink-0 cursor-pointer rounded-full border px-[17px] text-[11px] font-semibold ${selected ? "border-brand bg-brand text-white" : "border-line bg-transparent"}`}
                  type="button"
                  key={category}
                  data-filter={category}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedCategory(category)}
                >
                  {text[label]}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-[18px] max-[1000px]:grid-cols-2 max-[480px]:grid-cols-1 max-[760px]:gap-2.5">
            {visibleItems.map(({ item, index }) => {
              const [path, titleEn, titleAr, category] = item;
              const title = language === "ar" ? titleAr : titleEn;
              const imagePath = `/assets/${path}`;
              return (
                <article className="portfolio-card group min-w-0 cursor-pointer" key={path}>
                  <button className="block w-full cursor-pointer border-0 bg-transparent p-0 text-start" type="button" onClick={() => setLightboxItem({ imagePath, titleEn, titleAr })}>
                    <div className="relative h-[390px] overflow-hidden bg-[#ecebe6] max-[760px]:h-[280px] max-[480px]:h-[390px]">
                      <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" src={imagePath} alt={title} loading={index < 6 ? "eager" : "lazy"} />
                      <span className="category-tag absolute left-[14px] top-[14px] rounded-full bg-paper/95 px-[11px] py-2 text-[8px] uppercase tracking-[.12em]">{categoryNames[language][category]}</span>
                    </div>
                    <div className="flex items-start justify-between border-b border-line px-0.5 pb-2 pt-[13px]">
                      <h3 className="m-0 font-serif text-base font-normal">{title}</h3><span className="text-lg" aria-hidden="true">↗</span>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="bg-cream px-[5vw] py-[100px] max-[760px]:py-[75px]" id="capabilities">
          <div className="mb-12 grid grid-cols-[1fr_380px] items-end max-[760px]:grid-cols-1 max-[760px]:gap-[22px]">
            <div>
              <p className="mb-[26px] flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.18em]"><span className="h-px w-[34px] bg-gold"></span><span>{text.capabilitiesEyebrow}</span></p>
              <h2 className="m-0 font-serif text-[clamp(44px,5vw,68px)] leading-[1.02] tracking-[-.035em] max-[760px]:text-[44px]">{text.capabilitiesTitleOne}<br />{text.capabilitiesTitleTwo}</h2>
            </div>
            <p className="mb-2 text-sm leading-[1.75] text-[#696d69] max-[760px]:max-w-[520px]">{text.capabilitiesDescription}</p>
          </div>
          <div className="grid grid-cols-3 gap-8 max-[760px]:grid-cols-1 max-[760px]:gap-7">
            <article className="border-t border-gold pt-5"><span className="font-serif text-xl text-gold">01</span><h3 className="mb-3 mt-5 font-serif text-2xl font-normal">{text.capUniformTitle}</h3><p className="m-0 text-sm leading-7 text-[#5d645f]">{text.capUniformDescription}</p></article>
            <article className="border-t border-gold pt-5"><span className="font-serif text-xl text-gold">02</span><h3 className="mb-3 mt-5 font-serif text-2xl font-normal">{text.capBeddingTitle}</h3><p className="m-0 text-sm leading-7 text-[#5d645f]">{text.capBeddingDescription}</p></article>
            <article className="border-t border-gold pt-5"><span className="font-serif text-xl text-gold">03</span><h3 className="mb-3 mt-5 font-serif text-2xl font-normal">{text.capBathTitle}</h3><p className="m-0 text-sm leading-7 text-[#5d645f]">{text.capBathDescription}</p></article>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-7 max-[760px]:grid-cols-1 max-[760px]:gap-4">
            <p className="m-0 text-sm leading-7"><strong>{text.capBrandingTitle}</strong><br /><span className="text-[#5d645f]">{text.capBrandingDescription}</span></p>
            <p className="m-0 text-sm leading-7"><strong>{text.capCottonTitle}</strong><br /><span className="text-[#5d645f]">{text.capCottonDescription}</span></p>
            <p className="m-0 text-sm leading-7"><strong>{text.capMarketsTitle}</strong><br /><span className="text-[#5d645f]">{text.capMarketsDescription}</span></p>
          </div>
        </section>

        <section className="grid min-h-[650px] grid-cols-[52%_48%] bg-green text-white max-[760px]:grid-cols-1" id="about">
          <div className="min-h-[650px] overflow-hidden max-[760px]:min-h-[420px]">
            <img className="h-full w-full object-cover object-[center_18%] saturate-[.85]" src="/assets/uniforms/uniform-03.jpeg" alt={text.aboutImageAlt} />
          </div>
          <div className="flex flex-col justify-center py-[85px] pl-[7vw] pr-[8vw] max-[1000px]:pr-[5vw] max-[760px]:px-[7vw] max-[760px]:py-[70px]">
            <p className="mb-[26px] flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.18em] text-[#dce1dc]"><span className="h-px w-[34px] bg-gold"></span><span>{text.aboutEyebrow}</span></p>
            <h2 className="m-0 font-serif text-[clamp(44px,5vw,68px)] leading-[1.02] tracking-[-.035em] max-[760px]:text-[44px]">{text.aboutTitleOne}<br />{text.aboutTitleTwo}</h2>
            <p className="my-7 max-w-[500px] text-sm leading-[1.75] text-[#bdc7c0]">{text.aboutDescription}</p>
            <ul className="mb-[34px] list-none border-t border-white/20 p-0">
              <li className="flex h-[52px] items-center border-b border-white/20 text-xs"><span className="me-4 text-[9px] text-[#9dac9f]">01</span><span>{text.aboutUniforms}</span></li>
              <li className="flex h-[52px] items-center border-b border-white/20 text-xs"><span className="me-4 text-[9px] text-[#9dac9f]">02</span><span>{text.aboutLinens}</span></li>
              <li className="flex h-[52px] items-center border-b border-white/20 text-xs"><span className="me-4 text-[9px] text-[#9dac9f]">03</span><span>{text.aboutBranding}</span></li>
            </ul>
            <a className="inline-flex h-[52px] self-start items-center justify-center rounded-sm bg-white px-[22px] text-xs font-bold text-ink" href="#contact">{text.aboutCta}<span className="ms-7 text-base">↗</span></a>
          </div>
        </section>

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
      </main>

      <footer className="flex h-[120px] items-center justify-between border-t border-line bg-paper px-[5vw] max-[760px]:h-[110px] max-[480px]:flex-col max-[480px]:items-start max-[480px]:justify-center max-[480px]:gap-2">
        <a className="flex items-center gap-3" href="#top" aria-label={text.brandLogoAlt}>
          <img className="h-[88px] w-[132px] object-contain max-[760px]:h-[72px] max-[760px]:w-[108px]" src="/assets/elesraa-logo.png" alt={text.brandLogoAlt} />
        </a>
        <p className="text-[10px] text-[#777d78] max-[480px]:ms-[50px]">© {new Date().getFullYear()} {text.footerCompany}</p>
      </footer>

      <dialog
        className="relative w-[min(900px,92vw)] max-h-[90vh] border-0 bg-paper p-4 shadow-[0_25px_100px_rgba(0,0,0,.35)] backdrop:bg-ink/80 backdrop:backdrop-blur-[5px]"
        ref={dialogRef}
        onClose={() => setLightboxItem(null)}
        onClick={event => {
          if (event.target === event.currentTarget) setLightboxItem(null);
        }}
      >
        <button className="lightbox-close absolute right-6 top-6 z-[2] grid size-[38px] cursor-pointer place-items-center rounded-full border-0 bg-white text-2xl" type="button" aria-label={text.lightboxClose} onClick={() => setLightboxItem(null)}>×</button>
        <img className="max-h-[72vh] w-full bg-[#efeee9] object-contain" src={lightboxItem?.imagePath} alt={lightboxItem ? (language === "ar" ? lightboxItem.titleAr : lightboxItem.titleEn) : ""} />
        <p className="mx-1 mb-0 mt-3 font-serif">{lightboxItem && (language === "ar" ? lightboxItem.titleAr : lightboxItem.titleEn)}</p>
      </dialog>
    </div>
  );
}

export default App;
