interface GooseBadgeProps {
  className?: string;
}

export function GooseBadge({ className = 'w-14 h-14' }: GooseBadgeProps) {
  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="The Silly Goose Club hand-drawn emblem"
    >
      <circle cx="44" cy="44" r="41" fill="#D1FAE5" stroke="#062C20" strokeWidth="3" />
      <path
        d="M31 73C31 56 36 47 36 33C36 22 43 16 51 16C59 16 64 22 62 30C61 37 52 41 51 50C50 58 55 66 57 73H31Z"
        fill="#FFFDF7"
        stroke="#062C20"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M61 25L77 27L60 32Z"
        fill="#F59E0B"
        stroke="#062C20"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="54" cy="24.5" r="2.8" fill="#062C20" />
      {/* Green scarf */}
      <path
        d="M34 45C40 48 48 48 53 45L54 51C48 54 39 54 33 51L34 45Z"
        fill="#15803D"
        stroke="#062C20"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M36 51L31 61L38 60L41 52"
        fill="#15803D"
        stroke="#062C20"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
