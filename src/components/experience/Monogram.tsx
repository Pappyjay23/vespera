export function Monogram({
  className = "",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      <path
        d="M13 14h7.4L32 43.6 43.6 14H51L35.1 50h-6.2L13 14Z"
        fill="currentColor"
      />
      <path
        d="M27.2 50h9.6v2.6h-9.6z"
        fill="currentColor"
        opacity="0.55"
      />
    </svg>
  );
}
