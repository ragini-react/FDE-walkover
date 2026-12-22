/** Small monochrome line icons (20×20, currentColor). Decorative: always aria-hidden. */
const paths = {
  spark: <path d="M10 2.5l1.8 5.7 5.7 1.8-5.7 1.8L10 17.5l-1.8-5.7L2.5 10l5.7-1.8z" />,
  repeat: <path d="M4 7h11l-3-3M16 13H5l3 3" />,
  link: <><path d="M8.5 11.5l3-3" /><path d="M10 6l1.2-1.2a3 3 0 014.2 4.2L14 10.2M6 9.8l-1.2 1.2a3 3 0 004.2 4.2L10 14" /></>,
  grid: <><rect x="3" y="3" width="6" height="6" rx="1.5" /><rect x="11" y="3" width="6" height="6" rx="1.5" /><rect x="3" y="11" width="6" height="6" rx="1.5" /><path d="M14 11v6M11 14h6" /></>,
  chat: <><path d="M3.5 5.5a2 2 0 012-2h9a2 2 0 012 2v6a2 2 0 01-2 2H9l-3.5 3v-3a2 2 0 01-2-2z" /><path d="M7 8h6M7 10.5h4" /></>,
  pulse: <path d="M2.5 10h3l2-5 3 10 2-5h5" />,
  doc: <><path d="M6 2.5h6l3.5 3.5v11.5H6z" /><path d="M12 2.5V6h3.5M8.5 10h4.5M8.5 13h4.5" /></>,
  check: <path d="M4.5 10.5l3.5 3.5 7.5-8" />,
  arrow: <path d="M5 10h10M11 6l4 4-4 4" />,
  search: <><circle cx="9" cy="9" r="5" /><path d="M13 13l4 4" /></>,
  pen: <><path d="M12.5 4.5l3 3L7 16H4v-3z" /><path d="M10.5 6.5l3 3" /></>,
  code: <path d="M7.5 6L3.5 10l4 4M12.5 6l4 4-4 4" />,
  rocket: <><path d="M11.5 3.5c2.5 0 5 2.5 5 5L11 14l-5-5z" /><path d="M6 9l-2.5.5L3 12l2.5-.5M11 14l-.5 2.5L8 17l.5-2.5M12.5 7.5h.01" /></>,
  bolt: <path d="M11 2L4 11h5l-1 7 7-9h-5l1-7z" />,
  plus: <path d="M10 4.5v11M4.5 10h11" />,
  cup: <><path d="M3.5 9h10v3.5a4 4 0 01-4 4h-2a4 4 0 01-4-4z" /><path d="M13.5 10.5h1.25a2 2 0 010 4H13" /></>,
  mail: <><rect x="2.5" y="4.5" width="15" height="11" rx="2" /><path d="M3 5.5l7 5.5 7-5.5" /></>,
  phone: <path d="M5 3h2.5l1.5 4-2 1.25a8.5 8.5 0 004.75 4.75L13 11l4 1.5V15a2 2 0 01-2 2A12.5 12.5 0 013 5a2 2 0 012-2z" />,
  users: <><circle cx="7.5" cy="7" r="2.75" /><path d="M2.5 16.5a5 5 0 0110 0" /><path d="M13 4.5a2.6 2.6 0 010 5M14.5 12a4.5 4.5 0 013 4.5" /></>,
  coin: <><circle cx="10" cy="10" r="7" /><path d="M7.5 7h5M7.5 9.5h5M10.5 7c1.5 0 1.5 5-1 5h-1l3 3" /></>,
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
