export default function Highlights({ text }) {
  return (
    <section className="grid min-h-[118px] grid-cols-4 border-b border-line bg-paper px-[5vw] max-[760px]:grid-cols-2 max-[760px]:px-0" aria-label={text.highlightsLabel}>
      {[
        [text.statUniforms, "01"],
        [text.statLinens, "02"],
        [text.statFabric, "03"],
        [text.statExports, "04"]
      ].map(([label, number]) => (
        <div className="flex items-center gap-[14px] border-r border-line px-[2vw] last:border-r-0 max-[760px]:min-h-[86px] max-[760px]:border-b" key={number}>
          <strong className="font-serif text-[22px] text-gold max-[480px]:text-lg">{number}</strong>
          <span className="max-w-[150px] text-[11px] font-semibold leading-[1.5] max-[480px]:text-[9px]">{label}</span>
        </div>
      ))}
    </section>
  );
}
