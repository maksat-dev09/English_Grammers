/**
 * Normalize text for answer comparison
 * Removes extra spaces, converts to lowercase, removes punctuation
 */
export function norm(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:'"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Check if user answer matches the correct answer
 * Handles contractions and common variations
 */
export function checkAnswer(userAnswer: string, correctAnswer: string): boolean {
  const normalized = norm(userAnswer);
  const normalizedCorrect = norm(correctAnswer);
  
  // Direct match
  if (normalized === normalizedCorrect) return true;
  
  // Handle contractions
  const contractionMap: Record<string, string[]> = {
    "don't": ["do not"],
    "doesn't": ["does not"],
    "didn't": ["did not"],
    "haven't": ["have not"],
    "hasn't": ["has not"],
    "hadn't": ["had not"],
    "won't": ["will not"],
    "wouldn't": ["would not"],
    "isn't": ["is not"],
    "aren't": ["are not"],
    "wasn't": ["was not"],
    "weren't": ["were not"],
    "i'm": ["i am"],
    "you're": ["you are"],
    "he's": ["he is", "he has"],
    "she's": ["she is", "she has"],
    "it's": ["it is", "it has"],
    "we're": ["we are"],
    "they're": ["they are"],
    "i've": ["i have"],
    "you've": ["you have"],
    "we've": ["we have"],
    "they've": ["they have"],
    "i'd": ["i had", "i would"],
    "you'd": ["you had", "you would"],
    "he'd": ["he had", "he would"],
    "she'd": ["she had", "she would"],
    "we'd": ["we had", "we would"],
    "they'd": ["they had", "they would"],
  };
  
  // Try expanding contractions in user answer
  for (const [contraction, expansions] of Object.entries(contractionMap)) {
    if (normalized.includes(contraction)) {
      for (const expansion of expansions) {
        const expanded = normalized.replace(contraction, expansion);
        if (expanded === normalizedCorrect) return true;
      }
    }
  }
  
  // Try contracting user answer to match correct answer
  for (const [contraction, expansions] of Object.entries(contractionMap)) {
    for (const expansion of expansions) {
      if (normalized.includes(expansion)) {
        const contracted = normalized.replace(expansion, contraction);
        if (contracted === normalizedCorrect) return true;
      }
    }
  }
  
  return false;
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 */
export function isValidPassword(password: string): boolean {
  return password.length >= 6;
}
