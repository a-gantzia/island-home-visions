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
 * last A that marks the stress of κατοικιά. The K follows KyivType Sans
 * Light, as in the office's logo file: a short level bar joins the stem
 * to the point where the arm and leg meet.
 */
export function Wordmark({ className, strokeWidth = 5.5 }: MarkProps) {
  return (
    <svg
      viewBox="-6 -44 690 150"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      role="img"
      aria-label="Katoikia"
      className={className}
    >
      <path d="M2.75 0V100M2.75 49H30M69 0L30 49L70 100M79 100L126.5 0L174 100M94.7 67H158.3M179 2.75H268M223.5 0V100M403 0V100M453.75 0V100M453.75 49H481M520 0L481 49L521 100M558 0V100M586 100L632 0L678 100M601.2 67H662.8M622.5 -36H645.5" />
      <ellipse cx="326.5" cy="50" rx="41.75" ry="47.25" />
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
