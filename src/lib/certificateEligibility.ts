import { CertificateEligibility } from '../types/hrbp';

const STORAGE_PREFIX = 'hrbp_dashboard_';
const PASSING_THRESHOLD = 50; // 50% or higher out of 100 to pass

/**
 * Checks if a user is eligible for the accredited certificate.
 * Requirements:
 * 1. Completed all 30 days of the course (30/30).
 * 2. Passed the 100-Question Final Exam with a score of 50% or higher.
 */
export function checkCertificateEligibility(
  _userId?: string,
  completedDaysOverride?: Record<number, boolean>
): CertificateEligibility {
  // 1. Check days completed
  let completedDays: Record<number, boolean> = {};
  if (completedDaysOverride) {
    completedDays = completedDaysOverride;
  } else {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}completed_days`);
      if (raw) completedDays = JSON.parse(raw);
    } catch {
      completedDays = {};
    }
  }

  // Count strictly 1 to 30
  let daysCompleted = 0;
  for (let day = 1; day <= 30; day++) {
    if (completedDays[day] === true) {
      daysCompleted++;
    }
  }

  // 2. Check Final Exam Status
  let examScore: number | null = null;
  let examPassed = false;

  try {
    const rawBest = localStorage.getItem(`${STORAGE_PREFIX}final_exam_best_score`);
    if (rawBest !== null && rawBest !== '') {
      const parsedBest = parseInt(rawBest, 10);
      if (!isNaN(parsedBest)) {
        examScore = parsedBest;
      }
    }

    if (examScore === null) {
      const rawResult = localStorage.getItem(`${STORAGE_PREFIX}final_exam_result`);
      if (rawResult) {
        const parsedResult = JSON.parse(rawResult);
        if (typeof parsedResult?.score === 'number') {
          examScore = parsedResult.score;
        }
      }
    }

    if (examScore !== null && examScore >= PASSING_THRESHOLD) {
      examPassed = true;
    }
  } catch {
    examScore = null;
    examPassed = false;
  }

  const eligible = daysCompleted >= 30 && examPassed;

  return {
    eligible,
    daysCompleted,
    totalDays: 30,
    examPassed,
    examScore,
  };
}
