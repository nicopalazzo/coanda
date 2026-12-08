// Repo check that needs no login (day-one kit, Node version: Node is on Coanda's approved list, Python is not).
// Checks: base files exist, the plugin version is semver and in CHANGELOG.md, an Unreleased section exists,
// private notes are not tracked, and in a pull request a code change also touches CHANGELOG.md and bumps
// the plugin version (Claude Code only picks up a change when the version changes).
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const MANIFEST = 'plugins/coanda/.claude-plugin/plugin.json'
const errors = []

const git = (...args) => {
  try {
    return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  } catch {
    return null
  }
}
const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

for (const name of ['README.md', 'AGENTS.md', 'CHANGELOG.md', 'DECISIONS.md', 'SERVICES.md', 'SECURITY.md',
  'LICENSE', '.gitignore', '.github/pull_request_template.md', MANIFEST]) {
  if (!existsSync(join(ROOT, name))) errors.push(`${name}: missing`)
}

let version = null
try {
  version = String(JSON.parse(readFileSync(join(ROOT, MANIFEST), 'utf8')).version ?? '')
  if (!/^\d+\.\d+\.\d+$/.test(version)) errors.push(`${MANIFEST}: version ${JSON.stringify(version)} is not semver`)
} catch (e) {
  errors.push(`${MANIFEST}: cannot read (${e.message})`)
}

const changelog = existsSync(join(ROOT, 'CHANGELOG.md')) ? readFileSync(join(ROOT, 'CHANGELOG.md'), 'utf8') : ''
if (!/^## \[?Unreleased\]?/m.test(changelog)) errors.push("CHANGELOG.md: no '## Unreleased' section")
if (version && !new RegExp(`^## \\[?${escape(version)}\\]?[:\\s]`, 'm').test(changelog)) {
  errors.push(`CHANGELOG.md: no entry for ${version}`)
}

for (const path of (git('ls-files') ?? '').split('\n')) {
  if (path.split('/').pop() === 'STATUS.md' || /^docs\/handover-.*\.md$/.test(path)) {
    errors.push(`${path}: private working notes are tracked; add to .gitignore and 'git rm --cached'`)
  }
}

const base = process.env.GITHUB_BASE_REF
if (base && git('rev-parse', `origin/${base}`) !== null) {
  const changed = (git('diff', '--name-only', `origin/${base}...HEAD`) ?? '').split('\n').filter(Boolean)
  const code = changed.filter(p => !p.endsWith('.md') && !p.startsWith('.github/') && !p.startsWith('docs/'))
  if (code.length && !changed.includes('CHANGELOG.md')) {
    errors.push(`pull request changes code (${code[0]}…) but not CHANGELOG.md`)
  }
  if (code.length) {
    let old = null
    try { old = String(JSON.parse(git('show', `origin/${base}:${MANIFEST}`) ?? '').version) } catch { old = null }
    if (old === version) errors.push(`pull request changes code but the plugin version is still ${version}`)
  }
}

if (errors.length) {
  console.log(errors.join('\n'))
  process.exit(1)
}
console.log(`ok: coanda ${version}`)
