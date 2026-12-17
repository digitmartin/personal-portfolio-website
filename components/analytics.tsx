"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const measurementId = "G-81YE0FN006";
const consentKey = "digital-martin-analytics-consent";

function initializeTag() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { send_page_view: false });
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export function Analytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(consentKey);
    if (stored === "granted") initializeTag();
    if (stored === "granted" || stored === "denied") setConsent(stored);
  }, []);

  useEffect(() => {
    if (!loaded || consent !== "granted") return;
    window.gtag("event", "page_view", {
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [loaded, consent, pathname]);

  function choose(value: "granted" | "denied") {
    if (value === "granted") initializeTag();
    localStorage.setItem(consentKey, value);
    setConsent(value);
    setSettingsOpen(false);
    if (value === "denied" && loaded) window.location.reload();
  }

  return <>
    {consent === "granted" && <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
      onLoad={() => {
        setLoaded(true);
      }}
    />}
    {(consent === null || settingsOpen) && <div role="dialog" aria-label="Analytics preference" className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-lg rounded-xl border border-slate-700 bg-slate-950 p-5 text-sm text-slate-100 shadow-2xl">
      <p>May we use Google Analytics to understand visits to this site? It loads only if you accept. You can change your choice later.</p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choose("denied")} className="rounded-lg border border-slate-600 px-4 py-2">Decline</button>
        <button type="button" onClick={() => choose("granted")} className="rounded-lg bg-blue-500 px-4 py-2 font-semibold text-white">Accept analytics</button>
      </div>
    </div>}
    {consent !== null && !settingsOpen && <button type="button" onClick={() => setSettingsOpen(true)} className="fixed bottom-2 right-2 z-[100] rounded-md bg-slate-950 px-2 py-1 text-xs text-slate-300 opacity-70 hover:opacity-100" aria-label="Change analytics preference">Analytics settings</button>}
  </>;
}
