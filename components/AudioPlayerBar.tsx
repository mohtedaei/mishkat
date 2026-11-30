'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  X,
} from 'lucide-react';
import type { ScholarLecture } from '@/data/scholars';

interface AudioPlayerBarProps {
  lecture: ScholarLecture | null;
  scholarName: string;
  onClose: () => void;
}

function formatSeconds(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const mins = Math.floor(clamped / 60);
  const rem = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  lecture,
  scholarName,
  onClose,
}) => {
  const [isPlaying, setIsPlaying] = useState(!!lecture);
  const [currentSec, setCurrentSec] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.25 | 1.5>(1);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!lecture) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        const ctx = audioCtxRef.current || new AudioCtx();
        audioCtxRef.current = ctx;
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(329.63, ctx.currentTime);
        gain.gain.setValueAtTime(0.03, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
      }
    } catch {
      // Ignore audio context restriction
    }
  }, [lecture]);

  useEffect(() => {
    if (!lecture || !isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentSec((prev) => {
        const next = prev + speed;
        if (next >= lecture.durationSec) {
          setIsPlaying(false);
          return lecture.durationSec;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [lecture, isPlaying, speed]);

  if (!lecture) return null;

  const progressPct = Math.min(100, (currentSec / lecture.durationSec) * 100);

  const cycleSpeed = () => {
    setSpeed((prev) => (prev === 1 ? 1.25 : prev === 1.25 ? 1.5 : 1));
  };

  return (
    <div
      className="fixed bottom-16 left-0 right-0 z-40 border-t border-stone-300 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/95 md:bottom-0"
      role="region"
      aria-label="مشغل المحاضرة الصوتية"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-900 text-amber-200 dark:bg-emerald-800">
            <Volume2 className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-stone-900 dark:text-stone-100">
              {lecture.title}
            </p>
            <p className="truncate text-xs text-stone-600 dark:text-stone-400">
              {scholarName} · {lecture.series}
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-1.5 md:max-w-md">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCurrentSec((s) => Math.max(0, s - 15))}
              aria-label="ترجيع ١٥ ثانية"
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              <RotateCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-emerald-900 text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() =>
                setCurrentSec((s) => Math.min(lecture.durationSec, s + 15))
              }
              aria-label="تقديم ١٥ ثانية"
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <div className="flex flex-1 items-center gap-2" dir="ltr">
              <span className="tabular-nums text-[11px] text-stone-500 dark:text-stone-400">
                {formatSeconds(currentSec)}
              </span>
              <input
                type="range"
                min={0}
                max={lecture.durationSec}
                value={Math.floor(currentSec)}
                onChange={(e) => setCurrentSec(Number(e.target.value))}
                aria-label="موضع التشغيل"
                className="h-1.5 flex-1 cursor-pointer accent-emerald-800 dark:accent-emerald-500"
                style={{
                  background: `linear-gradient(to right, #14532d ${progressPct}%, #d6d3d1 ${progressPct}%)`,
                }}
              />
              <span className="tabular-nums text-[11px] text-stone-500 dark:text-stone-400">
                {lecture.duration}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 md:justify-end">
          <button
            type="button"
            onClick={cycleSpeed}
            className="min-h-[40px] rounded-lg border border-stone-200 px-2.5 py-1 text-xs font-medium tabular-nums text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800 whitespace-nowrap"
          >
            {speed}x
          </button>
          <a
            href={lecture.youtubeSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-emerald-900 hover:bg-emerald-50 dark:border-stone-700 dark:text-emerald-300 dark:hover:bg-emerald-950/40 whitespace-nowrap"
          >
            <span>الأرشيف الكامل</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق المشغل"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
