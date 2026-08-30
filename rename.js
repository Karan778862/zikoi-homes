const fs = require('fs');
const path = require('path');

const oldPath = path.join(__dirname, 'src', 'assets', 'projects', 'BUNGLOW, NEW YORK');
const newPath = path.join(__dirname, 'src', 'assets', 'projects', 'bunglow-new-york');

try {
  if (fs.existsSync(oldPath)) {
    fs.renameSync(oldPath, newPath);
    console.log('Renamed successfully');
  } else {
    console.log('Old path does not exist');
  }
} catch (e) {
  console.error(e);
}
