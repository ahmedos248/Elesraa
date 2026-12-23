export default function Capabilities({ text }) {
  return (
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
  );
}
