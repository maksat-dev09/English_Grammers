import { UserProgress, ExerciseAttempt, TenseId } from '../types';
import { getStorageItem, setStorageItem, StorageKeys } from '../utils/storage';

export function getUserProgress(userId: string): UserProgress[] {
  const allProgress = getStorageItem<UserProgress[]>(StorageKeys.PROGRESS) || [];
  return allProgress.filter(p => p.userId === userId);
}

export function getProgressForTense(userId: string, tenseId: TenseId): UserProgress[] {
  return getUserProgress(userId).filter(p => p.tenseId === tenseId);
}

export function saveProgress(progress: UserProgress): void {
  const allProgress = getStorageItem<UserProgress[]>(StorageKeys.PROGRESS) || [];
  
  // Find existing progress for this user/tense/section
  const existingIndex = allProgress.findIndex(
    p => p.userId === progress.userId && 
         p.tenseId === progress.tenseId && 
         p.sectionId === progress.sectionId
  );
  
  if (existingIndex >= 0) {
    allProgress[existingIndex] = progress;
  } else {
    allProgress.push(progress);
  }
  
  setStorageItem(StorageKeys.PROGRESS, allProgress);
}

export function getUserAttempts(userId: string): ExerciseAttempt[] {
  const allAttempts = getStorageItem<ExerciseAttempt[]>(StorageKeys.ATTEMPTS) || [];
  return allAttempts.filter(a => a.userId === userId);
}

export function saveAttempt(attempt: ExerciseAttempt): void {
  const allAttempts = getStorageItem<ExerciseAttempt[]>(StorageKeys.ATTEMPTS) || [];
  allAttempts.push(attempt);
  setStorageItem(StorageKeys.ATTEMPTS, allAttempts);
}

export function getTenseCompletion(userId: string, tenseId: TenseId): number {
  const progress = getProgressForTense(userId, tenseId);
  
  if (progress.length === 0) return 0;
  
  const totalCompleted = progress.reduce((sum, p) => sum + p.completed, 0);
  const totalItems = progress.reduce((sum, p) => sum + p.total, 0);
  
  return totalItems > 0 ? Math.round((totalCompleted / totalItems) * 100) : 0;
}

export function getOverallProgress(userId: string): { completed: number; total: number; percentage: number } {
  const allProgress = getUserProgress(userId);
  
  if (allProgress.length === 0) {
    return { completed: 0, total: 0, percentage: 0 };
  }
  
  const completed = allProgress.reduce((sum, p) => sum + p.completed, 0);
  const total = allProgress.reduce((sum, p) => sum + p.total, 0);
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  return { completed, total, percentage };
}

export function getRecentActivity(userId: string, limit: number = 10): ExerciseAttempt[] {
  return getUserAttempts(userId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, limit);
}
