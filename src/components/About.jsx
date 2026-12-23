export default function About({ text }) {
  return (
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
        <a className="inline-flex h-[52px] self-start items-center justify-center rounded-sm bg-white px-[22px] text-xs font-bold text-ink" href="/contact">{text.aboutCta}<span className="ms-7 text-base">↗</span></a>
      </div>
    </section>
  );
}
