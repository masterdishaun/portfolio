"use client";
import { useEffect } from "react";

export function ConsoleCredit() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const w = window as unknown as { __luxtonCredit?: boolean };
    if (w.__luxtonCredit) return;
    w.__luxtonCredit = true;

    const title = "Luxton Solicitors";
    const tagline = "Counsel with conviction. Outcomes that endure.";
    const credit = "Built by dishauncodjoe.com";
    const url = "https://dishauncodjoe.com";

    console.log(
      `%c${title}%c\n${tagline}\n\n%c${credit}%c → ${url}`,
      "font: 700 22px 'Fraunces', Georgia, serif; color:#0E1A14; background:#F3EEE2; padding:8px 14px; border-left:3px solid #B8985C;",
      "font: 400 13px 'Inter', sans-serif; color:#2A3A32; padding:4px 0;",
      "font: 600 12px 'Inter', sans-serif; color:#B8985C; letter-spacing:0.12em; text-transform:uppercase;",
      "font: 400 12px 'Inter', sans-serif; color:#0E1A14; text-decoration:underline;"
    );
  }, []);

  return null;
}
