'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Track = 'remix' | 'foundry'

interface TrackContextType {
  track: Track
  setTrack: (t: Track) => void
}

const TrackContext = createContext<TrackContextType>({
  track: 'remix',
  setTrack: () => {},
})

export function TrackProvider({ children }: { children: ReactNode }) {
  const [track, setTrackState] = useState<Track>('remix')

  useEffect(() => {
    const saved = localStorage.getItem('preferred-track') as Track | null
    if (saved === 'remix' || saved === 'foundry') {
      setTrackState(saved)
    }
  }, [])

  const setTrack = (t: Track) => {
    setTrackState(t)
    localStorage.setItem('preferred-track', t)
  }

  return (
    <TrackContext.Provider value={{ track, setTrack }}>
      {children}
    </TrackContext.Provider>
  )
}

export function useTrack() {
  return useContext(TrackContext)
}

export function RemixContent({ children }: { children: ReactNode }) {
  const { track } = useTrack()
  if (track !== 'remix') return null
  return <>{children}</>
}

export function FoundryContent({ children }: { children: ReactNode }) {
  const { track } = useTrack()
  if (track !== 'foundry') return null
  return <>{children}</>
}
