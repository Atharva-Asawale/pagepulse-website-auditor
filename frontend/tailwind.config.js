/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#0B0F19",
        cardBg: "#111827",
        borderSubtle: "#1F2937",
        pulsePrimary: "#3B82F6",
        pulsePrimaryHover: "#2563EB",
        accentGreen: "#10B981",
        accentYellow: "#F59E0B",
        accentRed: "#EF4444"
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif']
      }
    },
  },
  plugins: [],
}
