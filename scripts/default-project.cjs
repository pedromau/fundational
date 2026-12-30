// The project the scripts use when none is named: the newest export in projects/ (its manifest's exportedAt), the
// same one Storybook opens first.
const fs = require('fs'), path = require('path');
module.exports = function defaultProject() {
  const dir = path.join(__dirname, '..', 'projects');
  const list = fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => n !== 'stand-in' && fs.existsSync(path.join(dir, n, 'manifest.json'))) : [];
  const when = (n) => { try { return String(JSON.parse(fs.readFileSync(path.join(dir, n, 'manifest.json'), 'utf8')).exportedAt || ''); } catch (e) { return ''; } };
  const newest = list.sort((a, b) => when(b).localeCompare(when(a)))[0];
  if (!newest) throw new Error('No project in projects/: add an export first (npm run add-project -- <zip>)');
  return newest;
};
