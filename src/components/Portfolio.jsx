export default function Portfolio({ text, language, categoryNames, filters, visibleItems, selectedCategory, setSelectedCategory, setLightboxItem }) {
  return (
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
  );
}
