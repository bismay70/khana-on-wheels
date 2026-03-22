const fs = require('fs');
const data = JSON.parse(fs.readFileSync('eslint-report.json', 'utf8').replace(/^\uFEFF/, ''));
let errorCount = 0;
let output = '';
data.forEach(d => {
  if (d.errorCount > 0) {
    output += d.filePath + '\n';
    d.messages.filter(m => m.severity === 2).forEach(m => {
      output += '  Line ' + m.line + ': ' + m.message + ' (' + m.ruleId + ')\n';
    });
    errorCount++;
  }
});
if (errorCount === 0) {
  output += 'No errors found\n';
}
fs.writeFileSync('eslint-errors.txt', output, 'utf8');
