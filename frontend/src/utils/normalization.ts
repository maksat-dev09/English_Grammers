export function norm(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:'"]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function checkAnswer(userAnswer: string, correctAnswer: string | string[]): boolean {
  const normalized = norm(userAnswer)
  
  if (Array.isArray(correctAnswer)) {
    return correctAnswer.some((ans) => norm(ans) === normalized)
  }
  
  return norm(correctAnswer) === normalized
}
