/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#ffffff",
        primary: "#000000",
        "primary-hover": "#1e293b",
        accent: "#000000",
        "text-main": "#000000",
        "text-muted": "#475569",
        "text-dim": "#94a3b8",
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'system-ui', '-apple-system', 'sans-serif'],
        space: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'liquid-gradient': "radial-gradient(at 0% 0%, hsla(210, 100%, 98%, 1) 0, transparent 50%), radial-gradient(at 50% 0%, hsla(225, 100%, 99%, 1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(339, 0%, 100%, 1) 0, transparent 50%)",
      },
      boxShadow: {
        'glass': '0 4px 24px rgba(0, 0, 0, 0.04)',
        'glass-hover': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'flat': '0 4px 12px rgba(0, 0, 0, 0.05)',
      },
      transitionProperty: {
        'smooth': 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      }
    },
  },
  plugins: [],
}
