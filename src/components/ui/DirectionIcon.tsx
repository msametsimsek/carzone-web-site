export type Direction =
  | "right"
  | "left"
  | "external"
  | "down"
  | "up"
  | "compare"
  | "chevron";
const paths: Record<Direction, string> = {
  right: "M4 12h16M13 5l7 7-7 7",
  left: "M20 12H4m7-7-7 7 7 7",
  external: "M6 18 18 6M6 6h12v12",
  down: "M12 4v16m-7-7 7 7 7-7",
  up: "M12 20V4m-7 7 7-7 7 7",
  compare: "M4 12h16M8 8l-4 4 4 4m8-8 4 4-4 4",
  chevron: "m9 5 7 7-7 7",
};

/** Decorative icons use SVG rather than platform-dependent Unicode emoji. */
export default function DirectionIcon({
  direction = "right",
}: {
  direction?: Direction;
}) {
  return (
    <svg
      className="cz-direction-icon"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[direction]} />
    </svg>
  );
}
