import { useId } from "react";

/*
 * The Katoikia mark, redrawn from the office's business card.
 * Both pieces are single-stroke line drawings that take the current text
 * colour, so they work in white over photos and in navy on light pages.
 */

type MarkProps = { className?: string; strokeWidth?: number };

/** The low island house with its courtyard wall, arched door and steps. */
export function HouseMark({ className, strokeWidth = 15 }: MarkProps) {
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
 * KATOIKIA traced from the office's logo file, which is set in KyivType Sans
 * Light: the K has a short level bar from the stem to where its arm and leg
 * meet, the A has a flat top, and the thin bar over the last A marks the
 * stress of κατοικιά. Units: cap height 100. The letters are clipped to the
 * cap height so the diagonals end flat, as in the font.
 */
export function Wordmark({ className, strokeWidth = 8.47 }: MarkProps) {
  const clipId = `katoikia-caps-${useId().replace(/:/g, "")}`;
  return (
    <svg
      viewBox="-1 -39 708 142"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      role="img"
      aria-label="Katoikia"
      className={className}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="-10" y="0" width="730" height="100" />
        </clipPath>
      </defs>
      <path
        clipPath={`url(#${clipId})`}
        d="M4.24 0V100M4.24 50H29.5M75.4 -6L29.5 50L75.8 106M90.69 106L136.8 -2.82L183 106M107.2 66.95H166.4M189.83 4.24H279.66M234.75 0V100M417.8 0V100M470.34 0V100M470.34 50H495.6M541.5 -6L495.6 50L541.9 106M577.12 0V100M611.03 106L657.12 -2.81L703.34 106M627.57 66.95H686.74"
      />
      <ellipse cx="338.98" cy="50.85" rx="39.83" ry="46.61" />
      <path d="M647.46 -34.75H671.19" strokeWidth={5.08} />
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
