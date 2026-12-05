import { useId } from "react";

const shackle =
  "M10 14V12A6 6 0 0 1 22 12V14H19V13A3 3 0 0 0 13 13V14Z";

const body =
  "M9 14H23A3 3 0 0 1 26 17V25A3 3 0 0 1 23 28H9A3 3 0 0 1 6 25V17A3 3 0 0 1 9 14Z";

export function BrandMark({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const fill = variant === "light" ? "#F7F7F4" : "#315DA8";

  return (
    <svg
      className={`brand-mark ${className}`.trim()}
      viewBox="0 0 32 32"
      width="32"
      height="32"
      aria-hidden="true"
      focusable="false"
    >
      <path fill={fill} d={shackle} />
      <mask id={id} maskUnits="userSpaceOnUse">
        <rect x="6" y="14" width="20" height="14" rx="3" fill="#fff" />
        <g fill="#000" transform="translate(9.2 12.2) scale(0.74)">
          <path d="M3 9v6h4l5 5V4L7 9H3z" />
          <rect x="0.5" y="10" width="15" height="2.6" rx="1.3" transform="rotate(-48 8 11.3)" />
        </g>
      </mask>
      <path fill={fill} d={body} mask={`url(#${id})`} />
    </svg>
  );
}
