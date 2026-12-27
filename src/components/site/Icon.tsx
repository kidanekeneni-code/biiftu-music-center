const paths: Record<string, string> = {
  keys: "M3 5h18v14H3z M7 5v9 M11 5v9 M15 5v9 M19 5v9 M3 14h18",
  guitar: "M14 4l6 6 M17 7l-6 6 M11 13a4 4 0 1 0-1 5l3-3a3 3 0 0 0-2-2z",
  mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5 11a7 7 0 0 0 14 0 M12 18v3",
  sliders: "M6 3v18 M12 3v18 M18 3v18 M4 8h4 M10 15h4 M16 6h4",
  speaker: "M6 3h12v18H6z M12 14m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M12 7h.01",
  music:
    "M9 18V5l12-2v13 M6 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M18 16m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
  book: "M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z M20 4h-7a3 3 0 0 0-3 3",
  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z M12 10m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  phone: "M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z",
  calendar: "M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4",
};
export function Icon({ name, className = "h-8 w-8" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`text-primary ${className}`}
      aria-hidden="true"
    >
      <path d={paths[name] ?? paths["music"]} />
    </svg>
  );
}
