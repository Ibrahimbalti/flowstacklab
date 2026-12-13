/** Centred pill, title and subtitle that opens each homepage section. */
export function SectionHeading({
  pill,
  title,
  text,
  dark = false,
}: {
  pill: string;
  title: string;
  text?: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p
        className={`inline-block rounded-full px-3 py-1 text-[12px] font-semibold ${
          dark ? 'bg-white/10 text-[#FF8A4C]' : 'bg-[#FFE4D6] text-[#B83900]'
        }`}
      >
        {pill}
      </p>
      <h2
        className={`mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[40px] ${
          dark ? 'text-white' : 'text-[#201515]'
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p className={`mt-3 text-[16px] leading-relaxed ${dark ? 'text-white/75' : 'text-[#6F6663]'}`}>
          {text}
        </p>
      ) : null}
    </div>
  );
}
