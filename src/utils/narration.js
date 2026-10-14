import { say, ask, cheer, emphasize, think, celebrate, instruct } from './audio.js';
import { STORY_PANELS } from '../data/storyContent.js';

export function wonderNarration() {
  return [
    think("Mike found a torn treasure map in his grandfather's attic in Sydney."),
    ask("It says: start in the middle, walk to negative three, four, and dig! Where should Mike dig?"),
    cheer("Let's discover how points on a grid help us find any place in the world!"),
  ];
}

export function getStoryNarration(panelIndex) {
  const panel = STORY_PANELS[panelIndex];
  if (!panel) return [];
  return [
    say(panel.narration),
    emphasize(panel.dialogue),
  ];
}

export function stationLearnNarration(stationIndex) {
  switch (stationIndex) {
    case 0:
      return [
        instruct("Walk the explorer to the flag. Go left or right first along the x-axis, then up or down along the y-axis!"),
      ];
    case 1:
      return [
        instruct("Read each pin carefully. Which ordered pair matches it? The x number always comes first!"),
      ];
    case 2:
      return [
        instruct("Follow the transformation rule and observe the coordinates change. Watch the orange shape to test your formula!"),
      ];
    default:
      return [];
  }
}

export function correctNarration() {
  const praises = [
    "Amazing! You found the exact spot! You are a Grid Explorer superstar!",
    "Bullseye! That ordered pair is spot on!",
    "Brilliant geometry work! Keep going!",
    "Spot on! Your coordinate skills are world-class!",
  ];
  return [celebrate(praises[Math.floor(Math.random() * praises.length)])];
}

export function incorrectNarration() {
  return [
    cheer("Not quite! Let's check the horizontal x-axis first, then the vertical y-axis."),
  ];
}

export function reflectNarration() {
  return [
    think("What an adventure today! Coordinates connect maps, video games, space satellites, and navigation across the world."),
    ask("Which discovery was your favorite?"),
  ];
}

export function questionNarration(question) {
  if (!question || !question.questionText) return [];
  return [ask(question.questionText)];
}
