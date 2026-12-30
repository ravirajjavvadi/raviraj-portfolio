// Zero-dependency Web Audio API tactile micro-sound engine
// Instant load, zero external MP3 downloads, safe for SSR & mobile

let audioCtx: AudioContext | null = null
const STORAGE_KEY = 'jr_sound_enabled'

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || (window as any).webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) {
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const val = localStorage.getItem(STORAGE_KEY)
    return val === null ? true : val === '1'
  } catch {
    return true
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0')
  } catch {
    // ignore storage errors
  }
  if (enabled) {
    playClick()
  }
}

function playTone(
  freqStart: number,
  freqEnd: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.035
) {
  if (!isSoundEnabled()) return
  const ctx = getContext()
  if (!ctx || ctx.state !== 'running') return

  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(freqStart, now)
  osc.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 40), now + duration)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + duration + 0.02)
}

export function playHover() {
  playTone(540, 680, 0.045, 'triangle', 0.015)
}

export function playClick() {
  playTone(320, 140, 0.06, 'sine', 0.04)
}

export function playOpen() {
  playTone(220, 520, 0.14, 'triangle', 0.03)
}

export function playSuccess() {
  if (!isSoundEnabled()) return
  const ctx = getContext()
  if (!ctx || ctx.state !== 'running') return
  playTone(523.25, 523.25, 0.12, 'sine', 0.03)
  setTimeout(() => playTone(659.25, 659.25, 0.14, 'sine', 0.03), 75)
  setTimeout(() => playTone(783.99, 1046.5, 0.22, 'triangle', 0.035), 150)
}
