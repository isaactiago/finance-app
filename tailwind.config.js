import { colors } from "./src/styles/color";

//ai eu poderia fazer assim extend: { colors }

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors,
    }, //é aqui aonde customiza as cores do twind, e tipografia tbm
  },
  plugins: [],
}
