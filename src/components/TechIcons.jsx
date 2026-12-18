export function TechLogo({ id, className = 'h-8 w-8' }) {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#E44D26" d="M5.9 27.6 3.7 3h24.6l-2.2 24.6L16 30.4z" />
          <path fill="#F16529" d="M16 28.3V5h10.1l-1.9 21z" />
          <path
            fill="#EBEBEB"
            d="M16 14.1h-4.1l-.3-3.1H16V8H8.4l.8 9.1H16zm0 7.9-.1.1-3.4-.9-.2-2.4H9.3l.4 4.8 6.3 1.7z"
          />
          <path
            fill="#FFF"
            d="M16 14.1v3h3.8l-.4 4-3.4.9v3.2l6.2-1.7.9-9.4zm0-6.1v3h7.3l.3-3z"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M5.9 27.6 3.7 3h24.6l-2.2 24.6L16 30.4z" />
          <path fill="#33A9DC" d="M16 28.3V5h10.1l-1.9 21z" />
          <path
            fill="#EBEBEB"
            d="M16 14.1h-4.2l-.3-3.1H16V8H8.4l.8 9.1H16zm0 7.9-3.4-.9-.2-2.4H9.4l.4 4.8 6.2 1.7z"
          />
          <path
            fill="#FFF"
            d="M16 14.1v3h3.8l-.4 4-3.4.9v3.2l6.2-1.7.9-9.4zm0-6.1v3h7.3l.3-3z"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="26" height="26" x="3" y="3" rx="4" fill="#F7DF1E" />
          <path
            fill="#0B0B0F"
            d="M17.2 23.1c.6 1 1.4 1.7 2.8 1.7 1.2 0 1.9-.6 1.9-1.4 0-1-.8-1.3-2.1-1.9l-.7-.3c-2-.9-3.4-2-3.4-4.3 0-2.1 1.6-3.7 4.1-3.7 1.8 0 3.1.6 4 2.2l-2.2 1.4c-.5-.9-1-1.2-1.8-1.2s-1.3.5-1.3 1.2c0 .9.5 1.2 1.8 1.8l.7.3c2.4 1 3.7 2 3.7 4.4 0 2.5-2 3.9-4.6 3.9-2.6 0-4.3-1.2-5.1-2.8zm-9.6.2c.4.8.8 1.4 1.8 1.4.9 0 1.5-.4 1.5-1.8V13.4h2.8v9.5c0 2.9-1.7 4.2-4.2 4.2-2.2 0-3.5-1.2-4.2-2.5z"
          />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="4" width="26" height="24" rx="5.5" fill="#7952B3" />
          <path
            fill="#FFF"
            d="M12.2 9.5h5c2.2 0 3.6 1.1 3.6 2.9 0 1.3-.8 2.3-2 2.7v.1c1.6.3 2.5 1.4 2.5 3 0 2.1-1.6 3.4-4.1 3.4h-5zm2.6 4.8h2.1c1.1 0 1.7-.5 1.7-1.4s-.6-1.4-1.7-1.4h-2.1zm0 5.3h2.3c1.2 0 1.9-.6 1.9-1.6s-.7-1.6-2-1.6h-2.2z"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.6">
            <ellipse cx="16" cy="16" rx="12" ry="4.6" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#5FA04E"
            d="M16 3 4.5 9.6v12.8L16 29l11.5-6.6V9.6L16 3Z"
          />
          <path
            fill="#0B0B0F"
            fillOpacity="0.2"
            d="M16 3v26l11.5-6.6V9.6L16 3Z"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFF"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );
    case 'expressjs':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2.5" y="5" width="27" height="22" rx="5" fill="#14141A" stroke="#14141A" strokeOpacity="0.2" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FAF8F5"
            fontSize="11"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            ex
          </text>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#47A248"
            d="M16.4 3.2c-.3-.4-.5-.4-.8 0-1.6 2.3-7.1 8.1-7.1 14.5 0 4.6 2.9 8.1 6.4 9.5l.6 2.6h1l.6-2.6c3.5-1.4 6.4-4.9 6.4-9.5 0-6.4-5.5-12.2-7.1-14.5Z"
          />
          <path
            fill="#88D482"
            d="M16 3.5v23.6c3.3-1.4 6.1-4.8 6.1-9.3 0-6.1-5.1-11.9-6.1-14.3Z"
          />
        </svg>
      );
    default:
      return null;
  }
}
