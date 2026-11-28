const { config } = require('dotenv')

const { error, parsed } = config()

if (error || !parsed) {
  throw new Error('Aero build .env file is missing')
}

const required = [
  'PROD_TURSO_DATABASE_URL',
  'PROD_TURSO_AUTH_TOKEN',
  'PROD_DEFAULT_SUPER_ADMIN_USERNAME',
  'PROD_DEFAULT_SUPER_ADMIN_PASSWORD',
]

if (parsed.ENV !== 'production' || required.some((name) => !parsed[name]?.trim())) {
  throw new Error('Aero build environment is incomplete')
}

let databaseUrl

try {
  databaseUrl = new URL(parsed.PROD_TURSO_DATABASE_URL)
} catch {
  throw new Error('Aero database URL is invalid')
}

if (databaseUrl.protocol !== 'libsql:' || databaseUrl.hostname !== 'aero-gagigante.aws-us-east-1.turso.io') {
  throw new Error('Aero build is pointing to the wrong database')
}

if (!/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(parsed.PROD_TURSO_AUTH_TOKEN)) {
  throw new Error('Aero database token is malformed')
}

console.log('Aero build environment verified')
