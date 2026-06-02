import { useState } from 'react';

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  Go: '#00ADD8',
  Rust: '#dea584',
  CSS: '#563d7c',
  HTML: '#e34c26',
  Ruby: '#701516',
  PHP: '#4F5D95',
  'C++': '#f34b7d',
  C: '#555555',
  Shell: '#89e051',
};

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? 's' : ''} ago`;
  return `${Math.floor(months / 12)} year${Math.floor(months / 12) > 1 ? 's' : ''} ago`;
}

export default function RepoCard({ repo }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-300 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-blue-600 hover:underline text-sm truncate block"
          >
            {repo.name}
          </a>
          {repo.description && (
            <p className="text-xs text-gray-600 mt-1 line-clamp-2">{repo.description}</p>
          )}
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500 flex-shrink-0">
          <span>⭐</span>
          <span>{repo.stargazers_count.toLocaleString()}</span>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-3 text-xs text-gray-500 flex-wrap">
        {repo.language && (
          <span className="flex items-center gap-1">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: LANG_COLORS[repo.language] || '#8b949e' }}
            />
            {repo.language}
          </span>
        )}
        {repo.forks_count > 0 && (
          <span>🍴 {repo.forks_count.toLocaleString()}</span>
        )}
        <span>Updated {timeAgo(repo.updated_at)}</span>

        <button
          onClick={() => setExpanded((p) => !p)}
          className="ml-auto text-blue-500 hover:text-blue-700 transition-colors"
        >
          {expanded ? '▲ Less' : '▼ More'}
        </button>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-2 text-xs text-gray-600">
          <div>
            <span className="font-medium">Default branch: </span>
            {repo.default_branch}
          </div>
          <div>
            <span className="font-medium">Open issues: </span>
            {repo.open_issues_count}
          </div>
          <div>
            <span className="font-medium">Watchers: </span>
            {repo.watchers_count}
          </div>
          <div>
            <span className="font-medium">License: </span>
            {repo.license?.spdx_id || 'None'}
          </div>
          <div className="col-span-2">
            <span className="font-medium">Created: </span>
            {new Date(repo.created_at).toLocaleDateString()}
          </div>
          {repo.topics?.length > 0 && (
            <div className="col-span-2 flex flex-wrap gap-1 mt-1">
              {repo.topics.map((t) => (
                <span key={t} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
