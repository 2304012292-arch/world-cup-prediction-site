import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchVenueWeather, getFallbackWeather } from "../services/weatherService";
import { venues } from "../data/seedData";

describe("fetchVenueWeather", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("maps Open-Meteo hourly data to match weather", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          hourly: {
            time: ["2026-06-11T20:00"],
            temperature_2m: [27],
            relative_humidity_2m: [68],
            precipitation_probability: [35],
            wind_speed_10m: [16]
          }
        })
      })
    );

    const weather = await fetchVenueWeather(venues[0], "2026-06-11T20:00:00+08:00");

    expect(weather.temperatureC).toBe(27);
    expect(weather.humidityPercent).toBe(68);
    expect(weather.precipitationProbability).toBe(35);
    expect(weather.windKmh).toBe(16);
  });

  it("returns fallback weather when the request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    const weather = await fetchVenueWeather(venues[0], "2026-06-11T20:00:00+08:00");

    expect(weather).toEqual(getFallbackWeather());
  });
});
