import fs from "fs"
import path from "path"

// Guards the token pairs that carry real text: if a token value drifts,
// the failing pair names the exact foreground/background combination to
// fix instead of a vague contrast regression.
function readTokenValues() {
  const css = fs.readFileSync(path.join(__dirname, "tailwind.css"), "utf8")
  const tokenValues = {}
  for (const match of css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\b/gi)) {
    tokenValues[match[1]] = match[2]
  }
  return tokenValues
}

function getLinearChannel(channelValue) {
  return channelValue <= 0.03928
    ? channelValue / 12.92
    : Math.pow((channelValue + 0.055) / 1.055, 2.4)
}

function getRelativeLuminance(hexColor) {
  const red = getLinearChannel(parseInt(hexColor.slice(1, 3), 16) / 255)
  const green = getLinearChannel(parseInt(hexColor.slice(3, 5), 16) / 255)
  const blue = getLinearChannel(parseInt(hexColor.slice(5, 7), 16) / 255)
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

function getContrastRatio(firstHex, secondHex) {
  const firstLuminance = getRelativeLuminance(firstHex)
  const secondLuminance = getRelativeLuminance(secondHex)
  const lighterLuminance = Math.max(firstLuminance, secondLuminance)
  const darkerLuminance = Math.min(firstLuminance, secondLuminance)
  return (lighterLuminance + 0.05) / (darkerLuminance + 0.05)
}

const tokenValues = readTokenValues()
const WHITE_HEX = "#ffffff"

function resolveColor(tokenName) {
  return tokenName === "white" ? WHITE_HEX : tokenValues[tokenName]
}

// Normal-size text pairs in shipped UI. The two text-muted-on-raised
// entries cover placeholder text in the command palette input.
const NORMAL_TEXT_PAIRS = [
  ["text", "canvas"],
  ["text", "surface"],
  ["text", "surface-raised"],
  ["text-muted", "canvas"],
  ["text-muted", "surface"],
  ["text-muted", "surface-raised"],
  ["heading", "canvas"],
  ["heading", "surface"],
  ["accent-hover", "canvas"],
  ["accent-hover", "surface"],
  ["success", "canvas"],
  ["success", "surface"],
  ["success", "surface-raised"],
  ["info", "canvas"],
  ["info", "surface"],
  ["info-hover", "canvas"],
  ["white", "accent-strong"],
  ["canvas", "info"],
  ["canvas", "success"],
  ["canvas", "text-muted"],
]

// Large display text and graphical indicators only need 3:1.
const LARGE_TEXT_PAIRS = [
  ["accent", "canvas"],
  ["info", "surface-raised"],
  ["accent-hover", "surface-raised"],
  ["gold", "canvas"],
]

describe("design token contrast", () => {
  test.each(NORMAL_TEXT_PAIRS)(
    "%s on %s is at least 4.5:1 for normal text",
    (foregroundToken, backgroundToken) => {
      const ratio = getContrastRatio(
        resolveColor(foregroundToken),
        resolveColor(backgroundToken)
      )
      expect(ratio).toBeGreaterThanOrEqual(4.5)
    }
  )

  test.each(LARGE_TEXT_PAIRS)(
    "%s on %s is at least 3:1 for large text",
    (foregroundToken, backgroundToken) => {
      const ratio = getContrastRatio(
        resolveColor(foregroundToken),
        resolveColor(backgroundToken)
      )
      expect(ratio).toBeGreaterThanOrEqual(3)
    }
  )
})
