export default function RecentSearches({ searches, onSelect }) {
  if (!searches.length) return null;

  return (
    <div className="flex items-center gap-2 mt-3 flex-wrap">
      <span className="text-xs text-gray-500">Recent:</span>
      {searches.map((name) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors"
        >
          {name}
        </button>
      ))}
    </div>
  );
}
