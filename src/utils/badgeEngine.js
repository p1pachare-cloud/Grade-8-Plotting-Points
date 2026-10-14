// 8 Badges for Grade 8 Plotting Points (PRD Section 10.2)

export const BADGES = [
  {
    id: 'map_finder',
    label: '🏅 Map Finder',
    title: 'Map Finder',
    icon: '🏅',
    description: 'Completed Wonder & Story phases.',
    check: ({ phaseComplete }) => Boolean(phaseComplete?.wonder && phaseComplete?.story)
  },
  {
    id: 'grid_navigator',
    label: '🥈 Grid Navigator',
    title: 'Grid Navigator',
    icon: '🥈',
    description: 'Completed all 3 simulation stations.',
    check: ({ stationsComplete }) => stationsComplete && stationsComplete.slice(0, 3).every(Boolean)
  },
  {
    id: 'coord_champion',
    label: '🥇 Coordinate Champion',
    title: 'Coordinate Champion',
    icon: '🥇',
    description: 'Achieved an overall score of ≥80% in Practice.',
    check: ({ worldScores }) => {
      const completed = worldScores.filter(s => s !== null && s !== undefined);
      if (completed.length < 5) return false;
      const sum = completed.reduce((a, b) => a + b, 0);
      return (sum / (completed.length * 10)) >= 0.8;
    }
  },
  {
    id: 'perfect_plot',
    label: '💎 Perfect Plot',
    title: 'Perfect Plot',
    icon: '💎',
    description: 'Scored a perfect 10/10 in any world!',
    check: ({ worldScores }) => worldScores.some(s => s >= 10)
  },
  {
    id: 'streak_star',
    label: '🔥 Streak Star',
    title: 'Streak Star',
    icon: '🔥',
    description: 'Built a consecutive streak of 10 correct answers.',
    check: ({ maxStreak }) => maxStreak >= 10
  },
  {
    id: 'global_explorer',
    label: '🌍 Global Explorer',
    title: 'Global Explorer',
    icon: '🌍',
    description: 'Explored all 6 phases of the lesson.',
    check: ({ phaseComplete }) =>
      Boolean(phaseComplete?.wonder && phaseComplete?.story && phaseComplete?.simulate && phaseComplete?.practice && phaseComplete?.reflect)
  },
  {
    id: 'sharp_eye',
    label: '🎯 Sharp Eye',
    title: 'Sharp Eye',
    icon: '🎯',
    description: 'Perfect score on Station B (Map Detective).',
    check: ({ stationBPerfect }) => Boolean(stationBPerfect)
  },
  {
    id: 'mirror_master',
    label: '🪞 Mirror Master',
    title: 'Mirror Master',
    icon: '🪞',
    description: 'Solved 5 reflection/rotation questions without hints.',
    check: ({ transformationCorrect }) => (transformationCorrect || 0) >= 5
  }
];

export function checkBadges(state) {
  const currentBadgeIds = new Set(state.badges || []);
  const newlyUnlocked = [];

  BADGES.forEach((badge) => {
    if (!currentBadgeIds.has(badge.id)) {
      if (badge.check(state)) {
        newlyUnlocked.push(badge.id);
      }
    }
  });

  return newlyUnlocked;
}
