// Story Content: "The Lost Map of Meridian" — Global Grid Explorers Club
export const STORY_PANELS = [
  {
    id: 'panel-1',
    title: 'The Global Grid Explorers Club',
    character: 'Mike & Club',
    location: 'Sydney, Australia 🇦🇺',
    narration: 'John, Mike, Sarah, Emma, Liam, Sofia, Noah, Aisha, Carlos, and Yuki are the Global Grid Explorers Club. They live in different countries, but they meet on a video call to solve map mysteries together.',
    dialogue: 'Look what I found in my grandfather\'s attic! An ancient sailor\'s grid with cryptic instructions.',
    visualType: 'worldClub',
    highlightKey: 'origin',
    tips: 'Every modern map, GPS unit, and video game screen uses a coordinate grid.'
  },
  {
    id: 'panel-2',
    title: 'Sarah\'s Hallway Rule',
    character: 'Sarah',
    location: 'London, UK 🇬🇧',
    narration: 'Sarah in London says every point has two numbers called an ordered pair. The first number tells you how far to go left or right. The second tells you how far to go up or down.',
    dialogue: 'Remember the golden rule: Walk along the hallway first (x), then take the stairs (y)! Always (x, y).',
    visualType: 'hallwayRule',
    highlightKey: 'ordered_pair',
    tips: '(x, y): Positive x is Right, Negative x is Left. Positive y is Up, Negative y is Down.'
  },
  {
    id: 'panel-3',
    title: 'Aisha\'s Four Realms',
    character: 'Aisha',
    location: 'Cairo, Egypt 🇪🇬',
    narration: 'Aisha in Cairo points out the x-axis, the y-axis, and the origin where they cross at zero, zero. The axes split the map into four quadrants!',
    dialogue: 'From the Great Pyramids to space probes, the axes cross at (0, 0). The quadrants counter-clockwise are I, II, III, and IV!',
    visualType: 'quadrantGrid',
    highlightKey: 'quadrants',
    tips: 'Q1: (+, +) | Q2: (−, +) | Q3: (−, −) | Q4: (+, −). Points on axes belong to no quadrant.'
  },
  {
    id: 'panel-4',
    title: 'Yuki\'s Mirror Magic',
    character: 'Yuki',
    location: 'Tokyo, Japan 🇯🇵',
    narration: 'Yuki in Tokyo flips the map like a mirror. The point three, two jumps across the y-axis and lands at negative three, two!',
    dialogue: 'Reflecting over the y-axis keeps y the same and flips the sign of x: (x, y) becomes (−x, y)!',
    visualType: 'reflectionMirror',
    highlightKey: 'reflection',
    tips: 'Reflect over y-axis: (x, y) → (−x, y). Reflect over x-axis: (x, y) → (x, −y).'
  },
  {
    id: 'panel-5',
    title: 'Carlos\'s Vector Slide',
    character: 'Carlos',
    location: 'Rio de Janeiro, Brazil 🇧🇷',
    narration: 'Carlos in Rio slides the treasure marker four steps right and two steps down. Every move changes the coordinates!',
    dialogue: 'A translation slides every point without turning it! A vector [4, −2] means add 4 to x and subtract 2 from y.',
    visualType: 'translationVector',
    highlightKey: 'translation',
    tips: 'Translation by vector (a, b): (x, y) → (x + a, y + b).'
  },
  {
    id: 'panel-6',
    title: 'The Treasure of Meridian',
    character: 'Mike & Gridy',
    location: 'Sydney Harbour, Australia 🇦🇺',
    narration: 'Mike thanks his friends. Together they find the treasure at negative three, four! Coordinates help us find any place in the world, from a treasure map to a phone\'s GPS!',
    dialogue: 'We unlocked the chest! Inside is the Golden Compass of Meridian! Coordinates connect our entire planet.',
    visualType: 'treasureFound',
    highlightKey: 'celebrate',
    tips: 'You have mastered coordinates, quadrants, reflections, and vectors! Now explore the simulation lab.'
  }
];
