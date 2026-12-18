export const POINTS_PER_COMPLETION = 5;
export const POINTS_PER_WIN_BONUS = 5;
export const RECOGNITION_THRESHOLD = 100;

export type PointsEntry = {
  sessionId: string;
  label: string;
  points: number;
};

export function calculateSessionPoints({
  completed,
  won,
}: {
  completed: boolean;
  won: boolean;
}): number {
  if (!completed) return 0;
  return won
    ? POINTS_PER_COMPLETION + POINTS_PER_WIN_BONUS
    : POINTS_PER_COMPLETION;
}

export function awardSessionPoints(
  ledger: readonly PointsEntry[],
  {
    sessionId,
    label,
    completed,
    won,
  }: {
    sessionId: string;
    label: string;
    completed: boolean;
    won: boolean;
  }
): { ledger: PointsEntry[]; awarded: number; duplicated: boolean } {
  if (ledger.some((entry) => entry.sessionId === sessionId)) {
    return { ledger: [...ledger], awarded: 0, duplicated: true };
  }

  const points = calculateSessionPoints({ completed, won });
  if (points === 0) {
    return { ledger: [...ledger], awarded: 0, duplicated: false };
  }

  return {
    ledger: [{ sessionId, label, points }, ...ledger],
    awarded: points,
    duplicated: false,
  };
}

export function getTotalPoints(ledger: readonly PointsEntry[]): number {
  return ledger.reduce((sum, entry) => sum + entry.points, 0);
}

export function getProgressToThreshold(totalPoints: number): number {
  if (totalPoints <= 0) return 0;
  return Math.min(100, Math.round((totalPoints / RECOGNITION_THRESHOLD) * 100));
}
