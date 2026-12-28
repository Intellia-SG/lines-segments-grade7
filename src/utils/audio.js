// src/utils/audio.js — High fidelity Alice audio engine (Static MP3 + ElevenLabs API + Web Audio SFX)
import { audioMap } from './audioMap.js';
import { VOICE_ID, VOICE_MODEL, VOICE_SETTINGS } from '../config/audio.config.js';

const BASE_URL = import.meta.env?.BASE_URL || '/';

let isMutedFlag = false;
let currentAudio = null;
let audioQueue = [];
let isPlayingQueue = false;
let currentPlaybackSession = 0;

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playClickSound() {
  if (isMutedFlag) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.04);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch {
    // ignore
  }
}

export function playCorrectChime() {
  if (isMutedFlag) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.12, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.25);
    });
  } catch {
    // ignore
  }
}

export function playWrongTone() {
  if (isMutedFlag) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(200, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch {
    // ignore
  }
}

export const sounds = {
  click: playClickSound,
  correct: playCorrectChime,
  wrong: playWrongTone,
  streak: playCorrectChime,
  badge: playCorrectChime,
};

export function setMuted(muted) {
  isMutedFlag = Boolean(muted);
  if (isMutedFlag) {
    stopNarration();
  }
}

export function isAudioMuted() {
  return isMutedFlag;
}

export function isMuted() {
  return isMutedFlag;
}

export function stopNarration() {
  currentPlaybackSession++;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.onended = null;
    currentAudio.onerror = null;
    currentAudio.src = '';
    currentAudio = null;
  }
  audioQueue = [];
  isPlayingQueue = false;
}

export const stopAudio = stopNarration;

const dynamicAudioCache = new Map();

export function getAudioUrl(item) {
  const text = typeof item === 'string' ? item : item?.text;
  if (!text) return null;
  if (audioMap && audioMap[text]) {
    const p = audioMap[text];
    return p.startsWith('http') ? p : `${BASE_URL}${p.replace(/^\//, '')}`;
  }
  if (dynamicAudioCache.has(text)) {
    return dynamicAudioCache.get(text);
  }
  return null;
}

export async function resolveAudioUrl(item) {
  const text = typeof item === 'string' ? item : item?.text;
  const style = (typeof item === 'object' && item?.style) || 'statement';
  if (!text) return null;

  const staticUrl = getAudioUrl(text);
  if (staticUrl) return staticUrl;

  const apiKey = import.meta.env?.VITE_ELEVENLABS_API_KEY;
  if (!apiKey) return null;

  try {
    const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        model_id: VOICE_MODEL,
        voice_settings: settings,
      }),
    });

    if (res.ok) {
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      dynamicAudioCache.set(text, blobUrl);
      return blobUrl;
    }
  } catch {
    // Silent fallback
  }
  return null;
}

export function narrate(segments, restart = true) {
  if (isMutedFlag) return;
  if (restart) {
    stopNarration();
  }
  if (!segments || (Array.isArray(segments) && segments.length === 0)) return;

  const queue = Array.isArray(segments) ? [...segments] : [segments];
  audioQueue = queue;

  if (!isPlayingQueue) {
    playNextInQueue();
  }
}

async function playNextInQueue() {
  if (isMutedFlag || audioQueue.length === 0) {
    isPlayingQueue = false;
    currentAudio = null;
    return;
  }

  const sessionId = currentPlaybackSession;
  isPlayingQueue = true;

  const item = audioQueue.shift();
  const text = typeof item === 'string' ? item : item?.text;
  if (!text) {
    playNextInQueue();
    return;
  }

  let url = getAudioUrl(item);
  if (!url) {
    url = await resolveAudioUrl(item);
  }

  if (sessionId !== currentPlaybackSession) {
    return;
  }

  if (!url) {
    playNextInQueue();
    return;
  }

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.onended = null;
    currentAudio.onerror = null;
    currentAudio = null;
  }

  try {
    const audio = new Audio(url);
    currentAudio = audio;

    audio.onended = () => {
      if (sessionId === currentPlaybackSession) {
        currentAudio = null;
        playNextInQueue();
      }
    };

    audio.onerror = () => {
      if (sessionId === currentPlaybackSession) {
        currentAudio = null;
        playNextInQueue();
      }
    };

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        if (sessionId === currentPlaybackSession) {
          currentAudio = null;
          playNextInQueue();
        }
      });
    }
  } catch {
    if (sessionId === currentPlaybackSession) {
      playNextInQueue();
    }
  }
}
