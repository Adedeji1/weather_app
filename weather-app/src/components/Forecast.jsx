const Forecast = ({ data, unit }) => {
  if (!data.length) return null;

  return (
    <div className="forecast">
      {data.map((day) => (
        <div key={day.dt} className="forecast-card">
          <p>{new Date(day.dt_txt).toLocaleDateString()}</p>
          <img
            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
            alt=""
          />
          <p>{day.main.temp}°{unit === "metric" ? "C" : "F"}</p>
        </div>
      ))}
    </div>
  );
};

export default Forecast;
