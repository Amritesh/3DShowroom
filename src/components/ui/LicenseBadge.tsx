interface LicenseBadgeProps {
  type: string
  attribution: string
  sourceUrl: string
}

export default function LicenseBadge({ type, attribution, sourceUrl }: LicenseBadgeProps) {
  return (
    <div className="flex items-start gap-2 bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs text-gray-500">
      <svg className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <div>
        <span className="font-semibold text-gray-600">3D Model License: {type} — </span>
        <span>{attribution} </span>
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-600 hover:underline"
        >
          View source ↗
        </a>
      </div>
    </div>
  )
}
