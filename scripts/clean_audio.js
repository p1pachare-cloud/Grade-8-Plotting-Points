import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { audioMap } from '../src/utils/audioMap.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const audioDir = path.resolve(__dirname, '../public/assets/audio');

if (fs.existsSync(audioDir)) {
  const activeFiles = new Set(Object.values(audioMap).map((p) => path.basename(p)));
  const existingFiles = fs.readdirSync(audioDir);

  let removed = 0;
  existingFiles.forEach((file) => {
    if (file.endsWith('.mp3') && !activeFiles.has(file)) {
      fs.unlinkSync(path.join(audioDir, file));
      console.log(`Deleted orphaned audio file: ${file}`);
      removed++;
    }
  });

  console.log(`🧹 Cleaned up ${removed} orphaned audio files.`);
} else {
  console.log('No audio directory found to clean.');
}
