const paths = {
  focus: 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  left: 'M19 12H5m6-6-6 6 6 6',
  up: 'M6 18 18 6M6 6h12v12',
  down: 'M12 4v16m-6-6 6 6 6-6',
  plus: 'M5 12h14m-7-7v14',
  minus: 'M5 12h14',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  check: 'm5 12 4 4L19 6',
  mug: 'M4 8h12v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Zm12 2h2a3 3 0 0 1 0 6h-2M8 11v6m4-6v6M4 8C1 5 4 2 7 4c1-3 5-3 6 0 3-2 6 1 3 4',
  menu: 'M3 7h18M3 12h18M3 17h18',
  close: 'm5 5 14 14m0-14L5 19',
  play: 'm8 5 11 7-11 7Z',
  pause: 'M8 5v14m8-14v14',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l4 2',
  copy: 'M9 9h11v12H9zM5 16H3V3h12v2',
};
export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Spark() {
  return (
    <span className="spark" aria-hidden="true">
      ✳
    </span>
  );
}
export function Logo() {
  return (
    <a className="logo" href="#top" aria-label="MINI BAR — в начало">
      <i aria-hidden="true">✷</i> MINI BAR
    </a>
  );
}
