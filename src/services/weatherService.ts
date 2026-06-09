import type { MatchWeather, Venue } from "../domain/types";

interface OpenMeteoResponse {
  hourly?: {
    time: string[];
    temperature_2m?: number[];
    relative_humidity_2m?: number[];
    precipitation_probability?: number[];
    wind_speed_10m?: number[];
  };
}

export function getFallbackWeather(): MatchWeather {
  return {
    temperatureC: 24,
    humidityPercent: 55,
    precipitationProbability: 20,
    windKmh: 12,
    impactSummary: "天气数据暂未覆盖该开球时间，展示默认赛前评估。"
  };
}

export async function fetchVenueWeather(venue: Venue, kickoff: string): Promise<MatchWeather> {
  try {
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.searchParams.set("latitude", String(venue.latitude));
    url.searchParams.set("longitude", String(venue.longitude));
    url.searchParams.set("hourly", "temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m");
    url.searchParams.set("forecast_days", "16");
    url.searchParams.set("timezone", "auto");

    const response = await fetch(url);
    if (!response.ok) {
      return getFallbackWeather();
    }

    const data = (await response.json()) as OpenMeteoResponse;
    const targetHour = kickoff.slice(0, 13);
    const index = data.hourly?.time.findIndex((time) => time.startsWith(targetHour)) ?? -1;

    if (index < 0 || !data.hourly) {
      return getFallbackWeather();
    }

    return {
      temperatureC: data.hourly.temperature_2m?.[index] ?? 24,
      humidityPercent: data.hourly.relative_humidity_2m?.[index] ?? 55,
      precipitationProbability: data.hourly.precipitation_probability?.[index] ?? 20,
      windKmh: data.hourly.wind_speed_10m?.[index] ?? 12,
      impactSummary: "天气已纳入比赛节奏和体能影响评估。"
    };
  } catch {
    return getFallbackWeather();
  }
}
