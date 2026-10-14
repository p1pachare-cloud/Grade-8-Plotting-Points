export function passesValidation(q) {
  if (!q) return false;
  if (!q.questionText || typeof q.questionText !== 'string') return false;
  if (q.correctAnswer === undefined || q.correctAnswer === null) return false;
  if (!Array.isArray(q.options) || q.options.length < 2) return false;
  if (!q.options.includes(q.correctAnswer)) return false;
  if (!q.hint1 || !q.explanation) return false;
  return true;
}
