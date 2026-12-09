"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Exercise } from "@/lib/types";
import { markExercise } from "@/lib/progress";
import { Markdown } from "@/components/markdown";
import { CodeRunner } from "@/components/code-runner";

export function ExerciseCard({
  lessonId,
  lessonTitle,
  exercise,
  index,
  initialPassed,
}: {
  lessonId: string;
  lessonTitle: string;
  exercise: Exercise;
  index: number;
  initialPassed: boolean;
}) {
  const [passed, setPassed] = useState(initialPassed);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync saved state for this exercise
    setPassed(initialPassed);
  }, [initialPassed]);

  const onPass = useCallback(() => {
    setPassed(true);
    markExercise(lessonId, exercise.id);
  }, [exercise.id, lessonId]);

  return (
    <article id={`exercise-${exercise.id}`} className={`exercise-card ${passed ? "passed" : ""}`}>
      <div className="exercise-head">
        <div className="flex items-start gap-3">
          <span className="exercise-num">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="text-base font-black leading-snug">
              练习 {index + 1} · {exercise.title}
            </h3>
            <div className="mt-1.5">
              <Markdown className="!text-sm">{exercise.prompt}</Markdown>
            </div>
          </div>
        </div>
        {passed ? (
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-[rgba(111,207,192,.16)] px-2.5 py-1 text-[10px] font-black text-[#2f7c6f]">
            <CheckCircle2 size={12} /> 已通过
          </span>
        ) : (
          <span className="shrink-0 rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-bold text-[color:var(--ink-soft)]">
            待完成
          </span>
        )}
      </div>

      <div className="mt-4">
        <CodeRunner
          initialCode={exercise.starter}
          tests={exercise.tests}
          solution={exercise.solution}
          hints={exercise.hints}
          onPass={onPass}
          lessonTitle={lessonTitle}
          exerciseTitle={`练习 ${index + 1} · ${exercise.title}`}
          height="240px"
        />
      </div>
    </article>
  );
}
