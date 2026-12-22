import { EARNED_BADGES } from '../data/badges';

export function BadgeMarqueeRibbon() {
  const track = [...EARNED_BADGES.slice(0, 18), ...EARNED_BADGES.slice(0, 18)];

  return (
    <div className="relative mx-auto mt-12 max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#0A1326]/75 py-3.5 backdrop-blur-xl">
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee items-center gap-3.5 px-4">
          {track.map((badge, idx) => (
            <a
              key={`${badge.id}-${idx}`}
              href={badge.verifyUrl}
              target="_blank"
              rel="noreferrer"
              title={`Verify ${badge.title} (${badge.topic})`}
              className="group flex shrink-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 transition-all hover:border-sky-400/50 hover:bg-sky-400/10"
            >
              {badge.iconUrl && (
                <img
                  src={badge.iconUrl}
                  alt={badge.title}
                  loading="lazy"
                  className="h-8 w-8 shrink-0 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              )}
              <div className="leading-tight">
                <p className="font-display text-xs font-bold text-white group-hover:text-sky-200">
                  {badge.title}
                </p>
                <p className="font-mono text-[9.5px] text-slate-400">{badge.topic}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
