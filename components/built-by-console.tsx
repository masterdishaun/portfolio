"use client";
import { useEffect } from "react";

export default function BuiltByConsole() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const w = window as typeof window & { __plutoCredit?: boolean };
    if (w.__plutoCredit) return;
    w.__plutoCredit = true;

    const title = "Pluto — site by dishauncodjoe.com";
    const url = "https://dishauncodjoe.com";

    // eslint-disable-next-line no-console
    console.log(
      `%c${title}%c\n${url}`,
      "background:#0B0D17;color:#FF6A3D;padding:6px 10px;border-radius:6px;font-weight:600;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;",
      "color:#0B0D17;background:#C8FF3E;padding:4px 8px;border-radius:4px;font-family:monospace;font-size:12px;"
    );
  }, []);
  return null;
}
