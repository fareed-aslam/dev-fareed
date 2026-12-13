interface SectionKickerProps {
  label: string;
  darkText?: boolean;
}

export function SectionKicker({ label, darkText = false }: SectionKickerProps) {
  return (
    <div
      className="w-[155px] overflow-hidden mask-fade-kicker select-none"
      aria-label={label}
    >
      <div className="zayla-marquee-kicker">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {[0, 1].map((item) => (
              <span
                key={`${dup}-${item}`}
                aria-hidden="true"
                className={`inline-flex items-center gap-2.5 pr-2.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.04em] whitespace-nowrap ${
                  darkText ? 'text-[#121212]' : 'text-[#BFBBBB]'
                }`}
              >
                <span>{label}</span>
                <span className={darkText ? 'text-[#121212]/60' : 'text-[#FD321C]'}>—</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
