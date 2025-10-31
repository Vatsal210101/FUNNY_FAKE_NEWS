const fs = require('fs');
const path = require('path');

const binDir = path.join(__dirname, '..', 'node_modules', '.bin');

try {
  const files = fs.readdirSync(binDir);
  console.log('Contents of node_modules/.bin:');
  files.forEach(f => console.log(' -', f));
  const hasReactScripts = files.some(f => f.toLowerCase().includes('react-scripts'));
  if (hasReactScripts) {
    console.log('\nreact-scripts wrapper appears present.');
    process.exit(0);
  } else {
    console.error('\nreact-scripts wrapper NOT found in .bin');
    process.exit(2);
  }
} catch (err) {
  console.error('Unable to read node_modules/.bin — it may not exist yet.');
  console.error(err && err.message);
  process.exit(1);
}
