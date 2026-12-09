import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const dir = path.resolve("lib/lessons");
const files = ["01-start.ts", "02-strings-control.ts", "03-for-lists-dicts.ts", "04-functions-projects.ts", "05-intermediate.ts", "06-core.ts", "07-advanced.ts", "08-projects.ts"];

function load(file) {
  const src = fs.readFileSync(path.join(dir, file), "utf8");
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const module = { exports: {} };
  const fn = new Function("exports", "module", "require", js);
  fn(module.exports, module, () => ({}));
  return module.exports;
}

const all = {};
for (const f of files) Object.assign(all, load(f));
const lessons = [
  ...all.lessonsStart,
  ...all.lessonsControl,
  ...all.lessonsData,
  ...all.lessonsAdvanced,
  ...all.lessonsIntermediate,
  ...all.lessonsCore,
  ...all.lessonsAdvancedCore,
  ...all.lessonsProjects,
].sort((a, b) => a.order - b.order);

const data = lessons.map((l) => ({
  id: l.id,
  order: l.order,
  title: l.title,
  slug: l.slug,
  exercises: l.exercises.map((e) => ({
    id: e.id,
    title: e.title,
    solution: e.solution,
    tests: e.tests,
  })),
}));

fs.writeFileSync(path.resolve("qa/lessons.json"), JSON.stringify(data, null, 2));
console.log(JSON.stringify({ lessons: lessons.length, exercises: data.reduce((n, l) => n + l.exercises.length, 0), last: lessons.at(-1)?.slug }));
