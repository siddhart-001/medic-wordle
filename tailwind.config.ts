import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        tile: {
          base: "#e5e7eb",
          correct: "#6aaa64",
          present: "#c9b458",
          absent: "#787c7e"
        }
      }
    }
  },
  plugins: []
}
export default config
