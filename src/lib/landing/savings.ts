/** Shared cost-saving assumptions, stated on screen so a buyer can argue with them. */
export const PHOTOS_PER_MANUAL_HOUR = 8;
export const APP_MINUTES_PER_SURVEY = 4;
export const HOURS_PER_DAY = 8;

export function yearlySaving(photosPerSurvey: number, surveysPerMonth: number, dayRate: number) {
  const perSurvey = Math.max(0, photosPerSurvey / PHOTOS_PER_MANUAL_HOUR - APP_MINUTES_PER_SURVEY / 60);
  const hours = perSurvey * surveysPerMonth * 12;
  const days = hours / HOURS_PER_DAY;
  return { hours, days, money: days * dayRate };
}
