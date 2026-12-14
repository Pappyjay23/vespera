"use client";

export function SoundToggle({
  enabled,
  onToggle,
  className = "",
}: {
  enabled: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      className={`group inline-flex min-h-11 items-center gap-2 py-2 text-micro uppercase tracking-label text-taupe transition-colors duration-300 hover:text-ink ${className}`}
    >
      <span>SOUND</span>
      <span aria-hidden="true" className="text-hairline-strong">
        :
      </span>
      <span className="min-w-6 text-left text-ink">
        {enabled ? "ON" : "OFF"}
      </span>
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          enabled ? "bg-brass" : "border border-taupe/70"
        }`}
      />
      <span className="sr-only">
        {enabled ? "Turn sound off." : "Turn sound on."}
      </span>
    </button>
  );
}
