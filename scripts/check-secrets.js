/**
 * Secret Scanner & CI Security Guard
 * Scans src/, public/, and committed files for leaked keys, tokens, or private secrets.
 */
const fs = require('fs');
const path = require('path');

const SECRET_PATTERNS = [
  { name: 'Google Gemini / Cloud API Key', regex: /AIza[0-9A-Za-z-_]{35}/ },
  { name: 'Supabase JWT / Secret Key', regex: /eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.[a-zA-Z0-9_-]{20,}\.[a-zA-Z0-9_-]{20,}/ },
  { name: 'Generic Private Key', regex: /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'Service Role Key in Client Code', regex: /SUPABASE_SERVICE_ROLE_KEY\s*=\s*['"][a-zA-Z0-9._-]+['"]/ },
];

const IGNORED_DIRS = ['node_modules', '.next', '.git', 'dist', 'coverage'];
const IGNORED_FILES = ['.env.example', 'check-secrets.js'];

let violations = 0;

function scanDir(dir) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    if (IGNORED_DIRS.includes(item)) continue;
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      scanDir(fullPath);
    } else {
      if (IGNORED_FILES.includes(item)) continue;
      // Skip non-code / binary
      if (!/\.(ts|tsx|js|jsx|json|html|css|md|env)$/i.test(item)) continue;

      const content = fs.readFileSync(fullPath, 'utf8');

      // Check if client file imports server-only keys
      if (
        fullPath.includes('src' + path.sep + 'components') ||
        (fullPath.includes('src' + path.sep + 'app') && !fullPath.includes(path.sep + 'api' + path.sep)) ||
        fullPath.includes('src/components') ||
        (fullPath.includes('src/app') && !fullPath.includes('/api/'))
      ) {
        if (
          content.includes('process.env.FIREBASE_PRIVATE_KEY') ||
          content.includes('process.env.FIREBASE_CLIENT_EMAIL') ||
          content.includes('process.env.FIREBASE_SERVICE_ACCOUNT_JSON') ||
          content.includes('process.env.GEMINI_API_KEY') ||
          content.includes('env.firebaseAdmin') ||
          content.includes('env.geminiApiKey') ||
          content.includes('firebase-admin') ||
          content.includes('@/lib/firebase/admin')
        ) {
          console.error(`[SECURITY VIOLATION] Server-only key or admin SDK referenced in client file: ${fullPath}`);
          violations++;
        }
      }

      for (const pattern of SECRET_PATTERNS) {
        if (pattern.regex.test(content)) {
          // If in .env.local and placeholder, skip, otherwise flag
          if (item === '.env.local' && content.includes('=""')) continue;
          console.error(`[SECURITY VIOLATION] Possible ${pattern.name} found in: ${fullPath}`);
          violations++;
        }
      }
    }
  }
}

console.log('🔍 Running Secret & Credential Leak Audit...');
scanDir(process.cwd());

if (violations > 0) {
  console.error(`\n❌ Found ${violations} security violation(s)! Build aborted.`);
  process.exit(1);
} else {
  console.log('✅ Clean audit: No hardcoded secrets, leaked keys, or illegal client imports detected.');
  process.exit(0);
}
