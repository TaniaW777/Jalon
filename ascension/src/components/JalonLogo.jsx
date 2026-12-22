export function JalonLogo({ className = "h-10 w-auto" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="12 12 196 72"
      fontFamily="Montserrat, Arial, sans-serif"
      fontWeight="700"
      role="img"
      aria-label="Jalon"
      className={className}
    >
      <g transform="translate(14 8)">
        <text y="61" fontSize="70" fill="#3442D9">
          jal
        </text>
        <circle
          cx="115"
          cy="39"
          r="17"
          fill="none"
          stroke="#3442D9"
          strokeWidth="11"
        />
        <circle cx="115" cy="39" r="6" fill="#FFB020" />
        <text x="140" y="61" fontSize="70" fill="#3442D9">
          n
        </text>
      </g>
    </svg>
  );
}
