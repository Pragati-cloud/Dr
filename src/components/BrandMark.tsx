interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

export function BrandMark({ className = 'w-10 h-6', inverted = false }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 84 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 19C19 4 36 6 50 15C62 23 72 22 79 13C71 25 58 29 45 20C32 11 19 10 6 19Z"
        fill={inverted ? '#7DD3FC' : '#0284C7'}
      />
      <path
        d="M12 29C24 16 39 18 52 26C62 32 71 31 77 24C70 34 58 37 47 29C35 21 23 21 12 29Z"
        fill={inverted ? '#E0F2FE' : '#0B2545'}
      />
    </svg>
  );
}
