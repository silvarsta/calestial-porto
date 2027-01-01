interface TechIconProps {
  readonly id: string;
  readonly size?: number;
  readonly className?: string;
}

// Authentic official SVG brand silhouettes tuned for both Celestial Dawn and Midnight Celestial themes
export function TechIcon({ id, size = 28, className = "" }: TechIconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true as const,
    focusable: false as const,
    className,
  };

  switch (id) {
    case "react":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.35" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.35"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.35"
          />
        </svg>
      );

    case "angular":
      return (
        <svg {...common}>
          <path d="M12 2.2L3.5 5.2L4.8 16.5L12 21.8L19.2 16.5L20.5 5.2L12 2.2Z" fill="#DD0031" />
          <path d="M12 2.2V21.8L19.2 16.5L20.5 5.2L12 2.2Z" fill="#C3002F" />
          <path
            d="M12 5.4L7.2 16.2H9L10 13.6H14L15 16.2H16.8L12 5.4ZM13.3 12H10.7L12 8.7L13.3 12Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg {...common}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178C6" />
          <path
            d="M6.4 11.4H12.2V12.9H10.1V18.4H8.4V12.9H6.4V11.4ZM13.2 17.8V16.1C13.9 16.6 14.8 16.9 15.6 16.9C16.4 16.9 16.9 16.6 16.9 16.1C16.9 15.5 16.3 15.3 15.3 14.9C13.9 14.4 13.2 13.8 13.2 12.6C13.2 11.4 14.2 10.6 15.8 10.6C16.6 10.6 17.4 10.8 18 11.1V12.7C17.3 12.3 16.6 12.1 15.9 12.1C15.2 12.1 14.8 12.3 14.8 12.7C14.8 13.2 15.3 13.4 16.3 13.8C17.8 14.3 18.6 14.9 18.6 16.2C18.6 17.6 17.5 18.5 15.7 18.5C14.7 18.5 13.8 18.2 13.2 17.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg {...common}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
          <path
            d="M11.6 15.9C11.6 17.7 10.5 18.6 8.9 18.6C7.8 18.6 7.1 18.1 6.6 17.3L7.9 16.5C8.2 17 8.4 17.2 8.9 17.2C9.5 17.2 9.9 16.9 9.9 15.8V10.6H11.6V15.9ZM13.1 17.2L14.4 16.4C14.8 17 15.3 17.3 16.1 17.3C16.8 17.3 17.2 17 17.2 16.5C17.2 16 16.8 15.8 15.8 15.4L15.3 15.2C14 14.6 13.2 14 13.2 12.6C13.2 11.3 14.2 10.4 15.7 10.4C16.8 10.4 17.6 10.8 18.2 11.8L16.9 12.6C16.6 12.1 16.2 11.9 15.7 11.9C15.1 11.9 14.8 12.2 14.8 12.6C14.8 13.1 15.1 13.3 16 13.7L16.5 13.9C18 14.5 18.9 15.1 18.9 16.5C18.9 18 17.7 18.8 16.1 18.8C14.5 18.8 13.6 18.1 13.1 17.2Z"
            fill="#1D1B16"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg {...common}>
          <path
            d="M12 6.5C9.3 6.5 7.6 7.8 7 10.5C8 9.2 9.1 8.7 10.5 9C11.3 9.2 11.8 9.7 12.4 10.3C13.4 11.3 14.5 12.5 17 12.5C19.7 12.5 21.4 11.2 22 8.5C21 9.8 19.9 10.3 18.5 10C17.7 9.8 17.2 9.3 16.6 8.7C15.6 7.7 14.5 6.5 12 6.5ZM7 12.5C4.3 12.5 2.6 13.8 2 16.5C3 15.2 4.1 14.7 5.5 15C6.3 15.2 6.8 15.7 7.4 16.3C8.4 17.3 9.5 18.5 12 18.5C14.7 18.5 16.4 17.2 17 14.5C16 15.8 14.9 16.3 13.5 16C12.7 15.8 12.2 15.3 11.6 14.7C10.6 13.7 9.5 12.5 7 12.5Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "html-css":
      return (
        <svg {...common}>
          <path d="M3.5 3.5L4.9 18.5L12 20.6L19.1 18.5L20.5 3.5H3.5Z" fill="#E34F26" />
          <path d="M12 4.9V19.2L17.8 17.5L18.9 4.9H12Z" fill="#2965F1" />
          <path
            d="M7.2 8.2H16.8L16.5 10.4H9.4L9.6 12.2H16.3L15.8 16.5L12 17.6L8.2 16.5L7.9 13.8H10L10.2 15L12 15.5L13.8 15L14 13.7H7.7L7.2 8.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "laravel":
      return (
        <svg {...common}>
          <path
            d="M3.2 7.2L7.8 4.8L12.4 7.2V12.2L16.2 10.2L20.8 12.6V16.8L16.2 19.2L11.6 16.8V14.4L7.8 16.4L3.2 14V7.2Z"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M3.2 7.2L7.8 9.6L12.4 7.2M7.8 9.6V16.4M16.2 10.2L11.6 12.6M11.6 12.6L16.2 15L20.8 12.6M16.2 15V19.2"
            stroke="#FF2D20"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "php":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="12" rx="10" ry="6.2" fill="#777BB4" />
          <path
            d="M5.6 14.5L6.6 9.6H8.6C9.6 9.6 10.1 10.1 9.9 11.1C9.7 12.1 9 12.7 7.9 12.7H7L6.7 14.5H5.6ZM7.2 11.8H7.9C8.4 11.8 8.7 11.6 8.8 11.1C8.9 10.7 8.7 10.5 8.2 10.5H7.5L7.2 11.8ZM10.4 14.5L11.4 8.6H12.5L12.1 10.4H13C13.9 10.4 14.3 10.8 14.1 11.7L13.5 14.5H12.4L12.9 12C13 11.5 12.9 11.3 12.4 11.3H11.9L11.4 14.5H10.4ZM14.6 14.5L15.6 9.6H17.6C18.6 9.6 19.1 10.1 18.9 11.1C18.7 12.1 18 12.7 16.9 12.7H16L15.7 14.5H14.6ZM16.2 11.8H16.9C17.4 11.8 17.7 11.6 17.8 11.1C17.9 10.7 17.7 10.5 17.2 10.5H16.5L16.2 11.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "mysql":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#00758F" strokeWidth="1.6" />
          <path
            d="M4.5 6.5V17.5C4.5 19.2 7.9 20.5 12 20.5C16.1 20.5 19.5 19.2 19.5 17.5V6.5"
            stroke="#00758F"
            strokeWidth="1.6"
          />
          <path
            d="M4.5 12C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12"
            stroke="#F29111"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "rest-api":
      return (
        <svg {...common}>
          <circle cx="5.5" cy="12" r="2.3" stroke="var(--decorative-gold)" strokeWidth="1.5" />
          <circle cx="18.5" cy="6.5" r="2.3" stroke="var(--primary)" strokeWidth="1.5" />
          <circle cx="18.5" cy="17.5" r="2.3" stroke="var(--secondary)" strokeWidth="1.5" />
          <path
            d="M7.7 11L16.3 7.4M7.7 13L16.3 16.6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "python":
      return (
        <svg {...common}>
          <path
            d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5V6.8H12.1V7.6H7.2C7.2 7.6 4.8 7.3 4.8 11.1C4.8 14.9 6.9 14.7 6.9 14.7H8.1V12.8C8.1 12.8 8 10.6 10.2 10.6H13.7C13.7 10.6 15.7 10.6 15.7 8.7V5.3C15.7 5.3 16 3 11.9 3ZM10.1 4.4C10.5 4.4 10.8 4.7 10.8 5.1C10.8 5.5 10.5 5.8 10.1 5.8C9.7 5.8 9.4 5.5 9.4 5.1C9.4 4.7 9.7 4.4 10.1 4.4Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21C15.5 21 15.2 19.5 15.2 19.5V17.2H11.9V16.4H16.8C16.8 16.4 19.2 16.7 19.2 12.9C19.2 9.1 17.1 9.3 17.1 9.3H15.9V11.2C15.9 11.2 16 13.4 13.8 13.4H10.3C10.3 13.4 8.3 13.4 8.3 15.3V18.7C8.3 18.7 8 21 12.1 21ZM13.9 19.6C13.5 19.6 13.2 19.3 13.2 18.9C13.2 18.5 13.5 18.2 13.9 18.2C14.3 18.2 14.6 18.5 14.6 18.9C14.6 19.3 14.3 19.6 13.9 19.6Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "tensorflow":
      return (
        <svg {...common}>
          <path
            d="M12.5 3.2L20.2 7.6V11.4L15.6 8.8V11.1L18.4 12.7V16.1L15.6 14.5V20.2L12.5 21.8V3.2Z"
            fill="#FF6F00"
          />
          <path d="M11.5 3.2L3.8 7.6V11.4L8.4 8.8V20.2L11.5 21.8V3.2Z" fill="#FFA800" />
        </svg>
      );

    case "tfjs":
      return (
        <svg {...common}>
          <path
            d="M12 3.2L19.4 7.5V11.2L15 8.6V19.6L12 21.2L9 19.6V8.6L4.6 11.2V7.5L12 3.2Z"
            fill="#FF6F00"
          />
          <circle cx="17.8" cy="17.2" r="3.4" fill="#F7DF1E" />
        </svg>
      );

    case "nlp":
      return (
        <svg {...common}>
          <circle cx="6.5" cy="7.5" r="2.2" stroke="var(--decorative-gold)" strokeWidth="1.5" />
          <circle cx="17.5" cy="7.5" r="2.2" stroke="var(--primary)" strokeWidth="1.5" />
          <circle cx="12" cy="16.8" r="2.5" stroke="var(--secondary)" strokeWidth="1.5" />
          <path
            d="M8.7 7.5H15.3M7.7 9.4L10.8 14.6M16.3 9.4L13.2 14.6"
            stroke="currentColor"
            strokeWidth="1.35"
          />
        </svg>
      );

    case "sklearn":
      return (
        <svg {...common}>
          <circle cx="10" cy="13.5" r="5.5" fill="#F89939" fillOpacity="0.9" />
          <circle cx="15.5" cy="9.2" r="4.2" fill="#3499CD" fillOpacity="0.9" />
        </svg>
      );

    case "git":
      return (
        <svg {...common}>
          <rect
            x="12"
            y="2.6"
            width="13.3"
            height="13.3"
            rx="2.4"
            transform="rotate(45 12 2.6)"
            fill="#F05032"
          />
          <circle cx="10.2" cy="8.8" r="1.4" fill="#FFFFFF" />
          <circle cx="10.2" cy="15.4" r="1.4" fill="#FFFFFF" />
          <circle cx="14.8" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M10.2 10.2V14M11.2 9.6L13.8 11.4" stroke="#FFFFFF" strokeWidth="1.35" />
        </svg>
      );

    case "gcp":
      return (
        <svg {...common}>
          <path
            d="M15.4 8.2C14.5 6.3 12.6 5 10.4 5C7.4 5 5 7.4 5 10.4C5 10.6 5 10.8 5 11C3.6 11.6 2.6 13 2.6 14.6C2.6 16.8 4.4 18.6 6.6 18.6H16.8C19.3 18.6 21.4 16.5 21.4 14C21.4 11.6 19.6 9.6 17.2 9.4C16.7 8.9 16.1 8.5 15.4 8.2Z"
            stroke="#4285F4"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M9.6 18.6H16.8C19.3 18.6 21.4 16.5 21.4 14"
            stroke="#EA4335"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <path
            d="M5 11C3.6 11.6 2.6 13 2.6 14.6C2.6 16.8 4.4 18.6 6.6 18.6H9.6"
            stroke="#34A853"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <path
            d="M15.4 8.2C16.1 8.5 16.7 8.9 17.2 9.4"
            stroke="#FBBC05"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "pandas-numpy":
      return (
        <svg {...common}>
          <rect x="6.5" y="4" width="2.6" height="6.2" rx="0.8" fill="#4D77CF" />
          <rect x="6.5" y="11.6" width="2.6" height="2.4" rx="0.8" fill="#E70488" />
          <rect x="6.5" y="15.2" width="2.6" height="4.8" rx="0.8" fill="#4D77CF" />
          <rect x="11.2" y="6.8" width="2.6" height="11.2" rx="0.8" fill="#4DABCF" />
          <rect x="15.9" y="4" width="2.6" height="4.6" rx="0.8" fill="#4D77CF" />
          <rect x="15.9" y="9.8" width="2.6" height="2.4" rx="0.8" fill="#FFCA00" />
          <rect x="15.9" y="13.4" width="2.6" height="6.6" rx="0.8" fill="#4D77CF" />
        </svg>
      );

    case "jupyter":
      return (
        <svg {...common}>
          <path
            d="M4.5 9.2C6.4 6.6 17.6 6.6 19.5 9.2"
            stroke="#F37626"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M4.5 14.8C6.4 17.4 17.6 17.4 19.5 14.8"
            stroke="#F37626"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="17.8" cy="5.5" r="1.4" fill="#9E9E9E" />
          <circle cx="6.2" cy="18.2" r="1.6" fill="#767676" />
          <circle cx="17.5" cy="19.2" r="1" fill="#9E9E9E" />
        </svg>
      );

    case "figma":
      return (
        <svg {...common}>
          <path d="M8.8 3H12V8.8H8.8C7.2 8.8 5.9 7.5 5.9 5.9C5.9 4.3 7.2 3 8.8 3Z" fill="#F24E1E" />
          <path
            d="M12 3H15.2C16.8 3 18.1 4.3 18.1 5.9C18.1 7.5 16.8 8.8 15.2 8.8H12V3Z"
            fill="#FF7262"
          />
          <path
            d="M8.8 8.8H12V14.6H8.8C7.2 14.6 5.9 13.3 5.9 11.7C5.9 10.1 7.2 8.8 8.8 8.8Z"
            fill="#A259FF"
          />
          <circle cx="15" cy="11.7" r="2.9" fill="#1ABCFE" />
          <path
            d="M8.8 14.6H12V17.5C12 19.1 10.7 20.4 9.1 20.4C7.5 20.4 6.2 19.1 6.2 17.5C6.2 15.9 7.3 14.6 8.8 14.6Z"
            fill="#0ACF83"
          />
        </svg>
      );

    case "cpp-java":
      return (
        <svg {...common}>
          <path
            d="M12 3L19.5 7.3V16.7L12 21L4.5 16.7V7.3L12 3Z"
            stroke="#659AD2"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.6 9.8L7.4 12L9.6 14.2M14.4 9.8L16.6 12L14.4 14.2M12.6 9.2L11.4 14.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="6" stroke="var(--primary)" strokeWidth="1.6" />
        </svg>
      );
  }
}
