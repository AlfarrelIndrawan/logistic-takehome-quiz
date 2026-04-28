const TS_MAX_TOP_DELAY_POD = 30;
const TS_MAX_TOP_DELAY_EPOD = 30;
const TS_MAX_TOP_DELAY = 45;

/**
 * Calculate Term of Payment (TOP) result
 *
 * Formula:
 * 1. POD Delay = min(POD Late Days, 30)
 * 2. ePOD Delay = min(ePOD Late Days, 30)
 * 3. Penalty = POD Delay + ePOD Delay
 * 4. Total TOP = Baseline TOP + Penalty
 * 5. Final TOP Result = min(Total TOP, 45)
 */

exports.calculateTopResult = (
  baselineTop,
  podLateDays,
  epodLateDays
) => {
  // negative values treated as 0
  const safePodLateDays = Math.max(0, podLateDays);
  const safeEpodLateDays = Math.max(0, epodLateDays);

  // individual cap max 30
  const podDelay = Math.min(
    safePodLateDays,
    TS_MAX_TOP_DELAY_POD
  );

  const epodDelay = Math.min(
    safeEpodLateDays,
    TS_MAX_TOP_DELAY_EPOD
  );

  // penalty
  const penalty = podDelay + epodDelay;

  // baseline + penalty
  const totalTop = baselineTop + penalty;

  // final cap max 45
  const finalTopResult = Math.min(
    totalTop,
    TS_MAX_TOP_DELAY
  );

  return finalTopResult;
};