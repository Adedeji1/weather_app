import { useEffect, useState } from "react";
import { useWeather } from "./hooks/useWeather";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import ToggleUnit from "./components/ToggleUnit";
import RecentSearches from "./components/RecentSearches";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";

function App() {
  const [unit, setUnit] = useState("metric");
  const [recent, setRecent] = useState(
    JSON.parse(localStorage.getItem("recent")) || []
  );

  const { weather, forecast, loading, error, getWeather } = useWeather();

  const handleSearch = (city) => {
    getWeather(city, unit);

    const updated = [city, ...recent.filter((c) => c !== city)].slice(0, 5);
    setRecent(updated);
    localStorage.setItem("recent", JSON.stringify(updated));
  };

  useEffect(() => {
    if (recent.length) getWeather(recent[0], unit);
  }, [unit]);

  return (
    <div className="container">
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
      <ToggleUnit unit={unit} setUnit={setUnit} />
      <RecentSearches searches={recent} onSelect={handleSearch} />
      {loading && <Loader />}
      <ErrorMessage message={error} />
      <WeatherCard data={weather} unit={unit} />
      <Forecast data={forecast} unit={unit} />
    </div>
  );
}

export default App;
