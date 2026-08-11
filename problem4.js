// Problem 4
function bonusScore(scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    return "Invalid";
  }
  for (let score of scores) {
    if (typeof score !== "number" || Number.isNaN(score)) {
      return "Invalid";
    }
  }
  const updatedScores = scores.map((score) => score + 10);

  return updatedScores.reduce((total, score) => total + score, 0);
}
