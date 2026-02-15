const RecentSearches = ({ searches, onSelect }) => {
  return (
    <div className="recent">
      {searches.map((city) => (
        <button key={city} onClick={() => onSelect(city)}>
          {city}
        </button>
      ))}
    </div>
  );
};

export default RecentSearches;
