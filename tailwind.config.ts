import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#111827", panel: "#172033", line: "#334155" }, boxShadow: { glow: "0 0 50px rgba(59,130,246,.2)" } } }, plugins: [] } satisfies Config;
