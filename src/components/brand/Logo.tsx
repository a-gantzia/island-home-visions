/*
 * The Katoikia mark, redrawn from the office's business card.
 * Both pieces are single-stroke line drawings that take the current text
 * colour, so they work in white over photos and in navy on light pages.
 */

type MarkProps = { className?: string; strokeWidth?: number };

/** The low island house with its courtyard wall, arched door and steps. */
export function HouseMark({ className, strokeWidth = 12 }: MarkProps) {
  return (
    <svg
      viewBox="30 28 1004 370"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M45 325H680M112 325V60Q112 42 130 42H717Q735 42 735 60V128M377 325V128H470V325M680 325V146Q680 128 698 128H954Q972 128 972 146V385M775 385H1020M777 385V200Q777 175 802 175H843Q868 175 868 200V352M782 352H896V368H916V385M782 368H896" />
      <rect x="207" y="128" width="78" height="112" rx="2" />
      <rect x="562" y="128" width="78" height="112" rx="2" />
    </svg>
  );
}

/**
 * KATOIKIA in thin, wide geometric capitals, with the short bar over the
 * last A that marks the stress of κατοικιά.
 */
export function Wordmark({ className, strokeWidth = 5.5 }: MarkProps) {
  return (
    <svg
      viewBox="-6 -44 704 150"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      role="img"
      aria-label="Katoikia"
      className={className}
    >
      <path d="M2.75 0V100M74 0L6 53M28 36L77 100M86 100L133.5 0L181 100M101.7 67H165.3M186 2.75H275M230.5 0V100M410 0V100M460.75 0V100M532 0L464 53M486 36L535 100M572 0V100M600 100L646 0L692 100M615.2 67H676.8M636.5 -36H659.5" />
      <ellipse cx="333.5" cy="50" rx="41.75" ry="47.25" />
    </svg>
  );
}

/** House over wordmark, laid out as on the back of the card. */
export function LogoLockup({ className }: { className?: string }) {
  return (
    <div className={`inline-flex flex-col items-center gap-[0.6em] ${className ?? ""}`}>
      <HouseMark className="h-[3.2em] w-auto" />
      <Wordmark className="h-[2.3em] w-auto" />
    </div>
  );
}
