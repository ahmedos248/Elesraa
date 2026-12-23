export default function Hero({ text }) {
  return (
    <section className="grid min-h-[660px] grid-cols-[47%_53%] overflow-hidden bg-cream max-[1000px]:grid-cols-2 max-[760px]:grid-cols-1">
      <div className="flex flex-col justify-center py-[104px] pl-[9vw] pr-[4vw] max-[1000px]:pl-[6vw] max-[760px]:min-h-[490px] max-[760px]:px-[7vw] max-[760px]:py-[70px] max-[480px]:min-h-[520px]">
        <p className="mb-[26px] flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.18em]"><span className="h-px w-[34px] bg-gold"></span><span>{text.heroEyebrow}</span></p>
        <h1 className="m-0 font-serif text-[clamp(60px,6.3vw,92px)] leading-[.91] tracking-[-.055em] max-[760px]:text-[58px]">
          {text.heroTitleOne}<br /><em className="text-[#788177]">{text.heroTitleTwo}</em>
        </h1>
        <p className="my-8 mb-9 max-w-[470px] text-[15px] leading-[1.75] text-[#5d645f]">{text.heroDescription}</p>
        <div className="flex items-center gap-7 max-[480px]:flex-col max-[480px]:items-start max-[480px]:gap-[18px]">
          <a className="inline-flex h-[52px] items-center justify-center rounded-sm bg-brand px-[22px] text-xs font-bold text-white" href="/collections">
            {text.heroCta}<span className="ms-7 text-base">↗</span>
          </a>
          <a className="border-b border-[#aaa] pb-[5px] text-xs font-bold" href="/contact">{text.heroContact}<span className="ms-2">→</span></a>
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
  );
}
