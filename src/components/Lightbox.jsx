export default function Lightbox({ text, language, lightboxItem, dialogRef, setLightboxItem }) {
  return (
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
  );
}
