const fs = require('fs');
const { execSync } = require('child_process');

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  raw += chunk;
});
process.stdin.on('end', () => {
  try {
    const payload = raw ? JSON.parse(raw) : {};
    const toolCall =
      payload.toolCall ||
      (payload.toolHookArgs && payload.toolHookArgs.toolCall) ||
      {};
    const args = toolCall.args || {};
    const filePath = args.Path || args.path || args.file_path;

    if (filePath && !payload.error && fs.existsSync(filePath)) {
      const safePath = String(filePath).replace(/"/g, '');
      execSync(`npx --no-install prettier --ignore-unknown --write "${safePath}"`, {
        cwd: payload.cwd || process.cwd(),
        stdio: 'ignore',
        timeout: 15000,
      });
    }
  } catch {
    // Fail open silently (equivalent to 2>/dev/null || exit 0)
  }

  process.stdout.write('{}');
});
