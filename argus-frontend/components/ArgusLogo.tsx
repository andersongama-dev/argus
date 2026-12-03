interface ArgusLogoProps {
  className?: string;
  showText?: boolean;
}

export function ArgusLogo({
  className = "h-8 w-8",
  showText = true,
}: ArgusLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <linearGradient
            id="argus-g-gradient"
            x1="8"
            y1="8"
            x2="32"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0CD56F" />
            <stop offset="100%" stopColor="#0CD56F" stopOpacity="0.72" />
          </linearGradient>
        </defs>

        <path
          d="M29.4 13.2C27.2 10.1 23.8 8.2 20 8.2C13.5 8.2 8.2 13.5 8.2 20C8.2 26.5 13.5 31.8 20 31.8C26.2 31.8 31.2 27.1 31.8 21H23.2"
          stroke="url(#argus-g-gradient)"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M15.4 25.6L20 14.4L24.6 25.6"
          stroke="#FDBE9A"
          strokeWidth="2.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M17.2 21.8H22.8"
          stroke="#FDBE9A"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <span className="text-sm font-semibold tracking-[0.18em] text-white uppercase sm:text-base">
          Argus
        </span>
      )}
    </span>
  );
}

export default ArgusLogo;
