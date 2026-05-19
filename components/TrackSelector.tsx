'use client'

import { useTrack } from './TrackContext'

export function TrackSelector() {
  const { track, setTrack } = useTrack()

  return (
    <div className="flex p-1 bg-[#171717] rounded-lg border border-[#262626] mb-8 inline-flex">
      <button
        onClick={() => setTrack('remix')}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
          track === 'remix'
            ? 'bg-[#262626] text-[#fafafa] shadow-sm'
            : 'text-[#737373] hover:text-[#a3a3a3]'
        }`}
      >
        <span>⚡</span>
        <span>Remix IDE</span>
        <span className="text-xs opacity-60 ml-1 hidden sm:inline">— Quick & Easy</span>
      </button>
      <button
        onClick={() => setTrack('foundry')}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
          track === 'foundry'
            ? 'bg-[#262626] text-[#fbbf24] shadow-sm'
            : 'text-[#737373] hover:text-[#a3a3a3]'
        }`}
      >
        <span>🔨</span>
        <span>Foundry</span>
        <span className="text-xs opacity-60 ml-1 hidden sm:inline">— Local Dev</span>
      </button>
    </div>
  )
}
