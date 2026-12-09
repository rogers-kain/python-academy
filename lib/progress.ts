"use client";

import { useEffect, useState } from "react";

export interface Progress {
  completedLessons: string[];
  passed: Record<string, string[]>;
  lastLesson?: string;
  updatedAt?: string;
}

const KEY = "py-academy-progress-v1";
const EVENT = "py-academy-progress";

const EMPTY: Progress = { completedLessons: [], passed: {} };

export function readProgress(): Progress {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const data = JSON.parse(raw) as Progress;
    return {
      completedLessons: Array.isArray(data.completedLessons) ? data.completedLessons : [],
      passed: data.passed && typeof data.passed === "object" ? data.passed : {},
      lastLesson: data.lastLesson,
      updatedAt: data.updatedAt,
    };
  } catch {
    return EMPTY;
  }
}

export function writeProgress(next: Progress) {
  if (typeof window === "undefined") return;
  const payload = { ...next, updatedAt: new Date().toISOString() };
  window.localStorage.setItem(KEY, JSON.stringify(payload));
  window.dispatchEvent(new CustomEvent(EVENT, { detail: payload }));
}

export function markExercise(lessonId: string, exerciseId: string) {
  const p = readProgress();
  const list = new Set(p.passed[lessonId] || []);
  list.add(exerciseId);
  writeProgress({ ...p, passed: { ...p.passed, [lessonId]: [...list] }, lastLesson: lessonId });
}

export function markLessonComplete(lessonId: string) {
  const p = readProgress();
  const set = new Set(p.completedLessons);
  set.add(lessonId);
  writeProgress({ ...p, completedLessons: [...set], lastLesson: lessonId });
}

export function resetProgress() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new CustomEvent(EVENT, { detail: EMPTY }));
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(EMPTY);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate local progress after mount
    setProgress(readProgress());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<Progress>).detail;
      setProgress(detail || readProgress());
    };
    window.addEventListener(EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  return progress;
}

export function exercisePassed(progress: Progress, lessonId: string, exerciseId: string) {
  return (progress.passed[lessonId] || []).includes(exerciseId);
}
