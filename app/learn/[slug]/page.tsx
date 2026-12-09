import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLessonBySlug, getNextLesson, getPrevLesson, lessons } from "@/lib/lessons";
import { LessonView } from "@/components/lesson-view";

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) return { title: "课程不存在 · 码上花园" };
  return {
    title: `${lesson.title} · 码上花园`,
    description: lesson.subtitle,
  };
}

export default async function LessonPage({ params }: PageProps<"/learn/[slug]">) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) notFound();

  return (
    <LessonView
      lesson={lesson}
      prev={getPrevLesson(slug)}
      next={getNextLesson(slug)}
    />
  );
}
