/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./stitch_chat_interface/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        "primary": "#005A9C",
        "background-light": "#F0F2F5",
        "background-dark": "#101922",
        "accent": "#00C49A"
      },
      fontFamily: {
        "display": ["Inter", "Noto Sans", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}