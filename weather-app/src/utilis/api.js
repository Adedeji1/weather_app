const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const fetchCurrentWeather = async (city, unit) => {
  const res = await fetch(
    `${BASE_URL}/weather?q=${city}&units=${unit}&appid=${API_KEY}`
  );

  if (!res.ok) throw new Error("City not found");

  return res.json();
};

export const fetchForecast = async (city, unit) => {
  const res = await fetch(
    `${BASE_URL}/forecast?q=${city}&units=${unit}&appid=${API_KEY}`
  );

  if (!res.ok) throw new Error("Forecast unavailable");

  return res.json();
};
