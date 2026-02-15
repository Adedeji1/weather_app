const ToggleUnit = ({ unit, setUnit }) => {
  return (
    <button
      className="toggle"
      onClick={() =>
        setUnit(unit === "metric" ? "imperial" : "metric")
      }
    >
      Switch to {unit === "metric" ? "Fahrenheit" : "Celsius"}
    </button>
  );
};

export default ToggleUnit;
