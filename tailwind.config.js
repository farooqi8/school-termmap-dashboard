/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e40af',      // School blue
        ramadan: '#d97706',      // Gold accent
        exam: '#dc2626',         // Red
        holiday: '#16a34a',      // Green
        activity: '#2563eb',     // Blue
        meeting: '#eab308',      // Yellow
        deadline: '#ea580c',     // Orange
      },
    },
  },
  plugins: [],
}
