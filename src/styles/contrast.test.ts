import fs from "fs"
import path from "path"

// Guards the token pairs that carry real text: if a token value drifts,
// the failing pair names the exact foreground/background combination to
// fix instead of a vague contrast regression. Dark and light blocks are
// parsed separately so the light remap cannot silently overwrite the
// dark values these pairs were tuned against.
function readTokenValuesForBlock(
  blockSelector: string
): Record<string, string> {
  const css = fs.readFileSync(path.join(__dirname, "tailwind.css"), "utf8")
  const selectorIndex = css.indexOf(blockSelector)
  if (selectorIndex === -1) {
    throw new Error(`Token block not found: ${blockSelector}`)
  }
  const openingBraceIndex = css.indexOf("{", selectorIndex)
  let braceDepth = 0
  let closingBraceIndex = -1
  for (
    let braceIndex = openingBraceIndex;
    braceIndex < css.length;
    braceIndex++
  ) {
    if (css[braceIndex] === "{") {
      braceDepth++
    } else if (css[braceIndex] === "}") {
      braceDepth--
      if (braceDepth === 0) {
        closingBraceIndex = braceIndex
        break
      }
    }
  }
  const blockBody = css.slice(openingBraceIndex + 1, closingBraceIndex)
  const tokenValues: Record<string, string> = {}
  for (const match of blockBody.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\b/gi)) {
    const [, tokenName, tokenValue] = match
    if (tokenName && tokenValue) {
      tokenValues[tokenName] = tokenValue
    }
  }
  return tokenValues
}

function getLinearChannel(channelValue: number): number {
  return channelValue <= 0.03928
    ? channelValue / 12.92
    : Math.pow((channelValue + 0.055) / 1.055, 2.4)
}

function getRelativeLuminance(hexColor: string): number {
  const red = getLinearChannel(parseInt(hexColor.slice(1, 3), 16) / 255)
  const green = getLinearChannel(parseInt(hexColor.slice(3, 5), 16) / 255)
  const blue = getLinearChannel(parseInt(hexColor.slice(5, 7), 16) / 255)
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

function getContrastRatio(firstHex: string, secondHex: string): number {
  const firstLuminance = getRelativeLuminance(firstHex)
  const secondLuminance = getRelativeLuminance(secondHex)
  const lighterLuminance = Math.max(firstLuminance, secondLuminance)
  const darkerLuminance = Math.min(firstLuminance, secondLuminance)
  return (lighterLuminance + 0.05) / (darkerLuminance + 0.05)
}

const darkTokenValues = readTokenValuesForBlock(":root {")
const lightTokenValues = readTokenValuesForBlock(':root[data-theme="light"] {')
const WHITE_HEX = "#ffffff"

function resolveColor(
  tokenName: string,
  tokenValues: Record<string, string>
): string {
  if (tokenName === "white") {
    return WHITE_HEX
  }
  const tokenValue = tokenValues[tokenName]
  if (tokenValue === undefined) {
    throw new Error(`Unknown design token: ${tokenName}`)
  }
  return tokenValue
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

// Light mirrors the dark pairs and adds the nav ground plus the pairs
// that only arise on light surfaces (hovered links, raised cards).
const LIGHT_NORMAL_TEXT_PAIRS = [
  ...NORMAL_TEXT_PAIRS,
  ["text", "nav"],
  ["text-muted", "nav"],
  ["heading", "surface-raised"],
  ["heading", "nav"],
  ["accent-hover", "surface-raised"],
  ["accent-hover", "nav"],
  ["info", "surface-raised"],
  ["info", "nav"],
  ["info-hover", "surface"],
  ["info-hover", "surface-raised"],
]

const LIGHT_LARGE_TEXT_PAIRS = [
  ["accent", "surface"],
  ["accent", "surface-raised"],
  ["accent", "nav"],
  ["gold", "surface"],
  ["gold", "surface-raised"],
]

describe("design token contrast (dark)", () => {
  test.each(NORMAL_TEXT_PAIRS)(
    "%s on %s is at least 4.5:1 for normal text",
    (foregroundToken, backgroundToken) => {
      const ratio = getContrastRatio(
        resolveColor(foregroundToken, darkTokenValues),
        resolveColor(backgroundToken, darkTokenValues)
      )
      expect(ratio).toBeGreaterThanOrEqual(4.5)
    }
  )

  test.each(LARGE_TEXT_PAIRS)(
    "%s on %s is at least 3:1 for large text",
    (foregroundToken, backgroundToken) => {
      const ratio = getContrastRatio(
        resolveColor(foregroundToken, darkTokenValues),
        resolveColor(backgroundToken, darkTokenValues)
      )
      expect(ratio).toBeGreaterThanOrEqual(3)
    }
  )
})

describe("design token contrast (light)", () => {
  // A role missing from the light block would silently fall back to its
  // dark value on a light ground, so parity is asserted explicitly.
  test("light block redefines every dark role", () => {
    expect(Object.keys(lightTokenValues).sort()).toEqual(
      Object.keys(darkTokenValues).sort()
    )
  })

  test.each(LIGHT_NORMAL_TEXT_PAIRS)(
    "%s on %s is at least 4.5:1 for normal text",
    (foregroundToken, backgroundToken) => {
      const ratio = getContrastRatio(
        resolveColor(foregroundToken, lightTokenValues),
        resolveColor(backgroundToken, lightTokenValues)
      )
      expect(ratio).toBeGreaterThanOrEqual(4.5)
    }
  )

  test.each(LIGHT_LARGE_TEXT_PAIRS)(
    "%s on %s is at least 3:1 for large text",
    (foregroundToken, backgroundToken) => {
      const ratio = getContrastRatio(
        resolveColor(foregroundToken, lightTokenValues),
        resolveColor(backgroundToken, lightTokenValues)
      )
      expect(ratio).toBeGreaterThanOrEqual(3)
    }
  )
})
