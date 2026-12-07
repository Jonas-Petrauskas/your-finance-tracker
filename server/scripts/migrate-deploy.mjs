#!/usr/bin/env node
/**
 * Production migrate helper for sleepy Neon:
 * - Ensures connect_timeout on DATABASE_URL
 * - Retries prisma migrate deploy a few times
 */
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const attempts = Number(process.env.MIGRATE_ATTEMPTS ?? 5)
const delayMs = Number(process.env.MIGRATE_RETRY_MS ?? 5000)

function withConnectTimeout(databaseUrl) {
  try {
    const url = new URL(databaseUrl)
    if (!url.searchParams.has('connect_timeout')) {
      url.searchParams.set('connect_timeout', '30')
    }
    return url.toString()
  } catch {
    return databaseUrl
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required for migrate deploy')
  process.exit(1)
}

process.env.DATABASE_URL = withConnectTimeout(process.env.DATABASE_URL)

for (let attempt = 1; attempt <= attempts; attempt += 1) {
  console.log(`prisma migrate deploy (attempt ${attempt}/${attempts})`)
  const result = spawnSync(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['prisma', 'migrate', 'deploy'],
    {
      cwd: root,
      stdio: 'inherit',
      env: process.env,
    },
  )

  if (result.status === 0) {
    process.exit(0)
  }

  if (attempt < attempts) {
    console.error(
      `Migrate failed (exit ${result.status ?? 'unknown'}); retrying in ${delayMs}ms…`,
    )
    await sleep(delayMs)
  }
}

console.error('Migrate deploy failed after all retries')
process.exit(1)
