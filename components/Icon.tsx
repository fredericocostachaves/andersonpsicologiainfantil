import type { SVGProps } from "react";
import type { IconName } from "@/lib/site";

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 24, ...props }: IconProps) {
  const common: SVGProps<SVGSVGElement> = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    ...props,
  };

  switch (name) {
    case "child":
      return (
        <svg {...common}>
          <circle cx="12" cy="7" r="3" />
          <path d="M5 21a7 7 0 0 1 14 0" />
          <path d="M9.5 4.5 12 3l2.5 1.5" />
        </svg>
      );
    case "chat":
      return (
        <svg {...common}>
          <path d="M21 12a8 8 0 0 1-8 8H7l-4 2 1.4-4.2A8 8 0 1 1 21 12Z" />
          <path d="M8.5 11.5h7M8.5 14.5h4" />
        </svg>
      );
    case "puzzle":
      return (
        <svg {...common}>
          <path d="M10 4a2 2 0 1 1 4 0v1h3a1 1 0 0 1 1 1v3h1a2 2 0 1 1 0 4h-1v3a1 1 0 0 1-1 1h-3v1a2 2 0 1 1-4 0v-1H7a1 1 0 0 1-1-1v-3H5a2 2 0 1 1 0-4h1V6a1 1 0 0 1 1-1h3V4Z" />
        </svg>
      );
    case "brain":
      return (
        <svg {...common}>
          <path d="M9.5 4a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.6A3 3 0 0 0 8 18a3 3 0 0 0 4 2.5V4.5A2 2 0 0 0 9.5 4Z" />
          <path d="M14.5 4a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.6A3 3 0 0 1 16 18a3 3 0 0 1-4 2.5V4.5A2 2 0 0 1 14.5 4Z" />
        </svg>
      );
    case "sprout":
      return (
        <svg {...common}>
          <path d="M12 21v-9" />
          <path d="M12 12c0-4 2.5-6.5 7-6.5 0 4.5-2.5 7-7 7" />
          <path d="M12 14c0-3.2-2-5.2-5.5-5.2 0 3.7 2 5.7 5.5 5.7" />
          <path d="M6 21h12" />
        </svg>
      );
    case "family":
      return (
        <svg {...common}>
          <circle cx="8" cy="7" r="2.5" />
          <circle cx="16.5" cy="8.5" r="2" />
          <path d="M3 20a5 5 0 0 1 10 0" />
          <path d="M13.5 20a4 4 0 0 1 7.5-1.8" />
        </svg>
      );
    case "book":
      return (
        <svg {...common}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" />
          <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
          <path d="M9 8h7" />
        </svg>
      );
    case "clipboard":
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4h6v3H9z" />
          <path d="m9 13 2 2 4-4" />
        </svg>
      );
    case "blocks":
      return (
        <svg {...common}>
          <rect x="3" y="13" width="8" height="8" rx="1.5" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" />
          <rect x="8" y="3" width="8" height="8" rx="1.5" />
        </svg>
      );
    case "bulb":
      return (
        <svg {...common}>
          <path d="M9 18h6M10 21h4" />
          <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" />
        </svg>
      );
    case "school":
      return (
        <svg {...common}>
          <path d="m3 9 9-5 9 5-9 5-9-5Z" />
          <path d="M7 11v5c2.5 2 7.5 2 10 0v-5" />
          <path d="M21 9v6" />
        </svg>
      );
    case "pencil":
      return (
        <svg {...common}>
          <path d="M4 20h4l11-11a2.8 2.8 0 0 0-4-4L4 16v4Z" />
          <path d="m13.5 6.5 4 4" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 21s7-5.5 7-11.5a7 7 0 1 0-14 0C5 15.5 12 21 12 21Z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common} strokeWidth={1.6}>
          <path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.5 18.6l-4 .9Z" />
          <path d="M9 8.8c.2-.5.8-.5 1-.1l.6 1.4c.1.4 0 .7-.3.9l-.5.4c.4 1 1.2 1.8 2.2 2.3l.4-.5c.2-.3.6-.4.9-.2l1.4.6c.4.2.4.8-.1 1-1.2.6-2.7.2-4.1-.9-1.3-1-2.3-2.5-2.5-4 0-.4.1-.7.3-.9Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common} strokeWidth={1.6}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="m10 9.5 5 2.5-5 2.5v-5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} strokeWidth={1.6}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
  }
}
