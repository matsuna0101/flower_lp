export type SeasonKey = "spring" | "summer" | "autumn" | "winter";

const VALID_SEASONS: SeasonKey[] = ["spring", "summer", "autumn", "winter"];

export function getSeasonFromMmdd(mmdd: number): SeasonKey {
  if (mmdd >= 301 && mmdd <= 531) return "spring";
  if (mmdd >= 601 && mmdd <= 831) return "summer";
  if (mmdd >= 901 && mmdd <= 1130) return "autumn";
  return "winter";
}

export function getCurrentSeason(date: Date = new Date()): SeasonKey {
  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search);

    // 1. ?season=autumn などの直接指定があれば優先
    const seasonParam = params.get("season");
    if (seasonParam && VALID_SEASONS.includes(seasonParam as SeasonKey)) {
      return seasonParam as SeasonKey;
    }

    // 2. ?date=0410 や ?date=04-10 のような月日指定があればその日付で判定
    const dateParam = params.get("date");
    if (dateParam) {
      const digitsOnly = dateParam.replace(/\D/g, "");
      if (digitsOnly.length === 4) {
        const mmdd = Number(digitsOnly);
        if (!Number.isNaN(mmdd)) {
          return getSeasonFromMmdd(mmdd);
        }
      }
    }
  }

  const mmdd = (date.getMonth() + 1) * 100 + date.getDate();
  return getSeasonFromMmdd(mmdd);
}
