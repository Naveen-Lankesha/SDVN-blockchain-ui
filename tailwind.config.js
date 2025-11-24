/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "cyber-dark": "#0a0e27",
        "cyber-blue": "#00d9ff",
        "cyber-purple": "#b026ff",
        "cyber-green": "#39ff14",
        "cyber-red": "#ff073a",
        "cyber-yellow": "#ffed4e",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 5px #00d9ff, 0 0 10px #00d9ff" },
          "100%": {
            boxShadow: "0 0 10px #00d9ff, 0 0 20px #00d9ff, 0 0 30px #00d9ff",
          },
        },
      },
    },
  },
  plugins: [],
};
