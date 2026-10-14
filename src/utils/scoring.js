// Scoring and progression calculations (PRD Section 10)

export function calcXP(attemptCount, hintsUsed = 0, streak = 0) {
  let baseXP = 10;
  if (attemptCount === 2) baseXP = 7;
  else if (attemptCount >= 3) baseXP = 5;

  if (hintsUsed > 0 && baseXP > 5) {
    baseXP = 5;
  }

  const streakBonus = streak >= 5 ? 5 : 0;
  return baseXP + streakBonus;
}

export function calcStars(score) {
  if (score >= 9) return 3;
  if (score >= 8) return 2;
  if (score >= 6) return 1;
  return 0;
}

export function canUnlockWorld(prevWorldScore) {
  if (prevWorldScore === null || prevWorldScore === undefined) return false;
  return prevWorldScore >= 6;
}

export function getExplorerTitle(xp) {
  if (xp >= 1000) return 'Grand Meridian Master 🌟';
  if (xp >= 700) return 'Master Grid Pioneer 🧭';
  if (xp >= 450) return 'Global Coordinate Scout 🗺️';
  if (xp >= 200) return 'Cartographic Navigator 📐';
  return 'Apprentice Cartographer 📍';
}
