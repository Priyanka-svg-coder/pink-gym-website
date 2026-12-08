// Pink Gym logo, rebuilt in code from the neon logo so it stays sharp
// on light backgrounds and at small sizes.
//
// Versions:
//   <Logo />                  full logo, follows light / night mode
//   <Logo compact />          without the "FITNESS FOR WOMEN" line
//
// The original neon artwork lives in /public/logo/:
//   pink-gym-logo-neon.jpg       trimmed neon artwork, for black backgrounds
//   pink-gym-logo-neon-full.jpg  the full original
//   og-image.jpg                 1200x630, for WhatsApp/Facebook link previews
//   /favicon.svg                 browser tab icon (crowned P)

function Crown({ className = '' }) {
  return (
    <svg viewBox="0 0 24 14" className={className} fill="none" aria-hidden="true">
      <path
        d="M2 12.5h20M3 12 1.5 3.5l5.5 4L12 1l5 6.5 5.5-4L21 12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

// Colours follow the site theme (light / night mode) through CSS variables.
// The neon glow on "Pink" only shows in night mode (see .logo-glow in index.css).
export default function Logo({ compact = false, className = '' }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="font-logo relative flex items-baseline text-[1em] font-extrabold italic tracking-[-0.02em]">
        <Crown className="absolute -top-[0.42em] left-[0.02em] w-[0.5em] -rotate-12 text-[#EC4899]" />
        <span className="logo-glow text-[#EC4899]">Pink</span>
        <span className="text-[var(--heading)]">Gym</span>
      </span>

      {!compact && (
        <span className="mt-[0.28em] flex items-center gap-[0.35em]">
          <span className="h-px w-[0.7em] bg-[#EC4899]" />
          <span className="font-logo text-[0.24em] font-semibold italic tracking-[0.32em] text-[var(--strong)]">
            FITNESS FOR WOMEN
          </span>
          <span className="h-px w-[0.7em] bg-[#EC4899]" />
        </span>
      )}
    </span>
  )
}
