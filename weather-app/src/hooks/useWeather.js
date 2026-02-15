import { useState } from "react";
import { fetchCurrentWeather, fetchForecast } from "../utilis/api";


export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async (city, unit) => {
    try {
      setLoading(true);
      setError("");

      const current = await fetchCurrentWeather(city, unit);
      const forecastData = await fetchForecast(city, unit);

      const daily = forecastData.list.filter((item, index) => index % 8 === 0);

      setWeather(current);
      setForecast(daily);
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  return { weather, forecast, loading, error, getWeather };
};