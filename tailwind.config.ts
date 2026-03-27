import type { Config } from "tailwindcss"
import tokens from "./tokens/design-tokens.json" assert { type: "json" }
// const tokens: any = require("./tokens/design-tokens.json")
const typedTokens = tokens as {
    colors: Record<string, string>
    spacing: Record<string, string>
    radius: Record<string, string>
}

const config: Config = {
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./stories/**/*.{ts,tsx}"
    ],
    theme: {
        extend: {
            colors: typedTokens.colors,
            spacing: typedTokens.spacing,
            borderRadius: typedTokens.radius
        }
    },
    plugins: []
}

export default config