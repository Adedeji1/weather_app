const WeatherCard = ({ data, unit }) => {
  if (!data) return null;

  return (
    <div className="weather-card">
      <h2>{data.name}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather icon"
      />
      <p>{data.main.temp}°{unit === "metric" ? "C" : "F"}</p>
      <p>{data.weather[0].description}</p>
    </div>
  );
};

export default WeatherCard;