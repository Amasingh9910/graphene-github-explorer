export default function ErrorState({ message }) {
  const isNotFound = message?.toLowerCase().includes('not found');
  const isRateLimit = message?.toLowerCase().includes('rate limit');

  return (
    <div className="bg-white rounded-xl border border-red-200 p-8 text-center max-w-md mx-auto mt-8">
      <div className="text-4xl mb-3">
        {isNotFound ? '🔍' : isRateLimit ? '⏳' : '⚠️'}
      </div>
      <h3 className="font-semibold text-gray-900 mb-1">
        {isNotFound ? 'User not found' : isRateLimit ? 'Rate limit reached' : 'Something went wrong'}
      </h3>
      <p className="text-sm text-gray-500">{message}</p>
    </div>
  );
}
