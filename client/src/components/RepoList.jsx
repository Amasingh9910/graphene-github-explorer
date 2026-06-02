import RepoCard from './RepoCard';
import { RepoSkeleton } from './Skeleton';

const SORT_OPTIONS = [
  { value: 'updated', label: 'Last Updated' },
  { value: 'stars', label: 'Stars' },
  { value: 'full_name', label: 'Name' },
];

export default function RepoList({ repos, loading, reposLoading, hasMore, sort, onSortChange, onLoadMore }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => <RepoSkeleton key={i} />)}
      </div>
    );
  }

  if (!repos.length && !loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-500 text-sm">
        No public repositories found.
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700">
          Repositories <span className="text-gray-400">({repos.length}{hasMore ? '+' : ''})</span>
        </h3>
        <div className="flex gap-1">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onSortChange(opt.value)}
              className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${
                sort === opt.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {reposLoading
          ? [1, 2, 3].map((i) => <RepoSkeleton key={i} />)
          : repos.map((repo) => <RepoCard key={repo.id} repo={repo} />)}
      </div>

      {hasMore && !reposLoading && (
        <div className="mt-4 text-center">
          <button
            onClick={onLoadMore}
            className="px-6 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors"
          >
            Load more
          </button>
        </div>
      )}
    </div>
  );
}
