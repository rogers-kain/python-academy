import type { Lesson } from "../types";

const lesson29: Lesson = {
  id: "lesson-29",
  slug: "project-sales-report",
  order: 29,
  title: "项目一：销售数据分析报告",
  subtitle: "把一张乱糟糟的 CSV，变成老板看得懂的报告。",
  emoji: "📊",
  level: "项目",
  minutes: 60,
  objectives: [
    "解析并清洗 CSV 文本",
    "按商品汇总销量与收入",
    "找出收入最高的商品",
    "输出结构化 JSON 报告",
  ],
  sections: [
    {
      heading: "项目需求：从原始行到可用数据",
      body: "输入是逗号分隔的销售记录：`日期,商品,数量,单价`。真实数据一定有不完整、非数字、空行，解析时要跳过坏行，而不是整份崩掉。\n\n每条记录补一个 `revenue = 数量 × 单价`，后面汇总会反复用到。",
      code: String.raw`raw = """2026-12-01,键盘,2,199.0
2026-12-01,鼠标,3,89.0
2026-12-02,键盘,1,199.0
坏行"""

def parse_sales(raw):
    sales = []
    for line in raw.strip().splitlines():
        parts = line.split(",")
        if len(parts) != 4:
            continue
        date, product, qty, price = parts
        try:
            qty = int(qty)
            price = float(price)
        except ValueError:
            continue
        sales.append({
            "date": date,
            "product": product,
            "qty": qty,
            "price": price,
            "revenue": round(qty * price, 2),
        })
    return sales

print(len(parse_sales(raw)))`,
      output: "3",
      tip: "先保证「能读进来」，再谈统计；坏行跳过要留日志，不能静默吞掉。",
    },
    {
      heading: "聚合：按商品分组",
      body: "用字典做分组：键是商品名，值是 `{qty, revenue}`。`setdefault` 可以少写一次存在性判断。\n\n金额用 `round(..., 2)` 控制小数，避免 0.1 + 0.2 这类浮点尾数。",
      code: String.raw`def summarize(sales):
    result = {}
    for s in sales:
        item = result.setdefault(s["product"], {"qty": 0, "revenue": 0.0})
        item["qty"] += s["qty"]
        item["revenue"] = round(item["revenue"] + s["revenue"], 2)
    return result

sales = [
    {"product": "键盘", "qty": 2, "revenue": 398.0},
    {"product": "鼠标", "qty": 3, "revenue": 267.0},
    {"product": "键盘", "qty": 1, "revenue": 199.0},
]
print(summarize(sales))`,
      output: "{'键盘': {'qty': 3, 'revenue': 597.0}, '鼠标': {'qty': 3, 'revenue': 267.0}}",
    },
    {
      heading: "报告：总览 + 排名",
      body: "报告至少包含：总收入、最赚钱商品、分商品明细。用 `max(..., key=...)` 找第一名，再把结果 `json.dumps` 输出。\n\n真实项目里还可以加日期范围、同比、图表；先把最小可用报告跑通。",
      code: String.raw`import json

def build_report(sales):
    by_product = {}
    for s in sales:
        item = by_product.setdefault(s["product"], {"qty": 0, "revenue": 0.0})
        item["qty"] += s["qty"]
        item["revenue"] = round(item["revenue"] + s["revenue"], 2)
    total = round(sum(v["revenue"] for v in by_product.values()), 2)
    top = max(by_product, key=lambda k: by_product[k]["revenue"])
    return {"total_revenue": total, "top_product": top, "by_product": by_product}

sales = [
    {"product": "键盘", "qty": 2, "revenue": 398.0},
    {"product": "鼠标", "qty": 3, "revenue": 267.0},
    {"product": "键盘", "qty": 1, "revenue": 199.0},
]
print(json.dumps(build_report(sales), ensure_ascii=False))`,
      output: '{"total_revenue": 864.0, "top_product": "键盘", "by_product": {"键盘": {"qty": 3, "revenue": 597.0}, "鼠标": {"qty": 3, "revenue": 267.0}}}',
      warn: "金额统计涉及钱时，生产环境应使用 Decimal 或整数分，不要长期依赖 float。",
    },
    {
      heading: "本课小结",
      body: "- 解析要容错：坏行跳过，不整份崩\n- 分组用 dict + setdefault\n- 金额 round 两位；生产考虑 Decimal\n- 报告结构先定字段，再填数据\n- 能说清「总收入、第一名、明细」就是最小可用分析",
    },
  ],
  exercises: [
    {
      id: "ex-29-1",
      title: "解析并清洗销售行",
      prompt:
        "实现 `parse_sales(raw)`：每行 `日期,商品,数量,单价`，跳过字段不足或数字不合法的行，返回记录列表（含 `revenue`）。\n\n输出 `len(parse_sales(raw))`。",
      starter: String.raw`raw = """2026-12-01,键盘,2,199.0
2026-12-01,鼠标,3,89.0
2026-12-02,键盘,1,199.0
坏行"""

def parse_sales(raw):
    sales = []
    # 按行拆，校验字段与数字
    return sales

print(len(parse_sales(raw)))`,
      solution: String.raw`raw = """2026-12-01,键盘,2,199.0
2026-12-01,鼠标,3,89.0
2026-12-02,键盘,1,199.0
坏行"""

def parse_sales(raw):
    sales = []
    for line in raw.strip().splitlines():
        parts = line.split(",")
        if len(parts) != 4:
            continue
        date, product, qty, price = parts
        try:
            qty = int(qty)
            price = float(price)
        except ValueError:
            continue
        sales.append({
            "date": date,
            "product": product,
            "qty": qty,
            "price": price,
            "revenue": round(qty * price, 2),
        })
    return sales

print(len(parse_sales(raw)))`,
      tests: [
        { name: "跳过坏行后 3 条", kind: "python", code: String.raw`assert len(parse_sales(raw)) == 3` },
        { name: "第一条收入 398.0", kind: "python", code: String.raw`assert parse_sales(raw)[0]["revenue"] == 398.0` },
        { name: "输出 3", kind: "stdout", expect: "3" },
      ],
      hints: ["`raw.strip().splitlines()` 按行拆。", "字段数不是 4 就 `continue`。", "`int(qty)`/`float(price)` 失败就跳过。"],
    },
    {
      id: "ex-29-2",
      title: "按商品汇总",
      prompt:
        "实现 `summarize(sales)`：返回 `{商品: {\"qty\": 总数量, \"revenue\": 总收入}}`。\n\n用给定的 3 条记录，输出键盘的销量。",
      starter: String.raw`sales = [
    {"product": "键盘", "qty": 2, "revenue": 398.0},
    {"product": "鼠标", "qty": 3, "revenue": 267.0},
    {"product": "键盘", "qty": 1, "revenue": 199.0},
]

def summarize(sales):
    result = {}
    # 按商品累加
    return result

print(summarize(sales)["键盘"]["qty"])`,
      solution: String.raw`sales = [
    {"product": "键盘", "qty": 2, "revenue": 398.0},
    {"product": "鼠标", "qty": 3, "revenue": 267.0},
    {"product": "键盘", "qty": 1, "revenue": 199.0},
]

def summarize(sales):
    result = {}
    for s in sales:
        item = result.setdefault(s["product"], {"qty": 0, "revenue": 0.0})
        item["qty"] += s["qty"]
        item["revenue"] = round(item["revenue"] + s["revenue"], 2)
    return result

print(summarize(sales)["键盘"]["qty"])`,
      tests: [
        { name: "键盘销量 3", kind: "python", code: String.raw`assert summarize(sales)["键盘"]["qty"] == 3` },
        { name: "键盘收入 597.0", kind: "python", code: String.raw`assert summarize(sales)["键盘"]["revenue"] == 597.0` },
        { name: "输出 3", kind: "stdout", expect: "3" },
      ],
      hints: ["`setdefault(商品, {\"qty\":0,\"revenue\":0.0})`。", "分别累加 `qty` 和 `revenue`。", "收入用 `round(..., 2)`。"],
    },
    {
      id: "ex-29-3",
      title: "生成总报告",
      prompt:
        "实现 `build_report(sales)`：返回 `{\"total_revenue\": 总收入, \"top_product\": 第一名商品, \"by_product\": 汇总}`。\n\n输出 `build_report(sales)[\"top_product\"]`。",
      starter: String.raw`sales = [
    {"product": "键盘", "qty": 2, "revenue": 398.0},
    {"product": "鼠标", "qty": 3, "revenue": 267.0},
    {"product": "键盘", "qty": 1, "revenue": 199.0},
]

def build_report(sales):
    # 复用汇总逻辑，找第一名
    pass

print(build_report(sales)["top_product"])`,
      solution: String.raw`sales = [
    {"product": "键盘", "qty": 2, "revenue": 398.0},
    {"product": "鼠标", "qty": 3, "revenue": 267.0},
    {"product": "键盘", "qty": 1, "revenue": 199.0},
]

def build_report(sales):
    by_product = {}
    for s in sales:
        item = by_product.setdefault(s["product"], {"qty": 0, "revenue": 0.0})
        item["qty"] += s["qty"]
        item["revenue"] = round(item["revenue"] + s["revenue"], 2)
    total = round(sum(v["revenue"] for v in by_product.values()), 2)
    top = max(by_product, key=lambda k: by_product[k]["revenue"])
    return {"total_revenue": total, "top_product": top, "by_product": by_product}

print(build_report(sales)["top_product"])`,
      tests: [
        { name: "总收入 864.0", kind: "python", code: String.raw`assert build_report(sales)["total_revenue"] == 864.0` },
        { name: "第一名键盘", kind: "python", code: String.raw`assert build_report(sales)["top_product"] == "键盘"` },
        { name: "输出键盘", kind: "stdout", expect: "键盘" },
      ],
      hints: ["先汇总 `by_product`。", "总收入是各商品 revenue 之和。", "`max(by_product, key=lambda k: ...)` 找第一名。"],
    },
  ],
};

const lesson30: Lesson = {
  id: "lesson-30",
  slug: "project-log-analyzer",
  order: 30,
  title: "项目二：日志分析器",
  subtitle: "从几千行日志里，一眼看出哪里在冒烟。",
  emoji: "🪵",
  level: "项目",
  minutes: 55,
  objectives: [
    "用正则解析固定格式日志",
    "按级别和错误消息统计",
    "找出最高频错误",
    "输出可转发的告警报告",
  ],
  sections: [
    {
      heading: "日志长什么样",
      body: "常见格式：`时间 级别 消息`。先写正则把三部分拆出来；不匹配的行（空行、堆栈）直接跳过。\n\n解析成字典后，统计和筛选都方便。",
      code: String.raw`import re

line = "2026-12-01 10:01:00 ERROR db timeout"
pattern = re.compile(r"^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\s+(INFO|WARN|ERROR)\s+(.+)$")
m = pattern.match(line)
print(m.groups())`,
      output: "('2026-12-01 10:01:00', 'ERROR', 'db timeout')",
    },
    {
      heading: "统计：级别与高频错误",
      body: "`Counter` 最适合计数：级别分布、错误消息频次。\n\n`most_common(n)` 直接给出前 n 名；错误消息相同的行会合并。",
      code: String.raw`from collections import Counter

entries = [
    {"level": "INFO", "message": "start"},
    {"level": "ERROR", "message": "db timeout"},
    {"level": "ERROR", "message": "db timeout"},
    {"level": "WARN", "message": "slow"},
]

levels = Counter(e["level"] for e in entries)
errors = Counter(e["message"] for e in entries if e["level"] == "ERROR")
print(dict(levels))
print(errors.most_common(1))`,
      output: "{'INFO': 1, 'ERROR': 2, 'WARN': 1}\n[('db timeout', 2)]",
    },
    {
      heading: "告警：把结果说人话",
      body: "报告不只是一堆数字，要给出结论：总共多少条、错误率、最高频错误。\n\n真实系统可以接邮件/IM；这里先输出 JSON，后面接什么都行。",
      code: String.raw`import json

report = {
    "total": 4,
    "levels": {"INFO": 1, "ERROR": 2, "WARN": 1},
    "top_error": "db timeout",
}
print(json.dumps(report, ensure_ascii=False))`,
      output: '{"total": 4, "levels": {"INFO": 1, "ERROR": 2, "WARN": 1}, "top_error": "db timeout"}',
      tip: "错误率 = ERROR 条数 / 总条数；阈值告警比「有错误就报警」更实用。",
    },
    {
      heading: "本课小结",
      body: "- 固定格式日志先用正则拆字段\n- 不匹配的行跳过，但要记录跳过了多少\n- Counter 统计级别与高频错误\n- 报告要有总数、错误率、Top 错误\n- 先做离线分析，再接实时告警",
    },
  ],
  exercises: [
    {
      id: "ex-30-1",
      title: "解析日志行",
      prompt:
        "实现 `parse_log(text)`：把多行日志解析成 `{time, level, message}` 列表，跳过不匹配的行。\n\n输出解析出的条数。",
      starter: String.raw`import re

raw = """2026-12-01 10:00:00 INFO start
2026-12-01 10:01:00 ERROR db timeout
不是日志
2026-12-01 10:02:00 WARN slow"""

pattern = re.compile(r"^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\s+(INFO|WARN|ERROR)\s+(.+)$")

def parse_log(raw):
    entries = []
    # 逐行 match
    return entries

print(len(parse_log(raw)))`,
      solution: String.raw`import re

raw = """2026-12-01 10:00:00 INFO start
2026-12-01 10:01:00 ERROR db timeout
不是日志
2026-12-01 10:02:00 WARN slow"""

pattern = re.compile(r"^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\s+(INFO|WARN|ERROR)\s+(.+)$")

def parse_log(raw):
    entries = []
    for line in raw.strip().splitlines():
        m = pattern.match(line)
        if not m:
            continue
        time, level, message = m.groups()
        entries.append({"time": time, "level": level, "message": message})
    return entries

print(len(parse_log(raw)))`,
      tests: [
        { name: "解析出 3 条", kind: "python", code: String.raw`assert len(parse_log(raw)) == 3` },
        { name: "第二条是 ERROR", kind: "python", code: String.raw`assert parse_log(raw)[1]["level"] == "ERROR"` },
        { name: "输出 3", kind: "stdout", expect: "3" },
      ],
      hints: ["`pattern.match(line)` 不匹配就跳过。", "`m.groups()` 依次是时间、级别、消息。"],
    },
    {
      id: "ex-30-2",
      title: "统计日志级别",
      prompt:
        "实现 `count_levels(entries)`，返回每个级别出现的次数。\n\n用给定日志，输出 ERROR 的次数。",
      starter: String.raw`from collections import Counter

entries = [
    {"level": "INFO", "message": "start"},
    {"level": "ERROR", "message": "db timeout"},
    {"level": "ERROR", "message": "db timeout"},
    {"level": "WARN", "message": "slow"},
]

def count_levels(entries):
    # 用 Counter
    pass

print(count_levels(entries)["ERROR"])`,
      solution: String.raw`from collections import Counter

entries = [
    {"level": "INFO", "message": "start"},
    {"level": "ERROR", "message": "db timeout"},
    {"level": "ERROR", "message": "db timeout"},
    {"level": "WARN", "message": "slow"},
]

def count_levels(entries):
    return Counter(e["level"] for e in entries)

print(count_levels(entries)["ERROR"])`,
      tests: [
        { name: "ERROR 2 次", kind: "python", code: String.raw`assert count_levels(entries)["ERROR"] == 2` },
        { name: "INFO 1 次", kind: "python", code: String.raw`assert count_levels(entries)["INFO"] == 1` },
        { name: "输出 2", kind: "stdout", expect: "2" },
      ],
      hints: ["`Counter(生成器)` 直接计数。", "返回的 Counter 可以像字典一样用 `[...]`。"],
    },
    {
      id: "ex-30-3",
      title: "找最高频错误",
      prompt:
        "实现 `top_errors(entries, n=1)`：只统计 ERROR，返回 `[(message, count), ...]` 的前 n 名。\n\n输出 `top_errors(entries)`。",
      starter: String.raw`from collections import Counter

entries = [
    {"level": "INFO", "message": "start"},
    {"level": "ERROR", "message": "db timeout"},
    {"level": "ERROR", "message": "db timeout"},
    {"level": "ERROR", "message": "cache miss"},
]

def top_errors(entries, n=1):
    # 只统计 ERROR，再 most_common
    pass

print(top_errors(entries))`,
      solution: String.raw`from collections import Counter

entries = [
    {"level": "INFO", "message": "start"},
    {"level": "ERROR", "message": "db timeout"},
    {"level": "ERROR", "message": "db timeout"},
    {"level": "ERROR", "message": "cache miss"},
]

def top_errors(entries, n=1):
    errors = Counter(e["message"] for e in entries if e["level"] == "ERROR")
    return errors.most_common(n)

print(top_errors(entries))`,
      tests: [
        { name: "第一名 db timeout/2", kind: "python", code: String.raw`assert top_errors(entries) == [("db timeout", 2)]` },
        { name: "前两名长度 2", kind: "python", code: String.raw`assert len(top_errors(entries, 2)) == 2` },
        { name: "输出列表", kind: "stdout", expect: "[('db timeout', 2)]" },
      ],
      hints: ["先过滤 `e[\"level\"] == \"ERROR\"`。", "`Counter(...).most_common(n)` 返回列表。"],
    },
  ],
};

const lesson31: Lesson = {
  id: "lesson-31",
  slug: "project-task-manager",
  order: 31,
  title: "项目三：命令行任务管理器",
  subtitle: "用 JSON 把任务存下来，关掉程序也不丢。",
  emoji: "✅",
  level: "项目",
  minutes: 60,
  objectives: [
    "设计任务的数据结构",
    "用 JSON 读写实现持久化",
    "实现新增、完成、列出",
    "理解 CLI 参数与入口",
  ],
  sections: [
    {
      heading: "数据结构：一条任务长什么样",
      body: "每条任务至少要有：自增 id、标题、是否完成、截止日期。列表就是 `list[dict]`。\n\nid 用当前最大 id + 1，避免删除后重复。",
      code: String.raw`def add_task(tasks, title, due=None):
    new_id = max([t["id"] for t in tasks], default=0) + 1
    task = {"id": new_id, "title": title, "done": False, "due": due}
    tasks.append(task)
    return task

tasks = [{"id": 1, "title": "买菜", "done": False, "due": None}]
print(add_task(tasks, "写作业"))`,
      output: "{'id': 2, 'title': '写作业', 'done': False, 'due': None}",
    },
    {
      heading: "持久化：JSON 存盘与读取",
      body: "`json.dump` 写文件，`json.load` 读文件。文件不存在时返回空列表，而不是报错。\n\n真实工具还要处理编码、损坏文件、并发写；先把单用户版本跑通。",
      code: String.raw`import json

def save_tasks(tasks, path="tasks.json"):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(tasks, f, ensure_ascii=False, indent=2)

def load_tasks(path="tasks.json"):
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

tasks = [{"id": 1, "title": "买菜", "done": False}]
save_tasks(tasks, "demo_tasks.json")
print(load_tasks("demo_tasks.json"))`,
      output: "[{'id': 1, 'title': '买菜', 'done': False}]",
    },
    {
      heading: "CLI：把函数接上命令",
      body: "命令行工具通常用 `argparse` 解析 `add/list/done` 子命令，再调用对应函数。\n\n本站不能交互式输入命令行，但你可以把核心函数拆出来测试；真实脚本在本地用 `python todo.py add \"写作业\"` 运行。",
      code: String.raw`# todo.py（本地运行）
import argparse, json

def add_task(tasks, title):
    task = {"id": max([t["id"] for t in tasks], default=0) + 1,
            "title": title, "done": False}
    tasks.append(task)
    return task

parser = argparse.ArgumentParser()
parser.add_argument("command")
parser.add_argument("value", nargs="?")
args = parser.parse_args()
print(args.command, args.value)`,
      output: "add 写作业",
      warn: "本站只跑上面的核心函数；CLI 部分请复制到本地 Python 运行。",
    },
    {
      heading: "本课小结",
      body: "- 任务 = id + 标题 + 完成状态 + 截止日期\n- id 用 max + 1，删除后不复用\n- JSON 持久化：dump / load，文件不存在返回空\n- CLI 用 argparse 接子命令\n- 核心逻辑与命令行分离，才方便测试",
    },
  ],
  exercises: [
    {
      id: "ex-31-1",
      title: "新增任务",
      prompt:
        "实现 `add_task(tasks, title)`：id 取当前最大 id + 1，新任务 `done` 为 `False`，追加到列表并返回。\n\n输出新任务的 id。",
      starter: String.raw`tasks = [
    {"id": 1, "title": "买菜", "done": False},
    {"id": 2, "title": "跑步", "done": True},
]

def add_task(tasks, title):
    # 自增 id，追加
    pass

print(add_task(tasks, "写作业")["id"])`,
      solution: String.raw`tasks = [
    {"id": 1, "title": "买菜", "done": False},
    {"id": 2, "title": "跑步", "done": True},
]

def add_task(tasks, title):
    new_id = max([t["id"] for t in tasks], default=0) + 1
    task = {"id": new_id, "title": title, "done": False}
    tasks.append(task)
    return task

print(add_task(tasks, "写作业")["id"])`,
      tests: [
        { name: "新 id 是 3", kind: "python", code: String.raw`assert tasks[-1]["id"] == 3` },
        { name: "done 为 False", kind: "python", code: String.raw`assert tasks[-1]["done"] is False` },
        { name: "输出 3", kind: "stdout", expect: "3" },
      ],
      hints: ["`max([...], default=0) + 1`。", "新任务要 append 进 tasks。"],
    },
    {
      id: "ex-31-2",
      title: "完成任务",
      prompt:
        "实现 `complete_task(tasks, task_id)`：找到对应 id 的任务，把 `done` 改成 `True` 并返回 `True`；找不到返回 `False`。\n\n输出两次调用结果。",
      starter: String.raw`tasks = [
    {"id": 1, "title": "买菜", "done": False},
    {"id": 2, "title": "跑步", "done": False},
]

def complete_task(tasks, task_id):
    # 找到并标记
    pass

print(complete_task(tasks, 2))
print(complete_task(tasks, 99))`,
      solution: String.raw`tasks = [
    {"id": 1, "title": "买菜", "done": False},
    {"id": 2, "title": "跑步", "done": False},
]

def complete_task(tasks, task_id):
    for t in tasks:
        if t["id"] == task_id:
            t["done"] = True
            return True
    return False

print(complete_task(tasks, 2))
print(complete_task(tasks, 99))`,
      tests: [
        { name: "完成 2 返回 True", kind: "python", code: String.raw`assert complete_task(tasks, 2) is True` },
        { name: "任务 2 已 done", kind: "python", code: String.raw`assert tasks[1]["done"] is True` },
        { name: "输出 True/False", kind: "stdout", expect: "True\nFalse" },
      ],
      hints: ["遍历 tasks，比较 `t[\"id\"]`。", "找到后改 `done` 并 `return True`。", "循环结束还没找到就 `return False`。"],
    },
    {
      id: "ex-31-3",
      title: "JSON 存盘再读回",
      prompt:
        "实现 `save_tasks(tasks, path)` 和 `load_tasks(path)`，把任务写成 JSON 再读回。\n\n保存两条任务到 `tasks_demo.json`，输出读回后的条数。",
      starter: String.raw`import json

tasks = [
    {"id": 1, "title": "买菜", "done": False},
    {"id": 2, "title": "跑步", "done": True},
]

def save_tasks(tasks, path="tasks_demo.json"):
    # json.dump
    pass

def load_tasks(path="tasks_demo.json"):
    # 文件不存在返回 []
    pass

save_tasks(tasks)
print(len(load_tasks()))`,
      solution: String.raw`import json

tasks = [
    {"id": 1, "title": "买菜", "done": False},
    {"id": 2, "title": "跑步", "done": True},
]

def save_tasks(tasks, path="tasks_demo.json"):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(tasks, f, ensure_ascii=False, indent=2)

def load_tasks(path="tasks_demo.json"):
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

save_tasks(tasks)
print(len(load_tasks()))`,
      tests: [
        { name: "读回 2 条", kind: "python", code: String.raw`assert len(load_tasks()) == 2` },
        { name: "标题保留", kind: "python", code: String.raw`assert load_tasks()[1]["title"] == "跑步"` },
        { name: "输出 2", kind: "stdout", expect: "2" },
      ],
      hints: ["`with open(path, \"w\", encoding=\"utf-8\")`。", "`json.dump(tasks, f, ensure_ascii=False)`。", "读文件用 try/except FileNotFoundError。"],
    },
  ],
};

const lesson32: Lesson = {
  id: "lesson-32",
  slug: "project-text-adventure",
  order: 32,
  title: "项目四：文字冒险小游戏",
  subtitle: "用类、字典和状态，做一个能玩的小世界。",
  emoji: "🗺️",
  level: "项目",
  minutes: 65,
  objectives: [
    "用字典描述房间与出口",
    "用类管理玩家状态",
    "实现移动、拾取、使用物品",
    "设计胜利条件与扩展方向",
  ],
  sections: [
    {
      heading: "世界：房间就是字典",
      body: "每个房间有名字、出口、物品。房间之间用方向字符串连接；玩家位置只存一个房间 id。\n\n这种「数据驱动」写法让你加房间时不用改逻辑。",
      code: String.raw`ROOMS = {
    "hall": {"name": "大厅", "north": "library", "items": []},
    "library": {"name": "书房", "south": "hall", "items": ["key"]},
}

print(ROOMS["hall"]["north"])
print(ROOMS["library"]["items"])`,
      output: "library\n['key']",
    },
    {
      heading: "玩家与游戏：把动作封装成方法",
      body: "`Game` 保存当前位置和背包；`go` 检查出口，`take` 检查房间物品，`use` 判断胜利条件。\n\n每个方法只做一件事，失败时返回 `False` 或提示，不直接崩。",
      code: String.raw`import copy

ROOMS = {
    "hall": {"name": "大厅", "north": "library", "items": []},
    "library": {"name": "书房", "south": "hall", "items": ["key"]},
}

class Game:
    def __init__(self):
        self.rooms = copy.deepcopy(ROOMS)
        self.pos = "hall"
        self.inventory = []

    def go(self, direction):
        target = self.rooms[self.pos].get(direction)
        if not target:
            return False
        self.pos = target
        return True

    def take(self, item):
        room = self.rooms[self.pos]
        if item not in room["items"]:
            return False
        room["items"].remove(item)
        self.inventory.append(item)
        return True

    def use(self, item):
        if item == "key" and self.pos == "library":
            return "你打开了门，通关！"
        return "这里用不了"

g = Game()
g.go("north")
g.take("key")
print(g.use("key"))`,
      output: "你打开了门，通关！",
      tip: "`copy.deepcopy` 让每局游戏有独立房间，避免上一局拿走的物品影响下一局。",
    },
    {
      heading: "扩展：让世界更耐玩",
      body: "可以加：随机事件、NPC 对话、战斗、存档、多结局。先把「移动—拾取—使用—胜利」闭环跑通，再逐层加。\n\n真实游戏开发也是先做最小可玩版本（MVP），再迭代。",
      code: String.raw`import random

events = ["你捡到一枚硬币", "一阵风吹过", "远处传来脚步声"]
print(random.choice(events))`,
      output: "你捡到一枚硬币",
      warn: "随机输出每次不同，示例只演示写法；测试时不要断言具体随机结果。",
    },
    {
      heading: "本课小结",
      body: "- 房间用字典，出口用方向键\n- 玩家/游戏状态用类封装\n- 动作方法失败要可预期\n- deepcopy 隔离每局数据\n- 先做 MVP，再加随机与剧情",
    },
  ],
  exercises: [
    {
      id: "ex-32-1",
      title: "向北走",
      prompt:
        "用给定的 `Game` 类，创建游戏并执行 `go(\"north\")`。\n\n输出移动后的位置。",
      starter: String.raw`class Game:
    def __init__(self):
        self.pos = "hall"

    def go(self, direction):
        if direction == "north":
            self.pos = "library"
            return True
        return False

g = Game()
g.go("north")
print(g.pos)`,
      solution: String.raw`class Game:
    def __init__(self):
        self.pos = "hall"

    def go(self, direction):
        if direction == "north":
            self.pos = "library"
            return True
        return False

g = Game()
g.go("north")
print(g.pos)`,
      tests: [
        { name: "位置变成 library", kind: "python", code: String.raw`assert g.pos == "library"` },
        { name: "输出 library", kind: "stdout", expect: "library" },
      ],
      hints: ["`go` 已经写好了。", "移动后打印 `g.pos`。"],
    },
    {
      id: "ex-32-2",
      title: "拾取钥匙",
      prompt:
        "在 `Game` 中实现 `take(item)`：如果当前房间有该物品，就从房间移除、加入背包并返回 `True`，否则返回 `False`。\n\n先 `go(\"north\")`，再 `take(\"key\")`，输出背包。",
      starter: String.raw`class Game:
    def __init__(self):
        self.pos = "hall"
        self.rooms = {
            "hall": {"items": []},
            "library": {"items": ["key"]},
        }
        self.inventory = []

    def go(self, direction):
        if direction == "north":
            self.pos = "library"
            return True
        return False

    def take(self, item):
        # 从当前房间拿走
        pass

g = Game()
g.go("north")
g.take("key")
print(g.inventory)`,
      solution: String.raw`class Game:
    def __init__(self):
        self.pos = "hall"
        self.rooms = {
            "hall": {"items": []},
            "library": {"items": ["key"]},
        }
        self.inventory = []

    def go(self, direction):
        if direction == "north":
            self.pos = "library"
            return True
        return False

    def take(self, item):
        room = self.rooms[self.pos]
        if item not in room["items"]:
            return False
        room["items"].remove(item)
        self.inventory.append(item)
        return True

g = Game()
g.go("north")
g.take("key")
print(g.inventory)`,
      tests: [
        { name: "背包里有 key", kind: "python", code: String.raw`assert "key" in g.inventory` },
        { name: "房间里的 key 被移除", kind: "python", code: String.raw`assert "key" not in g.rooms["library"]["items"]` },
        { name: "输出 ['key']", kind: "stdout", expect: "['key']" },
      ],
      hints: ["当前房间是 `self.rooms[self.pos]`。", "先检查 `item in room[\"items\"]`。", "移除后 append 到 `self.inventory`。"],
    },
    {
      id: "ex-32-3",
      title: "使用钥匙通关",
      prompt:
        "实现 `use(item)`：在书房使用 `key` 返回 `\"你打开了门，通关！\"`，否则返回 `\"这里用不了\"`。\n\n先走到书房、拿钥匙，再使用，输出结果。",
      starter: String.raw`class Game:
    def __init__(self):
        self.pos = "hall"
        self.rooms = {
            "hall": {"items": []},
            "library": {"items": ["key"]},
        }
        self.inventory = []

    def go(self, direction):
        if direction == "north":
            self.pos = "library"
            return True
        return False

    def take(self, item):
        room = self.rooms[self.pos]
        if item in room["items"]:
            room["items"].remove(item)
            self.inventory.append(item)
            return True
        return False

    def use(self, item):
        # 判断位置与物品
        pass

g = Game()
g.go("north")
g.take("key")
print(g.use("key"))`,
      solution: String.raw`class Game:
    def __init__(self):
        self.pos = "hall"
        self.rooms = {
            "hall": {"items": []},
            "library": {"items": ["key"]},
        }
        self.inventory = []

    def go(self, direction):
        if direction == "north":
            self.pos = "library"
            return True
        return False

    def take(self, item):
        room = self.rooms[self.pos]
        if item in room["items"]:
            room["items"].remove(item)
            self.inventory.append(item)
            return True
        return False

    def use(self, item):
        if item == "key" and self.pos == "library":
            return "你打开了门，通关！"
        return "这里用不了"

g = Game()
g.go("north")
g.take("key")
print(g.use("key"))`,
      tests: [
        { name: "书房用钥匙通关", kind: "python", code: String.raw`assert g.use("key") == "你打开了门，通关！"` },
        { name: "错误物品提示", kind: "python", code: String.raw`assert g.use("apple") == "这里用不了"` },
        { name: "输出通关文案", kind: "stdout", expect: "你打开了门，通关！" },
      ],
      hints: ["同时判断 `item == \"key\"` 和 `self.pos == \"library\"`。", "其他情况返回固定提示。"],
    },
  ],
};

const lesson33: Lesson = {
  id: "lesson-33",
  slug: "project-web-api",
  order: 33,
  title: "项目五：Web API 设计",
  subtitle: "把函数变成接口：请求进来，JSON 出去。",
  emoji: "🌐",
  level: "项目",
  minutes: 60,
  objectives: [
    "理解方法、路径、状态码",
    "用纯函数处理请求",
    "校验请求体并返回错误",
    "知道 FastAPI 本地怎么接",
  ],
  sections: [
    {
      heading: "API 的四个基本问题",
      body: "一个接口要回答：用什么方法（GET/POST）、访问什么路径、请求体是什么、返回什么状态码。\n\n`200` 成功，`201` 创建成功，`400` 请求不合法，`404` 资源不存在。",
      code: String.raw`store = {"books": [{"id": 1, "title": "Python 入门"}]}

def list_books(store):
    return 200, store["books"]

print(list_books(store))`,
      output: "(200, [{'id': 1, 'title': 'Python 入门'}])",
    },
    {
      heading: "纯函数 handler：请求进，响应出",
      body: "把 HTTP 细节隔离在外，核心逻辑写成 `handle_request(method, path, body, store)`。\n\n这样不用启动服务器也能测试；FastAPI/Flask 只是外面的一层壳。",
      code: String.raw`def handle_request(method, path, body, store):
    if method == "GET" and path == "/books":
        return 200, store["books"]
    if method == "POST" and path == "/books":
        title = (body or {}).get("title", "").strip()
        if not title:
            return 400, {"error": "title 不能为空"}
        new_id = max([b["id"] for b in store["books"]], default=0) + 1
        book = {"id": new_id, "title": title}
        store["books"].append(book)
        return 201, book
    return 404, {"error": "not found"}

store = {"books": [{"id": 1, "title": "Python 入门"}]}
print(handle_request("GET", "/books", None, store)[0])
print(handle_request("POST", "/books", {"title": "算法"}, store)[0])`,
      output: "200\n201",
      tip: "状态码是契约的一部分；不要所有情况都返回 200。",
    },
    {
      heading: "接上 FastAPI：本地跑真服务",
      body: "真实服务可以用 FastAPI：定义 Pydantic 模型、路由函数，`uvicorn main:app --reload` 启动。\n\n本站不能开端口，所以练习只测纯函数；下面代码请复制到本地运行。",
      code: String.raw`# main.py（本地运行）
from fastapi import FastAPI

app = FastAPI()
books = [{"id": 1, "title": "Python 入门"}]

@app.get("/books")
def list_books():
    return books

@app.post("/books", status_code=201)
def create_book(book: dict):
    new_id = max([b["id"] for b in books], default=0) + 1
    item = {"id": new_id, "title": book["title"]}
    books.append(item)
    return item`,
      output: "GET /books -> 200\nPOST /books -> 201",
      warn: "本站只跑纯函数核心逻辑；FastAPI 服务需要本地 Python 环境。",
    },
    {
      heading: "本课小结",
      body: "- 接口 = 方法 + 路径 + 请求体 + 状态码\n- 200/201/400/404 各有语义\n- 核心逻辑写成纯函数，方便测试\n- 校验失败要返回明确错误\n- FastAPI 是壳，业务逻辑才是核心",
    },
  ],
  exercises: [
    {
      id: "ex-33-1",
      title: "GET /books",
      prompt:
        "实现 `handle_request` 的 GET 分支：`GET /books` 返回 `(200, store[\"books\"])`。\n\n输出状态码和书籍数量。",
      starter: String.raw`store = {"books": [{"id": 1, "title": "Python 入门"}]}

def handle_request(method, path, body, store):
    # 只处理 GET /books
    pass

status, data = handle_request("GET", "/books", None, store)
print(status, len(data))`,
      solution: String.raw`store = {"books": [{"id": 1, "title": "Python 入门"}]}

def handle_request(method, path, body, store):
    if method == "GET" and path == "/books":
        return 200, store["books"]
    return 404, {"error": "not found"}

status, data = handle_request("GET", "/books", None, store)
print(status, len(data))`,
      tests: [
        { name: "状态码 200", kind: "python", code: String.raw`assert handle_request("GET", "/books", None, store)[0] == 200` },
        { name: "返回 1 本书", kind: "python", code: String.raw`assert len(handle_request("GET", "/books", None, store)[1]) == 1` },
        { name: "输出 200 1", kind: "stdout", expect: "200 1" },
      ],
      hints: ["判断 `method == \"GET\" and path == \"/books\"`。", "返回 `(200, store[\"books\"])`。"],
    },
    {
      id: "ex-33-2",
      title: "POST 校验与创建",
      prompt:
        "实现 POST `/books`：`title` 为空返回 `(400, {\"error\": ...})`；合法则自增 id、追加、返回 `(201, book)`。\n\n输出合法与非法两次调用的状态码。",
      starter: String.raw`store = {"books": [{"id": 1, "title": "Python 入门"}]}

def handle_request(method, path, body, store):
    if method == "GET" and path == "/books":
        return 200, store["books"]
    if method == "POST" and path == "/books":
        # 校验 title，创建
        pass
    return 404, {"error": "not found"}

print(handle_request("POST", "/books", {"title": "算法"}, store)[0])
print(handle_request("POST", "/books", {"title": ""}, store)[0])`,
      solution: String.raw`store = {"books": [{"id": 1, "title": "Python 入门"}]}

def handle_request(method, path, body, store):
    if method == "GET" and path == "/books":
        return 200, store["books"]
    if method == "POST" and path == "/books":
        title = (body or {}).get("title", "").strip()
        if not title:
            return 400, {"error": "title 不能为空"}
        new_id = max([b["id"] for b in store["books"]], default=0) + 1
        book = {"id": new_id, "title": title}
        store["books"].append(book)
        return 201, book
    return 404, {"error": "not found"}

print(handle_request("POST", "/books", {"title": "算法"}, store)[0])
print(handle_request("POST", "/books", {"title": ""}, store)[0])`,
      tests: [
        { name: "合法返回 201", kind: "python", code: String.raw`assert handle_request("POST", "/books", {"title": "算法"}, store)[0] == 201` },
        { name: "空标题返回 400", kind: "python", code: String.raw`assert handle_request("POST", "/books", {"title": ""}, store)[0] == 400` },
        { name: "输出 201/400", kind: "stdout", expect: "201\n400" },
      ],
      hints: ["`(body or {}).get(\"title\", \"\").strip()`。", "空字符串返回 `(400, {...})`。", "新 id 用 `max(..., default=0) + 1`。"],
    },
    {
      id: "ex-33-3",
      title: "GET /books/{id}",
      prompt:
        "实现 `GET /books/<id>`：找到返回 `(200, book)`，找不到返回 `(404, {\"error\": ...})`。\n\n输出 `/books/1` 和 `/books/99` 的状态码。",
      starter: String.raw`store = {"books": [{"id": 1, "title": "Python 入门"}]}

def handle_request(method, path, body, store):
    if method == "GET" and path == "/books":
        return 200, store["books"]
    if method == "GET" and path.startswith("/books/"):
        # 取 id，查找
        pass
    return 404, {"error": "not found"}

print(handle_request("GET", "/books/1", None, store)[0])
print(handle_request("GET", "/books/99", None, store)[0])`,
      solution: String.raw`store = {"books": [{"id": 1, "title": "Python 入门"}]}

def handle_request(method, path, body, store):
    if method == "GET" and path == "/books":
        return 200, store["books"]
    if method == "GET" and path.startswith("/books/"):
        try:
            book_id = int(path.split("/")[-1])
        except ValueError:
            return 400, {"error": "id 必须是整数"}
        for book in store["books"]:
            if book["id"] == book_id:
                return 200, book
        return 404, {"error": "book not found"}
    return 404, {"error": "not found"}

print(handle_request("GET", "/books/1", None, store)[0])
print(handle_request("GET", "/books/99", None, store)[0])`,
      tests: [
        { name: "存在的书返回 200", kind: "python", code: String.raw`assert handle_request("GET", "/books/1", None, store)[0] == 200` },
        { name: "不存在返回 404", kind: "python", code: String.raw`assert handle_request("GET", "/books/99", None, store)[0] == 404` },
        { name: "输出 200/404", kind: "stdout", expect: "200\n404" },
      ],
      hints: ["`path.split(\"/\")[-1]` 取 id，再 `int()`。", "遍历 `store[\"books\"]` 比较 id。", "找不到返回 404。"],
    },
  ],
};

export const lessonsProjects = [lesson29, lesson30, lesson31, lesson32, lesson33];
