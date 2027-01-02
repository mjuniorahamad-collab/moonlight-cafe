const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function PhoneIcon({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 24 24">
      <path d="M7.2 3.5 10 8.2 7.8 10a15.2 15.2 0 0 0 6.2 6.2l1.8-2.2 4.7 2.8-.8 3.1c-.2.7-.9 1.2-1.6 1.1C9.7 20.3 3.7 14.3 3 6.9c-.1-.7.4-1.4 1.1-1.6l3.1-1.8Z" />
    </svg>
  );
}

export function ChatIcon({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 24 24">
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3.5 20l1.2-4.1a8.5 8.5 0 1 1 15.8-4.4Z" />
      <path d="M8 9.5h8M8 13h5" />
    </svg>
  );
}

export function CalendarIcon({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 24 24">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M7.5 3v4M16.5 3v4M3.5 10h17M8 14h2M14 14h2M8 17h2" />
    </svg>
  );
}

export function ArrowUpRight({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 24 24">
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

export function MapPinIcon({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 24 24">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function ClockIcon({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}
