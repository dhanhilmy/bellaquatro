'use client'
import Link from 'next/link'
import {useCallback, useEffect, useRef, useState} from 'react'
import Picture from './Picture'
import {PauseIcon, PlayIcon, SoundIcon} from './Icons'
import type {Img} from '@/lib/types'

// The intro (designer's revision) plays once per visit: a script in app/layout.tsx sets
// html[data-intro] before the first paint, and the CSS animations in globals.css run only while it is
// there. finish() removes it, so every element jumps to its resting state. The video itself plays
// (silently) whenever the hero is on screen, intro or not. Music is a separate, full-length track that
// is downloaded only when the visitor turns the sound on, so it never restarts with the short video loop.
export const INTRO_MS = 5000

type Props = {
  title?: string
  image?: Img
  video?: string | null
  music?: string | null
  buttonLabel?: string
  buttonHref: string
}

export default function HeroIntro({title, image, video, music, buttonLabel, buttonHref}: Props) {
  const section = useRef<HTMLElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const [intro, setIntro] = useState(false)
  const [paused, setPaused] = useState(false) // paused by the visitor, not by scrolling away
  const [soundOn, setSoundOn] = useState(false)
  const soundOnRef = useRef(false)
  // The video fades in over black once its first frame plays. The hero image is used only when the
  // video will not play (no video, reduced motion, data saver, or a load error): showing it as the
  // poster made it flash and then get replaced by a different picture.
  const [ready, setReady] = useState(false)
  const [useImage, setUseImage] = useState(!video)

  const finish = useCallback(() => {
    document.documentElement.removeAttribute('data-intro')
    setIntro(false)
  }, [])

  // Intro timer, Escape to skip, and cleanup if the visitor leaves Home mid-intro.
  useEffect(() => {
    if (!document.documentElement.hasAttribute('data-intro')) return
    setIntro(true)
    const timer = setTimeout(finish, INTRO_MS)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && finish()
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
      document.documentElement.removeAttribute('data-intro')
    }
  }, [finish])

  // Play while the hero is on screen, pause when it scrolls away (the music follows the video).
  // Reduced motion and data saver show the hero image instead.
  useEffect(() => {
    const v = player.current
    if (!v || !section.current) return
    const saveData = (navigator as Navigator & {connection?: {saveData?: boolean}}).connection?.saveData
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || saveData) {
      setPaused(true)
      setUseImage(true)
      return
    }
    v.preload = 'auto'
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !v.dataset.userPaused) v.play().catch(() => setPaused(true))
      else v.pause()
    }, {threshold: 0.2})
    io.observe(section.current)
    return () => io.disconnect()
  }, [video])

  const togglePlay = () => {
    const v = player.current
    if (!v) return
    if (v.paused) {
      delete v.dataset.userPaused
      v.play().then(() => setPaused(false), () => setPaused(true))
    } else {
      v.dataset.userPaused = '1'
      v.pause()
      setPaused(true)
    }
  }

  // Browsers allow sound only after a click, so music starts here. Turning it off pauses the track, and
  // turning it on again continues from the same point.
  const toggleSound = () => {
    const a = audio.current
    if (!a) return
    const on = !soundOnRef.current
    soundOnRef.current = on
    setSoundOn(on)
    if (on && !(player.current?.paused ?? false)) a.play().catch(() => {})
    else if (!on) a.pause()
  }
  const onVideoPlay = () => {
    setPaused(false)
    if (soundOnRef.current) audio.current?.play().catch(() => {})
  }
  const onVideoPause = () => audio.current?.pause()

  const lines = (title || '').split('\n')
  const control = 'grid size-11 place-items-center rounded-full border-2 border-white/80 text-white backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold max-md:size-10'

  return (
    <section
      ref={section}
      className="relative h-[clamp(640px,calc(100vh/var(--zoom)-112px),963px)] overflow-hidden bg-black max-md:h-[clamp(480px,calc(100svh-64px),640px)]"
    >
      {/* the media slowly settles from 112% to 100% during the intro */}
      <div className="intro-push absolute inset-0">
        {useImage && <Picture img={image} w={1920} priority className="absolute inset-0 size-full" />}
        {video && (
          <video
            ref={player}
            src={video}
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={onVideoPlay}
            onPause={onVideoPause}
            onPlaying={() => setReady(true)}
            onError={() => setUseImage(true)}
            aria-hidden
            className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
      </div>
      {video && music && <audio ref={audio} src={music} loop preload="none" />}
      {/* black layer at 30% so the white text stands out; during the intro a full black curtain fades away on top */}
      <div className="absolute inset-0 bg-black/30" aria-hidden />
      <div className="intro-curtain pointer-events-none absolute inset-0 bg-black opacity-0" aria-hidden />

      <div className="wrap grid-12 relative h-full content-center">
        <div className="col-start-2 col-end-[-1] max-lg:col-span-full">
          <h1 className="max-w-[420px] text-[60px] leading-[1.1] font-bold text-white max-md:max-w-[300px] max-md:text-[40px]">
            {lines.map((line, i) => (
              <span key={i} className="intro-line block" style={{'--i': i} as React.CSSProperties}>
                {line}
              </span>
            ))}
          </h1>
          {buttonLabel && (
            <Link
              href={buttonHref}
              onClick={intro ? finish : undefined}
              className="intro-button mt-7 inline-flex h-[72px] w-[246px] items-center justify-center rounded-base bg-gold text-base font-bold text-white transition-colors hover:bg-gold-dark max-md:h-14 max-md:w-[200px]"
            >
              {buttonLabel}
            </Link>
          )}
        </div>
      </div>

      <div className="wrap absolute inset-x-0 bottom-10 flex justify-end gap-3 max-md:bottom-5">
        {/* Skip shows only while html[data-intro] is set; its bar fills over the 5 seconds */}
        <button type="button" onClick={finish} className="intro-skip relative hidden h-11 items-center overflow-hidden rounded-base border-2 border-white/80 px-5 text-sm font-bold tracking-[0.2em] text-white uppercase backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold max-md:h-10">
          Skip intro
          <span className="intro-progress absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gold" aria-hidden />
        </button>
        {video && music && (
          <button type="button" onClick={toggleSound} aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'} aria-pressed={soundOn} className={control}>
            <SoundIcon muted={!soundOn} />
          </button>
        )}
        {video && (
          <button type="button" onClick={togglePlay} aria-label={paused ? 'Play video' : 'Pause video'} className={`intro-after ${control}`}>
            {paused ? <PlayIcon /> : <PauseIcon />}
          </button>
        )}
      </div>
    </section>
  )
}
