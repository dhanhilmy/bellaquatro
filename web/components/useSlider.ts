'use client'
import {useCallback, useEffect, useState} from 'react'

export function useSlider(count: number, interval = 7000) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = useCallback((d: number) => setI((x) => (x + d + count) % count), [count])
  useEffect(() => {
    if (paused || count < 2) return
    const t = setInterval(() => go(1), interval)
    return () => clearInterval(t)
  }, [paused, count, interval, go])
  return {i, go, pause: () => setPaused(true), resume: () => setPaused(false)}
}
