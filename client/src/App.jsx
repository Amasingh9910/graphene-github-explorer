import { useState } from 'react';
import SearchBar from './components/SearchBar';
import RecentSearches from './components/RecentSearches';
import UserProfile from './components/UserProfile';
import RepoList from './components/RepoList';
import ErrorState from './components/ErrorState';
import { useGitHubSearch } from './hooks/useGitHubSearch';

function loadRecentSearches() {
  try {
    return JSON.parse(localStorage.getItem('gh-recent') || '[]');
  } catch {
    return [];
  }
}

export default function App() {
  const { user, repos, loading, reposLoading, error, hasMore, sort, changeSort, search, loadMore } =
    useGitHubSearch();

  const [recentSearches, setRecentSearches] = useState(loadRecentSearches);

  function handleSearch(username) {
    if (!username.trim()) return;
    search(username);
    setRecentSearches((prev) => {
      const updated = [username, ...prev.filter((s) => s !== username)].slice(0, 5);
      localStorage.setItem('gh-recent', JSON.stringify(updated));
      return updated;
    });
  }

  const showEmpty = !loading && !error && !user;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <svg viewBox="0 0 24 24" className="w-7 h-7 text-gray-900" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <h1 className="text-xl font-bold text-gray-900">GitHub Explorer</h1>
          </div>
          <SearchBar onSearch={handleSearch} loading={loading} />
          <RecentSearches searches={recentSearches} onSelect={handleSearch} />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {error && <ErrorState message={error} />}

        {!error && (user || loading) && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <UserProfile user={user} repos={repos} loading={loading} />
            </div>
            <div className="lg:col-span-2">
              <RepoList
                repos={repos}
                loading={loading}
                reposLoading={reposLoading}
                hasMore={hasMore}
                sort={sort}
                onSortChange={changeSort}
                onLoadMore={loadMore}
              />
            </div>
          </div>
        )}

        {showEmpty && (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">🔭</p>
            <h2 className="text-lg font-semibold text-gray-700 mb-1">Explore GitHub profiles</h2>
            <p className="text-sm text-gray-500">
              Type a GitHub username above to see their profile and repositories
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
