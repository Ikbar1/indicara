const marks = {
  design: "M14 4l6 6M4 14 16 2a2 2 0 0 1 3 0l3 3a2 2 0 0 1 0 3L10 20l-8 2zM4 14l6 6",
  language: "M2 5h12M8 2v3m4 0c0 6-5 10-10 12m2-9c1 3 4 6 7 7m1 6 5-13 5 13m-8-4h6",
  video: "M4 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm13 5 5-3v10l-5-3",
  marketing: "M3 9h5l12-6v18L8 15H3zM8 9v6m-4 0 2 6h4l-2-6",
  health: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
  chain: "M9 15l6-6M7 12l-2 2a4 4 0 1 0 5 6l3-3m-2-10 3-3a4 4 0 1 1 6 6l-3 3",

  up: "M5 19 19 5M6 5h13v13",
  right: "M3 12h18m-8-8 8 8-8 8",
  back: "M21 12H3m8-8-8 8 8 8",
  down: "M12 3v18M4 13l8 8 8-8",
  close: "M5 5l14 14M5 19 19 5",
  menu: "M3 8h18M3 16h18",
  plus: "M12 4v16M4 12h16",
  plan: "M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M17.5 3.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4zM16 5l3 3",
  gallery:
    "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM2 17l6-6 5 5 3-3 6 6M17.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z",
  layers: "m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  route:
    "M7 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm0 0h10a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h10m5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  team: "M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM2 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M16 4.2a4 4 0 0 1 0 7.6M18 15.2a5 5 0 0 1 4 4.8v1",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14M12 17h.01",
  mail: "M2 5h20v14H2zM2 6l10 7L22 6",
  copy: "M8 8h13v13H8zM16 5V3H3v13h2",
  check: "M3 12l6 6L21 6",
  chat: "M21.5 11.5c0 5-4.3 9-9.5 9-1.7 0-3.3-.4-4.7-1.1L2.5 21l1.4-4.9a8.5 8.5 0 0 1-1.4-4.6c0-5 4.3-9 9.5-9s9.5 4 9.5 9ZM8 12h.1m3.9 0h.1m3.9 0h.1",
  screen: "M2 4h20v13H2zM8 21h8M12 17v4M2 8h20",
  app: "M5 4q0-2 2-2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2zM11 18h2",
  school: "m1 9 11-6 11 6-11 6zM5 12v5q7 6 14 0v-5M22 10v7",
  bag: "M4 7h16l1 14H3zM8 10V6a4 4 0 0 1 8 0v4",
  search: "M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6",
  print: "M6 8V2h12v6M6 18H2V8h20v10h-4M6 14h12v8H6zM17 11h1",
};
export function Icon({ name, size = 20 }: { name: keyof typeof marks; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={marks[name]} />
    </svg>
  );
}
