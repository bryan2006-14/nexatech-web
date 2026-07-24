interface NexaTechLogoProps {
  className?: string;
  showText?: boolean;
}

export function NexaTechLogo({
  className = "",
  showText = true,
}: NexaTechLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-full w-auto shrink-0"
      >
        <defs>
          <linearGradient
            id="nexatech-logo-gradient"
            x1="8"
            y1="8"
            x2="56"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#2563EB" />
            <stop offset="0.5" stopColor="#0EA5E9" />
            <stop offset="1" stopColor="#14B8A6" />
          </linearGradient>

          <linearGradient
            id="nexatech-logo-dark-gradient"
            x1="10"
            y1="50"
            x2="34"
            y2="18"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1D4ED8" />
            <stop offset="1" stopColor="#06B6D4" />
          </linearGradient>
        </defs>

        <path
          d="M8 51L18.5 15.5C19.4 12.4 22.2 10.3 25.4 10.3C27.6 10.3 29.7 11.3 31.1 13L48.4 34.1L55.8 10.5H45.2L40.9 24.5L29.4 10.7C27.2 8 23.9 6.5 20.4 6.5C15 6.5 10.3 10.1 8.9 15.3L0.8 51H8Z"
          fill="url(#nexatech-logo-dark-gradient)"
        />

        <path
          d="M8.2 51.5L18.2 17.5C18.9 15.1 22 14.4 23.7 16.4L41.2 37.7C44.5 41.7 50.9 40.3 52.3 35.3L61 5.5H49.7L43.8 25.6L29.4 8.6C24.8 3.2 15.9 5.1 14 12L3.1 51.5H8.2Z"
          fill="url(#nexatech-logo-gradient)"
        />

        <path
          d="M14 43L23.3 31.3L29.2 38.5L21.4 48.5H12.5L14 43Z"
          fill="#38BDF8"
          opacity="0.9"
        />
      </svg>

      {showText && (
        <div className="flex items-baseline whitespace-nowrap font-bold tracking-tight">
          <span className="text-white">Nexa</span>

          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
            Tech
          </span>
        </div>
      )}
    </div>
  );
}