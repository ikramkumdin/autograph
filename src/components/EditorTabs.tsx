"use client";

import { useEffect, useState, type ReactNode } from "react";
import { StarSticker } from "@/components/Stickers";
import { VEHICLES, type VehicleKey } from "@/components/Vehicles";

type Tab = { id: string; label: string; done: boolean };

const VEHICLE_KEYS: VehicleKey[] = ["train", "bus", "car", "plane"];
const STORAGE_KEY = "autograph:vehicle";

// Route styling per vehicle: rails, road, racetrack, or sky path.
function Route({ vehicle }: { vehicle: VehicleKey }) {
  if (vehicle === "train") {
    return (
      <div className="relative h-3">
        <div
          className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2"
          style={{
            background:
              "repeating-linear-gradient(90deg,#9b7b4a 0 3px,transparent 3px 13px)",
          }}
        />
        <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded bg-[#777]" />
      </div>
    );
  }
  if (vehicle === "plane") {
    return (
      <div className="relative h-3">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-sky" />
        <div className="absolute left-[22%] top-0 h-2.5 w-6 rounded-full bg-white/85" />
        <div className="absolute left-[64%] top-1 h-2 w-5 rounded-full bg-white/70" />
      </div>
    );
  }
  // bus + car share a road, car gets darker asphalt + white dashes
  const asphalt = vehicle === "car" ? "bg-[#3a3d42]" : "bg-[#5b5f66]";
  const dash = vehicle === "car" ? "border-white/80" : "border-[#f5c64c]";
  return (
    <div className="relative h-3">
      <div
        className={`absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full ${asphalt}`}
      />
      <div
        className={`absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed ${dash}`}
      />
    </div>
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
        {/* moving vehicle */}
        <div
          className="absolute -top-7 z-10 transition-all duration-700 ease-out"
          style={{ left: `${vehicleLeft}%`, transform: "translateX(-50%)" }}
        >
          <Vehicle className="h-9 w-auto drop-shadow-[0_3px_3px_rgba(0,0,0,0.2)]" />
        </div>

        {/* route line behind the stations */}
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
