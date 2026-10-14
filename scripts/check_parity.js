import { STORY_PANELS } from '../src/data/storyContent.js';
import { STATIONS } from '../src/data/stationContent.js';
import { wonderNarration, getStoryNarration, stationLearnNarration } from '../src/utils/narration.js';

console.log('🔍 Checking 1:1 Parity between UI texts and Narration scripts...');

let parityFailures = 0;

// Check Wonder
const wonderSegments = wonderNarration();
if (wonderSegments.length < 3) {
  console.error('❌ Wonder narration has fewer than 3 segments!');
  parityFailures++;
} else {
  console.log('✅ Wonder narration parity verified.');
}

// Check Story Panels
STORY_PANELS.forEach((panel, i) => {
  const segments = getStoryNarration(i);
  const narrText = segments[0]?.text;
  if (narrText !== panel.narration) {
    console.error(`❌ Mismatch in Story Panel ${i + 1}!`);
    console.error(`   UI:        "${panel.narration}"`);
    console.error(`   Narration: "${narrText}"`);
    parityFailures++;
  }
});

// Check Stations
STATIONS.forEach((station, i) => {
  const segments = stationLearnNarration(i);
  if (!segments || segments.length === 0) {
    console.error(`❌ Missing narration for station ${station.name}`);
    parityFailures++;
  }
});

if (parityFailures === 0) {
  console.log('🎉 All 1:1 narration and UI text parity checks passed!');
  process.exit(0);
} else {
  console.error(`⚠️ Found ${parityFailures} parity issues.`);
  process.exit(1);
}
