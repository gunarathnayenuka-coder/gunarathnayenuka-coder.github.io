import { EARNED_BADGES } from '../data/badges';

export function BadgeMarqueeRibbon() {
  const track = [...EARNED_BADGES.slice(0, 18), ...EARNED_BADGES.slice(0, 18)];

  return (
    <div className="border-y border-[#111111]/10 bg-[#fafaf8] py-4">
      <div className="marquee-mask mx-auto max-w-7xl overflow-hidden">
        <div className="animate-marquee items-center gap-3.5 px-4">
          {track.map((badge, idx) => (
            <a
              key={`${badge.id}-${idx}`}
              href={badge.verifyUrl}
              target="_blank"
              rel="noreferrer"
              title={`Verify ${badge.title} (${badge.topic})`}
              className="group flex shrink-0 items-center gap-2.5 rounded-lg border border-[#111111]/10 bg-white px-3.5 py-2 shadow-[0_2px_10px_rgba(0,0,0,0.025)] transition-all hover:-translate-y-0.5 hover:border-[#ff6b35]/50 hover:shadow-md"
            >
              {badge.iconUrl && (
                <img
                  src={badge.iconUrl}
                  alt={badge.title}
                  loading="lazy"
                  className="h-8 w-8 shrink-0 rounded bg-[#111111] p-1 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              )}
              <div className="leading-tight">
                <p className="text-xs font-bold text-[#111111] group-hover:text-[#ff6b35]">
                  {badge.title}
                </p>
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#111111]/50">
                  {badge.topic}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
