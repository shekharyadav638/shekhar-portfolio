"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/data/profile";

function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 1000);
  return () => clearInterval(id);
}

const fmt = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: profile.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());

/** Live local time in Delhi. Renders a placeholder on the server. */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, fmt, () => "--:--:--");
  return (
    <time className="tabular" suppressHydrationWarning>
      {time}
    </time>
  );
}

export function Year() {
  const year = useSyncExternalStore(
    () => () => {},
    () => String(new Date().getFullYear()),
    () => "",
  );
  return <>{year}</>;
}
