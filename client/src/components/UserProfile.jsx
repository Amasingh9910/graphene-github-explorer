import { ProfileSkeleton } from './Skeleton';
import LanguageChart from './LanguageChart';

function Stat({ label, value }) {
  return (
    <div className="text-center p-2 bg-gray-50 rounded-lg">
      <div className="text-sm font-bold text-gray-900">{value?.toLocaleString() ?? '—'}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}

export default function UserProfile({ user, repos, loading }) {
  if (loading) return <ProfileSkeleton />;
  if (!user) return null;

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="flex items-start gap-4">
          <img
            src={user.avatar_url}
            alt={user.login}
            className="w-16 h-16 rounded-full ring-2 ring-gray-100"
          />
          <div className="min-w-0">
            <h2 className="font-bold text-gray-900 truncate">{user.name || user.login}</h2>
            <a
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-blue-600 hover:underline"
            >
              @{user.login}
            </a>
          </div>
        </div>

        {user.bio && (
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">{user.bio}</p>
        )}

        <div className="mt-4 space-y-1 text-sm text-gray-600">
          {user.location && (
            <div className="flex items-center gap-1.5">
              <span>📍</span>
              <span>{user.location}</span>
            </div>
          )}
          {user.blog && (
            <div className="flex items-center gap-1.5">
              <span>🔗</span>
              <a
                href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline truncate"
              >
                {user.blog}
              </a>
            </div>
          )}
          {user.company && (
            <div className="flex items-center gap-1.5">
              <span>🏢</span>
              <span>{user.company}</span>
            </div>
          )}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <Stat label="Followers" value={user.followers} />
          <Stat label="Following" value={user.following} />
          <Stat label="Repos" value={user.public_repos} />
        </div>
      </div>

      {repos.length > 0 && <LanguageChart repos={repos} />}
    </>
  );
}
