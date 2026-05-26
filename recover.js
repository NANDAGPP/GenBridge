const fs = require('fs');
const path = require('path');

const logPath = 'C:\\Users\\HP\\.gemini\\antigravity-ide\\brain\\9bd82b04-37ac-48a4-9257-f2e5177d26c3\\.system_generated\\logs\\transcript.jsonl';

const fileContent = fs.readFileSync(logPath, 'utf8');
const lines = fileContent.split('\n');

console.log(`Read ${lines.length} lines from log.`);

lines.forEach((line, index) => {
  if (!line.trim()) return;
  try {
    const data = JSON.parse(line);
    // Look for tool calls that edit src/app/page.js
    if (data.tool_calls) {
      data.tool_calls.forEach(tc => {
        if (tc.name === 'replace_file_content' || tc.name === 'write_to_file' || tc.name === 'multi_replace_file_content') {
          const args = typeof tc.args === 'string' ? JSON.parse(tc.args) : tc.args;
          if (args.TargetFile && args.TargetFile.includes('page.js')) {
            console.log(`\n--- Step ${data.step_index} (${tc.name}) ---`);
            if (args.ReplacementContent) {
              console.log("ReplacementContent length:", args.ReplacementContent.length);
              // Print first 200 and last 200 chars
              console.log("START:\n", args.ReplacementContent.substring(0, 300));
              console.log("...\nEND:\n", args.ReplacementContent.substring(args.ReplacementContent.length - 300));
            } else if (args.CodeContent) {
              console.log("CodeContent length:", args.CodeContent.length);
            }
          }
        }
      });
    }
  } catch (err) {
    // Ignore invalid JSON lines
  }
});
