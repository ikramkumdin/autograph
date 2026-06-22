"use client";

import { useEffect, useState, type ReactNode } from "react";
import { StarSticker } from "@/components/Stickers";
import { VEHICLES, type VehicleKey } from "@/components/Vehicles";

type Tab = { id: string; label: string; done: boolean };

const VEHICLE_KEYS: VehicleKey[] = ["train", "bus", "car", "plane"];
const STORAGE_KEY = "autograph:vehicle";

// A little fluffy cloud (a few overlapping blobs).
function Cloud({ className = "" }: { className?: string }) {
  return (
    <span className={`absolute ${className}`} aria-hidden>
      <span className="absolute bottom-0 left-0 h-2.5 w-2.5 rounded-full bg-white/85" />
      <span className="absolute bottom-0 left-2 h-3.5 w-3.5 rounded-full bg-white/90" />
      <span className="absolute bottom-0 left-5 h-2.5 w-2.5 rounded-full bg-white/85" />
      <span className="absolute bottom-0 left-1 h-2 w-6 rounded-full bg-white/85" />
    </span>
  );
}

// Route styling per vehicle: rails, road, racetrack, or sky path.
function Route({ vehicle }: { vehicle: VehicleKey }) {
  if (vehicle === "train") {
    return (
      <div className="relative h-4">
        {/* wooden ties */}
        <div
          className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2"
          style={{
            background:
              "repeating-linear-gradient(90deg,#9b7b4a 0 3px,transparent 3px 14px)",
          }}
        />
        {/* two steel rails */}
        <div className="absolute inset-x-0 top-[3px] h-[2px] rounded bg-[#8a8a8a]" />
        <div className="absolute inset-x-0 bottom-[3px] h-[2px] rounded bg-[#8a8a8a]" />
      </div>
    );
  }
  if (vehicle === "plane") {
    return (
      <div className="relative h-4">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dotted border-sky" />
        <Cloud className="left-[16%] top-[-6px]" />
        <Cloud className="left-[46%] top-[2px] scale-75" />
        <Cloud className="left-[78%] top-[-4px] scale-90" />
      </div>
    );
  }
  if (vehicle === "car") {
    return (
      <div className="relative h-5">
        {/* red/white kerbs */}
        <div
          className="absolute inset-x-0 top-0 h-1"
          style={{
            background:
              "repeating-linear-gradient(90deg,#ef5d5d 0 7px,#fff 7px 14px)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1"
          style={{
            background:
              "repeating-linear-gradient(90deg,#ef5d5d 0 7px,#fff 7px 14px)",
          }}
        />
        {/* asphalt + center dashes */}
        <div className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 bg-[#3a3d42]" />
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-white/85" />
      </div>
    );
  }
  // bus: plain road with yellow center dashes + grey curbs
  return (
    <div className="relative h-4">
      <div className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 rounded-full bg-[#5b5f66]" />
      <div className="absolute inset-x-0 top-[2px] h-[2px] bg-black/15" />
      <div className="absolute inset-x-0 bottom-[2px] h-[2px] bg-black/15" />
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-sun" />
    </div>
  );
}

// Trailing exhaust behind the moving vehicle, themed per ride.
function Trail({ vehicle }: { vehicle: VehicleKey }) {
  const dot =
    vehicle === "plane"
      ? "bg-white/80"
      : vehicle === "train"
        ? "bg-[#cdbba6]"
        : "bg-black/15";
  return (
    <span className="mb-1.5 flex items-end gap-0.5">
      <span className={`h-1 w-1 rounded-full ${dot} opacity-50`} />
      <span className={`h-1.5 w-1.5 rounded-full ${dot} opacity-70`} />
      <span className={`h-2 w-2 rounded-full ${dot}`} />
    </span>
  );
}

// Checkered finish flag at the destination.
function FinishFlag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 28" className={className} aria-hidden>
      <line x1="3" y1="2" x2="3" y2="27" stroke="#3f3a44" strokeWidth="2" strokeLinecap="round" />
      <g>
        <rect x="4" y="2" width="16" height="12" fill="#fff" />
        <g fill="#2c2a26">
          <rect x="4" y="2" width="4" height="3" />
          <rect x="12" y="2" width="4" height="3" />
          <rect x="8" y="5" width="4" height="3" />
          <rect x="16" y="5" width="4" height="3" />
          <rect x="4" y="8" width="4" height="3" />
          <rect x="12" y="8" width="4" height="3" />
          <rect x="8" y="11" width="4" height="3" />
          <rect x="16" y="11" width="4" height="3" />
        </g>
      </g>
    </svg>
  );
}

export default function EditorTabs({
  tabs,
  panels,
  setupLabel,
  readyLabel,
}: {
  tabs: Tab[];
  panels: Record<string, ReactNode>;
  setupLabel: string;
  readyLabel: string;
}) {
  const firstUndone = tabs.find((tb) => !tb.done)?.id;
  const [active, setActive] = useState(firstUndone ?? tabs[0]?.id);
  const [vehicle, setVehicle] = useState<VehicleKey>("train");

  useEffect(() => {
    // Sync the saved preference after mount (kept out of initial state to avoid
    // a hydration mismatch with the server-rendered default).
    const saved = localStorage.getItem(STORAGE_KEY) as VehicleKey | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved && VEHICLE_KEYS.includes(saved)) setVehicle(saved);
  }, []);

  function pick(v: VehicleKey) {
    setVehicle(v);
    localStorage.setItem(STORAGE_KEY, v);
  }

  const done = tabs.filter((tb) => tb.done).length;
  const allDone = done === tabs.length;
  const undoneIdx = tabs.findIndex((tb) => !tb.done);
  const posIdx = undoneIdx === -1 ? tabs.length - 1 : undoneIdx;
  const vehicleLeft = ((posIdx + 0.5) / tabs.length) * 100;
  const Vehicle = VEHICLES[vehicle];

  return (
    <div>
      {/* progress header */}
      <div className="mb-3 flex items-center gap-2">
        {allDone && <StarSticker className="sticker h-6 w-6" />}
        <span className="font-hand text-2xl font-bold text-ink">
          {allDone ? readyLabel : setupLabel}
        </span>
        <span className="ml-auto rounded-full bg-ink/10 px-3 py-1 text-sm font-medium text-ink-soft">
          {done}/{tabs.length}
        </span>
      </div>

      {/* vehicle picker */}
      <div className="mb-1 flex items-center gap-2">
        {VEHICLE_KEYS.map((k) => {
          const V = VEHICLES[k];
          return (
            <button
              key={k}
              type="button"
              aria-label={k}
              aria-pressed={vehicle === k}
              onClick={() => pick(k)}
              className={`rounded-xl border p-1.5 transition-all ${
                vehicle === k
                  ? "border-ink bg-paper-2 card-lift"
                  : "border-black/10 opacity-50 hover:opacity-100"
              }`}
            >
              <V className="h-5 w-9" />
            </button>
          );
        })}
      </div>

      {/* the route */}
      <div className="relative mb-6 mt-9">
        {/* finish flag at the destination */}
        <div className="pointer-events-none absolute right-0 top-1 z-10 -translate-y-full">
          <FinishFlag className="h-7 w-6" />
        </div>

        {/* moving vehicle + trail */}
        <div
          className="absolute -top-7 z-10 flex items-end transition-all duration-700 ease-out"
          style={{ left: `${vehicleLeft}%`, transform: "translateX(-50%)" }}
        >
          <Trail vehicle={vehicle} />
          <Vehicle className="h-9 w-auto drop-shadow-[0_3px_3px_rgba(0,0,0,0.2)]" />
        </div>

        {/* route behind the stations */}
        <div className="pointer-events-none absolute inset-x-0 top-6 z-0">
          <Route vehicle={vehicle} />
        </div>

        {/* stations */}
        <div className="relative z-1 flex">
          {tabs.map((tb, i) => {
            const isActive = tb.id === active;
            return (
              <button
                key={tb.id}
                type="button"
                onClick={() => setActive(tb.id)}
                className="flex flex-1 flex-col items-center gap-1.5"
              >
                <span
                  className={`flex aspect-square h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-transform ${
                    isActive ? "scale-110" : ""
                  } ${
                    tb.done
                      ? "border-mint bg-mint/40"
                      : isActive
                        ? "border-ink bg-paper-2"
                        : "border-black/15 bg-paper-2"
                  }`}
                >
                  {tb.done ? (
                    <StarSticker className="h-7 w-7" />
                  ) : (
                    <span className="font-hand text-2xl font-bold text-ink">
                      {i + 1}
                    </span>
                  )}
                </span>
                <span
                  className={`whitespace-nowrap text-sm ${
                    isActive ? "font-bold text-ink" : "text-ink-soft"
                  }`}
                >
                  {tb.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* active panel */}
      <div>{panels[active]}</div>
    </div>
  );
}
