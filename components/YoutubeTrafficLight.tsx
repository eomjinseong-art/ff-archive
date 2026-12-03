const PRIMARY = {
  href: "https://nadoo-traffic-car.vercel.app",
  label: "🚦 자동차 유튜브 신호등",
};

const CHIPS = [
  { href: "https://nadoo-traffic-realestate.vercel.app", label: "부동산" },
  { href: "https://nadoo-traffic-coin.vercel.app", label: "코인" },
] as const;

const TAGLINE = "유튜브, 보기 전에 신호등부터 — AI가 볼만한 영상만 골라줘요";

const external = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

function Chips() {
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {CHIPS.map((chip) => (
        <li key={chip.href}>
          <a
            href={chip.href}
            {...external}
            className="inline-block rounded-full border border-line px-2.5 py-1 text-[11px] text-muted hover:border-gold/60 hover:text-gold"
          >
            {chip.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function YoutubeTrafficLight({
  variant = "footer",
}: {
  variant?: "footer" | "card";
}) {
  if (variant === "card") {
    return (
      <aside
        aria-label="나두 유튜브 신호등"
        className="rounded-xl border border-line bg-card px-4 py-3 sm:px-5"
      >
        <p className="text-[11px] text-gold">나두 유튜브 신호등</p>
        <a
          href={PRIMARY.href}
          {...external}
          className="mt-1 inline-block font-serif text-lg text-paper hover:text-gold"
        >
          {PRIMARY.label}
        </a>
        <p className="mt-1 text-sm leading-6 text-muted">{TAGLINE}</p>
        <Chips />
      </aside>
    );
  }

  return (
    <aside
      aria-label="나두 유튜브 신호등"
      className="mt-4 rounded-lg border border-line/80 bg-card/50 px-3 py-2.5 sm:px-4"
    >
      <p className="text-[11px] tracking-wide text-gold">나두 유튜브 신호등</p>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <a
          href={PRIMARY.href}
          {...external}
          className="text-sm text-paper underline decoration-line underline-offset-4 hover:text-gold"
        >
          {PRIMARY.label}
        </a>
        <span className="text-xs leading-5 text-muted">{TAGLINE}</span>
      </p>
      <Chips />
    </aside>
  );
}
