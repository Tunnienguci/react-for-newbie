const fs = require('fs');

const logPath = 'C:\\Users\\congt\\.gemini\\antigravity\\brain\\481a0a5d-8676-4c0d-b8b0-8ab522b660c8\\.system_generated\\logs\\overview.txt';
const lines = fs.readFileSync(logPath, 'utf8').split('\n');
const extracted = {};

for (const line of lines) {
  if (!line.trim()) continue;
  try {
    const entry = JSON.parse(line);
    if (entry.tool_calls) {
      for (const call of entry.tool_calls) {
        if (call.name === 'write_to_file' && call.args && call.args.TargetFile) {
          let tp = call.args.TargetFile;
          // Un-escape JSON string if it is one
          if (tp.startsWith('"')) tp = JSON.parse(tp);
          
          let code = call.args.CodeContent;
          if (code && code.startsWith('"')) code = JSON.parse(code);
          
          // Only keep the first occurrence (which is the original design before I overwrote it)
          if (!extracted[tp] && code) {
            extracted[tp] = code;
          }
        }
      }
    }
  } catch(e) {
    // ignore parsing errors for lines
  }
}

const targets = [
  'd:\\React19\\react-latest-v19\\app\\theme.css',
  'd:\\React19\\react-latest-v19\\app\\globals.css',
  'd:\\React19\\react-latest-v19\\app\\page.tsx',
  'd:\\React19\\react-latest-v19\\components\\CourseViewer.tsx',
  'd:\\React19\\react-latest-v19\\app\\layout.tsx'
];

for (const t of targets) {
  if (extracted[t]) {
    fs.writeFileSync(t, extracted[t]);
    console.log('Restored: ' + t);
  } else {
    console.log('Not found in log: ' + t);
  }
}
