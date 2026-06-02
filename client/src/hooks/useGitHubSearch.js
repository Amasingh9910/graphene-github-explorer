import { useState, useCallback } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

export function useGitHubSearch() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [reposLoading, setReposLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [sort, setSort] = useState('updated');
  const [currentUsername, setCurrentUsername] = useState('');

  const search = useCallback(async (username) => {
    const trimmed = username.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    setUser(null);
    setRepos([]);
    setPage(1);
    setHasMore(false);
    setCurrentUsername(trimmed);

    try {
      const userRes = await fetch(`${API_BASE}/user/${trimmed}`);
      if (!userRes.ok) {
        const body = await userRes.json();
        throw new Error(body.error || 'User not found');
      }
      const userData = await userRes.json();
      setUser(userData);

      const reposRes = await fetch(`${API_BASE}/user/${trimmed}/repos?page=1&sort=updated`);
      if (!reposRes.ok) {
        const body = await reposRes.json();
        throw new Error(body.error || 'Could not load repositories');
      }
      const reposData = await reposRes.json();
      setRepos(reposData.repos);
      setHasMore(reposData.hasMore);
      setSort('updated');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const changeSort = useCallback(async (newSort) => {
    if (!currentUsername || newSort === sort) return;
    setSort(newSort);
    setReposLoading(true);
    setPage(1);

    try {
      const res = await fetch(`${API_BASE}/user/${currentUsername}/repos?page=1&sort=${newSort}`);
      const data = await res.json();
      setRepos(data.repos);
      setHasMore(data.hasMore);
    } catch {
      // sort failure is non-critical; keep existing repos
    } finally {
      setReposLoading(false);
    }
  }, [currentUsername, sort]);

  const loadMore = useCallback(async () => {
    if (!currentUsername || !hasMore) return;
    const nextPage = page + 1;
    setReposLoading(true);

    try {
      const res = await fetch(`${API_BASE}/user/${currentUsername}/repos?page=${nextPage}&sort=${sort}`);
      const data = await res.json();
      setRepos((prev) => [...prev, ...data.repos]);
      setHasMore(data.hasMore);
      setPage(nextPage);
    } catch {
      // silently fail; user can retry
    } finally {
      setReposLoading(false);
    }
  }, [currentUsername, page, sort, hasMore]);

  return { user, repos, loading, reposLoading, error, hasMore, sort, changeSort, search, loadMore };
}
