export type TestKind = "python" | "stdout";

export interface ExerciseTest {
  /** 测试名，展示给学习者 */
  name: string;
  /** python = 运行一段断言代码；stdout = 比对程序输出 */
  kind?: TestKind;
  /** kind=python 时执行的 Python 代码 */
  code?: string;
  /** kind=stdout 时期望的完整输出 */
  expect?: string;
}

export interface Exercise {
  id: string;
  title: string;
  /** 题目描述，支持简单 markdown（**加粗**、列表、段落） */
  prompt: string;
  /** 编辑器初始代码 */
  starter: string;
  /** 参考答案，用于 AI 出题自检 / 查看答案 */
  solution: string;
  tests: ExerciseTest[];
  hints: string[];
}

export interface LessonSection {
  heading?: string;
  /** 正文，支持 **加粗** 与段落换行 */
  body: string;
  /** 可选示例代码 */
  code?: string;
  /** 示例运行结果 */
  output?: string;
  /** 小贴士 */
  tip?: string;
  /** 常见坑 */
  warn?: string;
}

export interface Lesson {
  id: string;
  slug: string;
  order: number;
  title: string;
  subtitle: string;
  emoji: string;
  level: "入门" | "基础" | "进阶" | "项目";
  minutes: number;
  objectives: string[];
  sections: LessonSection[];
  exercises: Exercise[];
}

export interface TestResult {
  name: string;
  pass: boolean;
  error?: string;
}

export interface RunResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  tests: TestResult[];
  error?: string;
  line?: number;
  duration?: number;
}
