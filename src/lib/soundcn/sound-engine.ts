let audioContext: AudioContext | null = null
const bufferCache = new Map<string, AudioBuffer>()

export function getAudioContext(): AudioContext {
  if (!audioContext) {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext
    audioContext = new Ctx()
    bindGestureUnlock(audioContext)
  }
  return audioContext
}

/**
 * Mobile browsers keep audio locked until a user gesture. iOS also needs a
 * sound started inside that gesture, and can leave the context "interrupted"
 * (not "suspended") after a call or app switch, so resume on any non-running
 * state.
 */
export function ensureRunning(ctx: AudioContext) {
  if (ctx.state !== "running") {
    void ctx.resume().catch(() => {})
  }
}

function playSilence(ctx: AudioContext) {
  const source = ctx.createBufferSource()
  source.buffer = ctx.createBuffer(1, 1, 22050)
  source.connect(ctx.destination)
  source.start(0)
}

function bindGestureUnlock(ctx: AudioContext) {
  if (typeof document === "undefined") return

  // touchend/click/keydown grant user activation on iOS; touchstart does not.
  const events = ["touchend", "pointerup", "click", "keydown"] as const

  const unlock = () => {
    ensureRunning(ctx)
    playSilence(ctx)
    if (ctx.state === "running") {
      events.forEach((event) =>
        document.removeEventListener(event, unlock, true)
      )
    }
  }

  events.forEach((event) =>
    document.addEventListener(event, unlock, { capture: true, passive: true })
  )

  // Coming back to the tab after a call or app switch.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") ensureRunning(ctx)
  })
}

export async function decodeAudioData(dataUri: string): Promise<AudioBuffer> {
  const cached = bufferCache.get(dataUri)
  if (cached) return cached

  const ctx = getAudioContext()
  const base64 = dataUri.split(",")[1]
  const binaryString = atob(base64)
  const bytes = new Uint8Array(binaryString.length)
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i)
  }

  const audioBuffer = await ctx.decodeAudioData(bytes.buffer.slice(0))
  bufferCache.set(dataUri, audioBuffer)
  return audioBuffer
}

export interface PlaySoundOptions {
  volume?: number
  playbackRate?: number
  onEnd?: () => void
}

export interface SoundPlayback {
  stop: () => void
}

export async function playSound(
  dataUri: string,
  options: PlaySoundOptions = {}
): Promise<SoundPlayback> {
  const { volume = 1, playbackRate = 1, onEnd } = options
  const ctx = getAudioContext()
  ensureRunning(ctx)

  const buffer = await decodeAudioData(dataUri)
  const source = ctx.createBufferSource()
  const gain = ctx.createGain()

  source.buffer = buffer
  source.playbackRate.value = playbackRate
  gain.gain.value = volume

  source.connect(gain)
  gain.connect(ctx.destination)

  source.onended = () => {
    onEnd?.()
  }

  source.start(0)

  return {
    stop: () => {
      try {
        source.stop()
      } catch {
        // No-op if already stopped.
      }
    },
  }
}
