"use client"

import { useCallback, useEffect, useRef } from "react"

/** Plays an audio file on demand, created lazily on first use. */
export function useAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => () => audioRef.current?.pause(), [])

  return useCallback(() => {
    audioRef.current ??= new Audio(src)
    audioRef.current.currentTime = 0
    void audioRef.current.play().catch(() => {})
  }, [src])
}
