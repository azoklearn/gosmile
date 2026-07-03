type IconProps = {
  name: string
  className?: string
}

const paths: Record<string, JSX.Element> = {
  hyrox: (
    // Sled / traîneau
    <>
      <path d="M3 17h18" />
      <path d="M5 17V9h6l3 4h5v4" />
      <path d="M8 9V5h3" />
      <circle cx="7" cy="20" r="1" />
      <circle cx="17" cy="20" r="1" />
    </>
  ),
  running: (
    // Éclair / vitesse
    <>
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
    </>
  ),
  strength: (
    // Haltère
    <>
      <path d="M6.5 6.5v11M17.5 6.5v11" />
      <path d="M3 9v6M21 9v6" />
      <path d="M6.5 12h11" />
    </>
  ),
  nutrition: (
    // Pomme
    <>
      <path d="M12 7c-3.5-2-8 .5-8 5.5S8 22 12 20c4 2 8-2.5 8-7.5S15.5 5 12 7Z" />
      <path d="M12 7c0-2.5 1.5-4 4-4" />
    </>
  ),
  nosmoke: (
    // Cigarette barrée
    <>
      <path d="M3 15h12v3H3z" />
      <path d="M18.5 15v3M21 15v3" />
      <path d="M17 8c1.5 0 2.5 1 2.5 2.5M19.5 4c2 0 3.5 1.5 3.5 3.5" />
      <path d="M4 4l16 16" />
    </>
  ),
  group: (
    // Groupe
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6" />
      <circle cx="17.5" cy="9" r="2.5" />
      <path d="M17 14.5c2.5.5 4.5 2.5 4.5 5.5" />
    </>
  ),
}

/** Icônes minimalistes en trait, cohérentes avec la DA */
export default function Icon({ name, className = 'h-8 w-8' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
