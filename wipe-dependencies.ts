import { readFileSync, writeFileSync } from "node:fs"

// Resets every dependency range in package.json to "*" so the next
// `npm update` (see the update:packages script) resolves the latest
// allowed versions from scratch.

interface PackageJson {
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
}

function wipeDependencyVersions(
  dependencies: Record<string, string> | undefined
) {
  if (!dependencies) {
    return
  }
  for (const name of Object.keys(dependencies)) {
    dependencies[name] = "*"
  }
}

const packageJson = JSON.parse(
  readFileSync("package.json", "utf8")
) as PackageJson

wipeDependencyVersions(packageJson.dependencies)
wipeDependencyVersions(packageJson.devDependencies)
writeFileSync("package.json", `${JSON.stringify(packageJson, null, 2)}\n`)
