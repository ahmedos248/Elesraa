export default function TrackRecord({ text, clients }) {
  return (
    <section className="bg-paper px-[5vw] py-[100px] max-[760px]:py-[75px]" aria-labelledby="track-record-title">
      <div className="mb-12 grid grid-cols-[1fr_380px] items-end max-[760px]:grid-cols-1 max-[760px]:gap-[22px]">
        <div>
          <p className="mb-[26px] flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.18em]">
            <span className="h-px w-[34px] bg-gold"></span>
            <span>{text.trackRecordEyebrow}</span>
          </p>
          <h2 className="m-0 font-serif text-[clamp(44px,5vw,68px)] leading-[1.02] tracking-[-.035em] max-[760px]:text-[44px]" id="track-record-title">
            {text.trackRecordTitle}
          </h2>
        </div>
        <p className="mb-2 text-sm leading-[1.75] text-[#696d69] max-[760px]:max-w-[520px]">{text.trackRecordDescription}</p>
      </div>
      <ul className="m-0 grid list-none grid-cols-3 gap-x-8 p-0 max-[1000px]:grid-cols-2 max-[760px]:grid-cols-1">
        {clients.map(client => (
          <li className="flex min-h-[58px] items-center gap-3 border-t border-line py-3 text-sm font-medium" key={client}>
            <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true"></span>
            <span>{client}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
