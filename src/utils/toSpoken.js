// Deterministic mapping of numerals and symbols to spoken forms (PRD 9.5 & TRD 10.3)

const NUMBER_WORDS = {
  '-10': 'negative ten',
  '-9': 'negative nine',
  '-8': 'negative eight',
  '-7': 'negative seven',
  '-6': 'negative six',
  '-5': 'negative five',
  '-4': 'negative four',
  '-3': 'negative three',
  '-2': 'negative two',
  '-1': 'negative one',
  '0': 'zero',
  '1': 'one',
  '2': 'two',
  '3': 'three',
  '4': 'four',
  '5': 'five',
  '6': 'six',
  '7': 'seven',
  '8': 'eight',
  '9': 'nine',
  '10': 'ten',
  '12': 'twelve',
  '13': 'thirteen',
  '15': 'fifteen',
  '17': 'seventeen',
  '20': 'twenty',
  '25': 'twenty-five',
  '40': 'forty',
  '50': 'fifty',
  '90': 'ninety',
  '180': 'one hundred eighty',
  '270': 'two hundred seventy',
  '360': 'three hundred sixty',
};

export function numToSpoken(n) {
  const str = String(n).trim();
  if (NUMBER_WORDS[str]) return NUMBER_WORDS[str];
  if (n < 0) return `negative ${Math.abs(n)}`;
  return String(n);
}

export function pointToSpoken(x, y) {
  return `${numToSpoken(x)}, ${numToSpoken(y)}`;
}

export function toSpoken(text) {
  if (!text || typeof text !== 'string') return '';

  let spoken = text;

  // Replace true minus sign with standard minus
  spoken = spoken.replace(/−/g, '-');

  // Replace ordered pairs e.g. (-3, 4) -> "negative three, four"
  spoken = spoken.replace(/\((-?\d+),\s*(-?\d+)\)/g, (_, x, y) => {
    return `${numToSpoken(parseInt(x, 10))}, ${numToSpoken(parseInt(y, 10))}`;
  });

  // Replace square roots e.g. √40 -> "square root of forty"
  spoken = spoken.replace(/√(\d+)/g, (_, n) => {
    return `square root of ${numToSpoken(parseInt(n, 10))}`;
  });

  // Replace degrees e.g. 90° -> "ninety degrees"
  spoken = spoken.replace(/(\d+)°/g, (_, d) => {
    return `${numToSpoken(parseInt(d, 10))} degrees`;
  });

  // Replace Quadrant Roman Numerals
  spoken = spoken.replace(/\bQuadrant I\b/g, 'quadrant one');
  spoken = spoken.replace(/\bQuadrant II\b/g, 'quadrant two');
  spoken = spoken.replace(/\bQuadrant III\b/g, 'quadrant three');
  spoken = spoken.replace(/\bQuadrant IV\b/g, 'quadrant four');
  spoken = spoken.replace(/\bQ I\b/g, 'quadrant one');
  spoken = spoken.replace(/\bQ II\b/g, 'quadrant two');
  spoken = spoken.replace(/\bQ III\b/g, 'quadrant three');
  spoken = spoken.replace(/\bQ IV\b/g, 'quadrant four');

  return spoken;
}
