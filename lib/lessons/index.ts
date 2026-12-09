import { lessonsStart } from "./01-start";
import { lessonsControl } from "./02-strings-control";
import { lessonsData } from "./03-for-lists-dicts";
import { lessonsAdvanced } from "./04-functions-projects";
import { lessonsIntermediate } from "./05-intermediate";
import { lessonsCore } from "./06-core";
import { lessonsAdvancedCore } from "./07-advanced";
import { lessonsProjects } from "./08-projects";
import type { Lesson } from "../types";

export const lessons: Lesson[] = [
  ...lessonsStart,
  ...lessonsControl,
  ...lessonsData,
  ...lessonsAdvanced,
  ...lessonsIntermediate,
  ...lessonsCore,
  ...lessonsAdvancedCore,
  ...lessonsProjects,
].sort((a, b) => a.order - b.order);

export const totalLessons = lessons.length;
export const totalExercises = lessons.reduce((sum, l) => sum + l.exercises.length, 0);

export function getLessonBySlug(slug: string) {
  return lessons.find((l) => l.slug === slug);
}

export function getLessonById(id: string) {
  return lessons.find((l) => l.id === id);
}

export function getLessonIndex(slug: string) {
  return lessons.findIndex((l) => l.slug === slug);
}

export function getNextLesson(slug: string) {
  const i = getLessonIndex(slug);
  return i >= 0 ? lessons[i + 1] : undefined;
}

export function getPrevLesson(slug: string) {
  const i = getLessonIndex(slug);
  return i > 0 ? lessons[i - 1] : undefined;
}

export function getLessonHref(slug: string) {
  return `/learn/${slug}`;
}

export const phases = [
  {
    name: "第一阶段 · 启蒙",
    desc: "和 Python 打个招呼，学会表达与计算",
    color: "sakura",
    lessons: lessons.slice(0, 3),
  },
  {
    name: "第二阶段 · 基础",
    desc: "让程序做判断、重复干活、管理数据",
    color: "lavender",
    lessons: lessons.slice(3, 9),
  },
  {
    name: "第三阶段 · 进阶",
    desc: "封装函数，完成属于你的小项目",
    color: "mint",
    lessons: lessons.slice(9, 12),
  },
  {
    name: "第四阶段 · 拓展",
    desc: "字符串、集合、函数进阶与类，写出更完整的程序",
    color: "peach",
    lessons: lessons.slice(12, 16),
  },
  {
    name: "第五阶段 · 核心",
    desc: "文件、异常、生成器、装饰器、标准库与正则",
    color: "sky",
    lessons: lessons.slice(16, 22),
  },
  {
    name: "第六阶段 · 工程",
    desc: "面向对象进阶、算法、测试、类型、异步与结业项目",
    color: "gold",
    lessons: lessons.slice(22, 28),
  },
  {
    name: "第七阶段 · 项目实战",
    desc: "销售分析、日志分析、任务管理、文字游戏与 Web API",
    color: "rose",
    lessons: lessons.slice(28),
  },
];
