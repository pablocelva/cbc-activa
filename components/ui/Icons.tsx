import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function baseProps(className = "h-5 w-5 shrink-0"): IconProps {
  return {
    "aria-hidden": true,
    focusable: false,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
  };
}

export function IconSprout({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <path d="M12 21V11" />
      <path d="M12 13C12 8.5 8.5 5.5 4 5.5c0 4.5 3 7.5 8 7.5Z" />
      <path d="M12 11c0-4 3-6.5 7.5-6.5 0 4-2.5 6.5-7.5 6.5Z" />
    </svg>
  );
}

export function IconWaves({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <path d="M2 8c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
      <path d="M2 13c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
      <path d="M2 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
    </svg>
  );
}

export function IconCompass({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2" />
    </svg>
  );
}

export function IconCalendar({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </svg>
  );
}

export function IconCheck({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <path d="M5 12.5 9.5 17 19 7.5" />
    </svg>
  );
}

export function IconChevronDown({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function IconHome({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.5 9.5V20h13V9.5" />
    </svg>
  );
}

export function IconUser({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

export function IconBook({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
    </svg>
  );
}

export function IconGrid({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
    </svg>
  );
}

export function IconPuzzle({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <path d="M10 4h4a2 2 0 0 1 2 2v1.5a1.5 1.5 0 1 0 0 3V12a2 2 0 0 1-2 2h-1.5a1.5 1.5 0 1 0-3 0H8a2 2 0 0 1-2-2v-1.5a1.5 1.5 0 1 1 0-3V6a2 2 0 0 1 2-2h2Z" />
      <path d="M6 14v4a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-4" />
    </svg>
  );
}

export function IconTrend({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <path d="M3 17 9 11l4 4 8-8" />
      <path d="M15 7h6v6" />
    </svg>
  );
}

export function IconStar({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <polygon points="12 3.5 14.7 9 20.8 9.9 16.4 14.2 17.4 20.3 12 17.4 6.6 20.3 7.6 14.2 3.2 9.9 9.3 9 12 3.5" />
    </svg>
  );
}

export function IconUsers({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 19.5a6.5 6.5 0 0 1 13 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16.5 14.5a5 5 0 0 1 5 5" />
    </svg>
  );
}

export function IconShield({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.7-3.8" />
    </svg>
  );
}

export function IconSettings({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2.2M12 18.8V21M4.2 7.5l1.9 1.1M17.9 15.4l1.9 1.1M4.2 16.5l1.9-1.1M17.9 8.6l1.9-1.1" />
    </svg>
  );
}

export function IconPanelLeftClose({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 4v16" />
      <path d="m15 9-3 3 3 3" />
    </svg>
  );
}

export function IconPanelLeftOpen({ className, ...props }: IconProps) {
  return (
    <svg {...baseProps(className)} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 4v16" />
      <path d="m13 9 3 3-3 3" />
    </svg>
  );
}
