import Link from "next/link";

const monogramPath =
  "M1,2 H7 L16.5,10.5 L25,2 H31 V13.5 H25 V8.6 L16.5,17 L7,8.6 V18.5 L1,24 Z M8,15.5 H13.5 L18.5,23.5 L24.5,15.5 H31 L20,30 H17 Z";

export function BrandMark({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const tone = variant === "light" ? " brand-mark--light" : "";
  return (
    <svg
      className={("brand-mark" + tone + " " + className).trim()}
      viewBox="0 0 32 32"
      width="32"
      height="32"
      aria-hidden="true"
      focusable="false"
    >
      <path fill="currentColor" d={monogramPath} />
    </svg>
  );
}

export function BrandLink({
  variant,
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link className={("brand " + className).trim()} href="/" aria-label="MuteVault home">
      <BrandMark variant={variant} />
      <span>MuteVault</span>
    </Link>
  );
}
