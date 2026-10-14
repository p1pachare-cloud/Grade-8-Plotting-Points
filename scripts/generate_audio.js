import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const MODEL_ID = 'eleven_multilingual_v2';

const STYLE_SETTINGS = {
  celebration:   { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question:      { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis:      { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:      { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement:     { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction:   { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

// Fixed pedagogical scripts to pre-generate
const phrases = [
  // Wonder
  { text: "Mike found a torn treasure map in his grandfather's attic in Sydney.", style: 'thinking' },
  { text: "It says: start in the middle, walk to negative three, four, and dig! Where should Mike dig?", style: 'question' },
  { text: "Let's discover how points on a grid help us find any place in the world!", style: 'encouragement' },

  // Story
  { text: "John, Mike, Sarah, Emma, Liam, Sofia, Noah, Aisha, Carlos, and Yuki are the Global Grid Explorers Club. They live in different countries, but they meet on a video call to solve map mysteries together.", style: 'statement' },
  { text: "Sarah in London says every point has two numbers called an ordered pair. The first number tells you how far to go left or right. The second tells you how far to go up or down.", style: 'statement' },
  { text: "Aisha in Cairo points out the x-axis, the y-axis, and the origin where they cross at zero, zero. The axes split the map into four quadrants!", style: 'emphasis' },
  { text: "Yuki in Tokyo flips the map like a mirror. The point three, two jumps across the y-axis and lands at negative three, two!", style: 'emphasis' },
  { text: "Carlos in Rio slides the treasure marker four steps right and two steps down. Every move changes the coordinates!", style: 'statement' },
  { text: "Mike thanks his friends. Together they find the treasure at negative three, four! Coordinates help us find any place in the world, from a treasure map to a phone's GPS!", style: 'celebration' },

  // Stations
  { text: "Walk the explorer to the flag. Go left or right first along the x-axis, then up or down along the y-axis!", style: 'instruction' },
  { text: "Read each pin carefully. Which ordered pair matches it? The x number always comes first!", style: 'instruction' },
  { text: "Follow the transformation rule and observe the coordinates change. Watch the orange shape to test your formula!", style: 'instruction' },

  // Feedback & Reflect
  { text: "Amazing! You found the exact spot! You are a Grid Explorer superstar!", style: 'celebration' },
  { text: "Not quite! Let's check the horizontal x-axis first, then the vertical y-axis.", style: 'encouragement' },
  { text: "What an adventure today! Coordinates connect maps, video games, space satellites, and navigation across the world.", style: 'thinking' },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .slice(0, 32);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const apiKey = process.env.VITE_ELEVENLABS_API_KEY || process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    console.log('ℹ️ VITE_ELEVENLABS_API_KEY not found in environment.');
    console.log('To generate static .mp3 files via ElevenLabs, set VITE_ELEVENLABS_API_KEY in .env.local');
    return;
  }

  const outDir = path.resolve(__dirname, '../public/assets/audio');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const audioMap = {};

  console.log(`🎙️ Starting generation of ${phrases.length} phrases...`);

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const filename = `alice_${slugify(text)}_${i}.mp3`;
    const dest = path.join(outDir, filename);

    if (fs.existsSync(dest)) {
      console.log(`[${i + 1}/${phrases.length}] Cached: ${filename}`);
      audioMap[text] = `/assets/audio/${filename}`;
      continue;
    }

    console.log(`[${i + 1}/${phrases.length}] Requesting: "${text.slice(0, 40)}..."`);
    const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;

    try {
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'xi-api-key': apiKey,
          },
          body: JSON.stringify({
            text,
            model_id: MODEL_ID,
            voice_settings: voiceSettings,
          }),
        }
      );

      if (!response.ok) {
        console.error(`Error generating: ${response.statusText}`);
        continue;
      }

      const buffer = Buffer.from(await response.arrayBuffer());
      fs.writeFileSync(dest, buffer);
      audioMap[text] = `/assets/audio/${filename}`;
      await sleep(500); // 500ms rate limit
    } catch (e) {
      console.error(`Failed to generate ${filename}:`, e.message);
    }
  }

  // Write audioMap.js
  const mapPath = path.resolve(__dirname, '../src/utils/audioMap.js');
  const code = `// Auto-generated dictionary of static ElevenLabs pre-generated audio files\nexport const audioMap = ${JSON.stringify(audioMap, null, 2)};\n`;
  fs.writeFileSync(mapPath, code);
  console.log(`✅ Updated ${mapPath} successfully.`);
}

main().catch(console.error);
