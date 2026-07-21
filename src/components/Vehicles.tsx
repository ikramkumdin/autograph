// Cute side-view vehicles for the gamified setup route.
type Props = { className?: string };

export function Train({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden>
      <circle cx="14" cy="5" r="3" fill="#cdbba6" opacity="0.7" />
      <circle cx="19" cy="2.5" r="2" fill="#cdbba6" opacity="0.6" />
      <rect x="10" y="9" width="6" height="6" rx="1" fill="#3f3a44" />
      <path d="M6 15 H40 a7 7 0 0 1 7 7 V30 H6 Z" fill="#cf9296" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <rect x="33" y="18" width="9" height="7" rx="1.5" fill="#bfe7ff" />
      <rect x="11" y="19" width="15" height="5" rx="2" fill="#fff" opacity="0.75" />
      <circle cx="15" cy="32" r="4" fill="#2c2a26" stroke="#fff" strokeWidth="1.5" />
      <circle cx="29" cy="32" r="4" fill="#2c2a26" stroke="#fff" strokeWidth="1.5" />
      <circle cx="41" cy="32" r="3.2" fill="#2c2a26" stroke="#fff" strokeWidth="1.5" />
    </svg>
  );
}

export function Bus({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden>
      <rect x="6" y="11" width="48" height="19" rx="5" fill="#c9a24a" stroke="#fff" strokeWidth="2" />
      <g fill="#bfe7ff">
        <rect x="11" y="15" width="8" height="7" rx="1.5" />
        <rect x="22" y="15" width="8" height="7" rx="1.5" />
        <rect x="33" y="15" width="8" height="7" rx="1.5" />
        <rect x="44" y="15" width="6" height="7" rx="1.5" />
      </g>
      <rect x="6" y="24" width="48" height="3" fill="#e0a92f" />
      <circle cx="18" cy="32" r="4.5" fill="#2c2a26" stroke="#fff" strokeWidth="1.5" />
      <circle cx="43" cy="32" r="4.5" fill="#2c2a26" stroke="#fff" strokeWidth="1.5" />
    </svg>
  );
}

export function SportsCar({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden>
      <path
        d="M4 30 L4 26 L16 23 Q22 16 32 16 L42 16 Q50 17 56 25 L60 27 Q61 30 58 30 Z"
        fill="#c07a6a"
        stroke="#fff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M20 22 Q25 18 31 18 L39 18 Q44 19 47 23 Z" fill="#bfe7ff" />
      <circle cx="18" cy="31" r="5" fill="#2c2a26" stroke="#fff" strokeWidth="1.6" />
      <circle cx="46" cy="31" r="5" fill="#2c2a26" stroke="#fff" strokeWidth="1.6" />
      <circle cx="18" cy="31" r="1.6" fill="#cfcfcf" />
      <circle cx="46" cy="31" r="1.6" fill="#cfcfcf" />
    </svg>
  );
}

export function Plane({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden>
      <path d="M30 14 L44 8 L40 18 Z" fill="#5f7f96" />
      <ellipse cx="30" cy="22" rx="24" ry="6.5" fill="#fff" stroke="#8ba7bd" strokeWidth="2" />
      <path d="M8 22 L2 26 L10 25 Z" fill="#8ba7bd" />
      <path d="M28 22 L40 30 L44 30 L34 22 Z" fill="#cde8f7" stroke="#8ba7bd" strokeWidth="1.2" strokeLinejoin="round" />
      <g fill="#bfe7ff">
        <circle cx="20" cy="22" r="1.6" />
        <circle cx="26" cy="22" r="1.6" />
        <circle cx="32" cy="22" r="1.6" />
      </g>
      <circle cx="52" cy="22" r="2.4" fill="#bfe7ff" />
    </svg>
  );
}

export const VEHICLES = {
  train: Train,
  bus: Bus,
  car: SportsCar,
  plane: Plane,
} as const;

export type VehicleKey = keyof typeof VEHICLES;
