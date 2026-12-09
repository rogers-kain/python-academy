import type { Lesson } from "../types";

const lesson10: Lesson = {
  id: "lesson-10",
  slug: "functions",
  order: 10,
  title: "函数：把代码装进机器",
  subtitle: "定义一次，反复使用；参数进，结果出。",
  emoji: "⚙️",
  level: "进阶",
  minutes: 45,
  objectives: [
    "用 def 定义函数并调用",
    "理解参数、返回值和作用域",
    "把重复代码重构成函数",
  ],
  sections: [
    {
      heading: "函数：给一段代码起名字",
      body: "当一段逻辑要反复使用时，把它装进函数里。函数让你**只写一次，到处调用**，代码更短、更好改。\n\n定义函数用 def，函数名后面跟括号和冒号，函数体要缩进。调用时写函数名加括号。",
      code: String.raw`def say_hello():
    print("你好！")
    print("欢迎学习 Python")

say_hello()
say_hello()`,
      output: "你好！\n欢迎学习 Python\n你好！\n欢迎学习 Python",
    },
    {
      heading: "参数：把数据送进函数",
      body: "括号里的变量叫参数。调用时传入的值叫实参。函数内部可以用这些参数，就像普通变量一样。\n\n多个参数用逗号分隔，调用时按顺序对应。",
      code: String.raw`def greet(name, age):
    print(f"{name} 今年 {age} 岁")

greet("小明", 18)
greet("小红", 20)`,
      output: "小明 今年 18 岁\n小红 今年 20 岁",
    },
    {
      heading: "return：把结果带出来",
      body: "print 只是把内容显示出来，return 才是把结果**交还给调用者**。有返回值的函数，可以参与运算、赋给变量。\n\n函数遇到 return 会立刻结束，后面的代码不再执行。",
      code: String.raw`def add(a, b):
    return a + b

result = add(3, 5)
print(result)
print(add(10, 20) * 2)`,
      output: "8\n60",
      warn: "只 print 不 return 的函数，返回值是 None。别把「显示」当成「返回」。",
    },
    {
      heading: "默认参数",
      body: "定义函数时可以给参数一个默认值。调用时不传这个参数，就用默认值；传了就用传入的值。\n\n注意：有默认值的参数要放在没有默认值的参数后面。",
      code: String.raw`def greet(name, greeting="你好"):
    return f"{greeting}，{name}！"

print(greet("小明"))
print(greet("小明", "早上好"))`,
      output: "你好，小明！\n早上好，小明！",
    },
    {
      heading: "作用域：函数里的变量是私有的",
      body: "在函数内部创建的变量，函数外面访问不到。这叫局部变量。\n\n函数可以读取外面的变量，但修改它需要格外小心。初学阶段，尽量让函数只依赖参数、只通过 return 输出结果。",
      code: String.raw`def calculate():
    secret = 42
    return secret

print(calculate())
print(secret)`,
      output: "42\nNameError: name 'secret' is not defined",
      warn: "最后一行会报错，这是故意的演示：函数里的 secret 在外面不存在。",
    },
    {
      heading: "本课小结",
      body: "- def 定义，函数名() 调用\n- 参数负责输入，return 负责输出\n- 没有 return 的函数返回 None\n- 默认参数让调用更灵活\n- 函数内部变量外部访问不到",
    },
  ],
  exercises: [
    {
      id: "ex-10-1",
      title: "写一个打招呼函数",
      prompt: "定义函数 `greet(name)`，返回字符串 `你好，{name}！`。\n\n然后调用 `greet(\"小明\")` 并输出结果。",
      starter: String.raw`def greet(name):
    # 返回问候语
    

print(greet("小明"))`,
      solution: String.raw`def greet(name):
    return f"你好，{name}！"

print(greet("小明"))`,
      tests: [
        { name: "greet 返回正确", kind: "python", code: String.raw`assert greet("小明") == "你好，小明！"` },
        { name: "输出正确", kind: "stdout", expect: "你好，小明！" },
      ],
      hints: ["用 f-string 拼接名字。", "记得用 return，不要只 print。"],
    },
    {
      id: "ex-10-2",
      title: "写一个加法函数",
      prompt: "定义函数 `add(a, b)`，返回两个数的和。\n\n调用 `add(3, 5)` 并输出结果。",
      starter: String.raw`def add(a, b):
    # 返回和
    

print(add(3, 5))`,
      solution: String.raw`def add(a, b):
    return a + b

print(add(3, 5))`,
      tests: [
        { name: "add(3,5) 等于 8", kind: "python", code: String.raw`assert add(3, 5) == 8` },
        { name: "add(10,20) 等于 30", kind: "python", code: String.raw`assert add(10, 20) == 30` },
        { name: "输出 8", kind: "stdout", expect: "8" },
      ],
      hints: ["函数体只有一行 return a + b。", "参数名要和定义一致。"],
    },
    {
      id: "ex-10-3",
      title: "判断偶数函数",
      prompt: "定义函数 `is_even(n)`，如果 n 是偶数返回 True，否则返回 False。\n\n输出 `is_even(7)` 的结果。",
      starter: String.raw`def is_even(n):
    # 返回 True 或 False
    

print(is_even(7))`,
      solution: String.raw`def is_even(n):
    return n % 2 == 0

print(is_even(7))`,
      tests: [
        { name: "is_even(7) 是 False", kind: "python", code: String.raw`assert is_even(7) is False` },
        { name: "is_even(10) 是 True", kind: "python", code: String.raw`assert is_even(10) is True` },
        { name: "输出 False", kind: "stdout", expect: "False" },
      ],
      hints: ["n % 2 == 0 本身就是一个布尔值。", "直接 return 这个比较结果即可。"],
    },
    {
      id: "ex-10-4",
      title: "平均分函数",
      prompt: "定义函数 `average(scores)`，接收一个成绩列表，返回平均分。\n\n调用 `average([88, 92, 75, 60])` 并输出结果。",
      starter: String.raw`def average(scores):
    # 返回平均分
    

print(average([88, 92, 75, 60]))`,
      solution: String.raw`def average(scores):
    return sum(scores) / len(scores)

print(average([88, 92, 75, 60]))`,
      tests: [
        {
          name: "平均分正确",
          kind: "python",
          code: String.raw`assert abs(average([88, 92, 75, 60]) - 78.75) < 1e-9`,
        },
        { name: "输出 78.75", kind: "stdout", expect: "78.75" },
      ],
      hints: ["sum(scores) 求和，len(scores) 求个数。", "两者相除就是平均分。"],
    },
  ],
};

const lesson11: Lesson = {
  id: "lesson-11",
  slug: "mini-projects",
  order: 11,
  title: "小项目：把知识拼起来",
  subtitle: "猜数字、成绩报告、词频冠军——综合实战。",
  emoji: "🧩",
  level: "进阶",
  minutes: 50,
  objectives: [
    "把变量、循环、条件、列表、字典组合起来",
    "用「先跑通、再重构」的方式做小项目",
    "学会拆解一个稍大的问题",
  ],
  sections: [
    {
      heading: "项目思维：先让一小步跑起来",
      body: "看到「做一个猜数字游戏」时，不要一口气写完。先问自己：\n\n1. 程序要记住什么？（答案、猜测记录）\n2. 要重复做什么？（读入猜测、比较、提示）\n3. 什么时候停？（猜对或次数用完）\n\n把这三件事写出来，代码骨架就有了。",
    },
    {
      heading: "项目一：猜数字",
      body: "用 random.randint(1, 100) 生成答案。循环读入猜测（本站在练习里用列表模拟），比较大小，猜对就 break。\n\n真实运行时用 input() 读入，再用 int() 转换。",
      code: String.raw`import random

secret = random.randint(1, 100)
guesses = [50, 75, 62, 68]
for g in guesses:
    if g < secret:
        print(g, "小了")
    elif g > secret:
        print(g, "大了")
    else:
        print(g, "猜对了！")
        break`,
      output: "（答案随机，输出取决于 secret）",
    },
    {
      heading: "项目二：成绩报告",
      body: "把「求平均、找最高、判等级」拆成小函数，再组合成报告。函数让每个小问题都能单独测试。",
      code: String.raw`def average(scores):
    return sum(scores) / len(scores)

def level(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 60:
        return "C"
    return "D"

scores = [88, 92, 75, 60]
print("平均分：", round(average(scores), 2))
print("最高分：", max(scores))
print("等级：", level(average(scores)))`,
      output: "平均分： 78.75\n最高分： 92\n等级： C",
    },
    {
      heading: "项目三：词频冠军",
      body: "统计一句话里出现最多的单词。步骤：切分 → 计数 → 找最大值。\n\n找最大值可以用一个循环，也可以用 max(counts, key=counts.get)。后者是进阶写法，先看懂思路即可。",
      code: String.raw`sentence = "the cat and the dog and the bird"
words = sentence.split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1

best = max(counts, key=counts.get)
print(best, counts[best])`,
      output: "the 3",
    },
    {
      heading: "本课小结",
      body: "- 先拆问题，再写代码\n- 用函数把大问题切成小问题\n- 每写完一小步就运行一次\n- 变量命名清楚，比写注释还重要",
    },
  ],
  exercises: [
    {
      id: "ex-11-1",
      title: "模拟猜数字",
      prompt: "答案 `secret = 7`，猜测列表 `guesses = [3, 9, 7]`。\n\n请依次比较每个猜测：小于答案输出「小了」，大于答案输出「大了」，等于答案输出「猜对了」并结束循环。",
      starter: String.raw`secret = 7
guesses = [3, 9, 7]

# 遍历 guesses，输出提示
`,
      solution: String.raw`secret = 7
guesses = [3, 9, 7]
for g in guesses:
    if g < secret:
        print("小了")
    elif g > secret:
        print("大了")
    else:
        print("猜对了")
        break`,
      tests: [
        { name: "提示输出正确", kind: "stdout", expect: "小了\n大了\n猜对了" },
      ],
      hints: ["用 for 遍历 guesses。", "三种情况分别用 if / elif / else。", "猜对后要 break。"],
    },
    {
      id: "ex-11-2",
      title: "生成成绩报告",
      prompt: "成绩列表 `scores = [88, 92, 75, 60]`。\n\n请计算平均分（存进 `avg`）和最高分（存进 `top`），并输出两行：\n\n平均分：78.75\n最高分：92",
      starter: String.raw`scores = [88, 92, 75, 60]

avg = 
top = 

print(f"平均分：{avg}")
print(f"最高分：{top}")`,
      solution: String.raw`scores = [88, 92, 75, 60]
avg = sum(scores) / len(scores)
top = max(scores)
print(f"平均分：{avg}")
print(f"最高分：{top}")`,
      tests: [
        { name: "平均分正确", kind: "python", code: String.raw`assert abs(avg - 78.75) < 1e-9` },
        { name: "最高分正确", kind: "python", code: String.raw`assert top == 92` },
        { name: "输出两行报告", kind: "stdout", expect: "平均分：78.75\n最高分：92" },
      ],
      hints: ["平均分用 sum / len。", "最高分用 max。"],
    },
    {
      id: "ex-11-3",
      title: "找出词频冠军",
      prompt: "句子 `sentence = \"the cat and the dog and the bird\"`。\n\n请统计每个单词出现次数（存进 `counts`），找出出现最多的单词（存进 `best`）并输出它和次数。结果应为 `the 3`。",
      starter: String.raw`sentence = "the cat and the dog and the bird"
words = sentence.split()
counts = {}

# 统计并找冠军
best = 

print(best, counts[best])`,
      solution: String.raw`sentence = "the cat and the dog and the bird"
words = sentence.split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
best = max(counts, key=counts.get)
print(best, counts[best])`,
      tests: [
        { name: "the 出现 3 次", kind: "python", code: String.raw`assert counts["the"] == 3` },
        { name: "冠军是 the", kind: "python", code: String.raw`assert best == "the"` },
        { name: "输出 the 3", kind: "stdout", expect: "the 3" },
      ],
      hints: [
        "先用 split() 把句子切成单词列表。",
        "用 counts.get(w, 0) + 1 计数。",
        "max(counts, key=counts.get) 会返回计数最大的键。",
      ],
    },
  ],
};

const lesson12: Lesson = {
  id: "lesson-12",
  slug: "next-steps",
  order: 12,
  title: "进阶地图：从会写到会用",
  subtitle: "异常处理、文件、模块，以及结业挑战。",
  emoji: "🗺️",
  level: "进阶",
  minutes: 50,
  objectives: [
    "用 try / except 处理可预见的错误",
    "知道文件读写和模块的基本用法",
    "完成一个综合结业挑战",
  ],
  sections: [
    {
      heading: "异常处理：给程序留一条后路",
      body: "有些错误无法避免：用户输入了乱七八糟的内容、文件不存在、网络断了。与其让程序崩溃，不如提前接住错误。\n\ntry 里放可能出错的代码，except 里放出错后的处理。可以指定只捕获某一种异常。",
      code: String.raw`def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_divide(10, 2))
print(safe_divide(10, 0))`,
      output: "5.0\nNone",
      warn: "不要用 except: 把所有错误都吞掉，那样会把真正的 bug 藏起来。尽量写清楚异常类型。",
    },
    {
      heading: "文件读写：让数据活下来",
      body: "用 open(文件名, 模式, encoding) 打开文件。模式 \"r\" 读、\"w\" 覆盖写、\"a\" 追加。\n\n推荐用 with 语句，它会在代码块结束时自动关闭文件，即使中途出错也不会泄漏。",
      code: String.raw`with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("第一条笔记\n")

with open("notes.txt", "r", encoding="utf-8") as f:
    content = f.read()

print(content)`,
      output: "第一条笔记",
      tip: "在浏览器里运行的 Python 使用的是虚拟文件系统，刷新页面后文件不会保留。想持久保存，需要用浏览器存储或后端。",
    },
    {
      heading: "模块：站在别人的肩膀上",
      body: "Python 自带很多标准库。用 import 导入后就能使用，不用自己从头写。\n\n常用：math（数学）、random（随机）、datetime（日期时间）、json（数据交换）。",
      code: String.raw`import math
import random

print(math.sqrt(16))
print(math.pi)
print(random.randint(1, 6))`,
      output: "4.0\n3.141592653589793\n（1 到 6 的随机整数）",
    },
    {
      heading: "第三方库：pip 安装",
      body: "标准库之外，还有几十万个第三方库。在电脑上打开终端，运行：\n\npip install requests\n\n就能安装。安装后同样用 import 使用。\n\n本站为了安全和离线可用，只内置标准库；等你在自己电脑上学习时，再尝试 pip。",
    },
    {
      heading: "结业挑战：成绩分析器",
      body: "把学过的知识串起来：列表、字典、函数、循环、排序。\n\n给定一组学生成绩，输出每个人的等级、班级平均分、以及最高分同学的名字。先自己尝试，再看提示。",
      code: String.raw`students = [
    {"name": "小明", "score": 88},
    {"name": "小红", "score": 95},
    {"name": "小刚", "score": 72},
]

def level(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 60:
        return "C"
    return "D"

total = 0
best = students[0]
for s in students:
    total += s["score"]
    print(s["name"], level(s["score"]))
    if s["score"] > best["score"]:
        best = s

print("平均分", round(total / len(students), 2))
print("最高分", best["name"], best["score"])`,
      output: "小明 B\n小红 A\n小刚 C\n平均分 85.0\n最高分 小红 95",
    },
    {
      heading: "接下来去哪里",
      body: "你已经掌握了 Python 的核心语法。接下来可以选一个方向：\n\n- **数据分析**：pandas、matplotlib、真实数据集\n- **网页开发**：Flask / FastAPI，把程序变成网站\n- **自动化**：批量处理文件、爬虫、办公自动化\n- **AI**：NumPy、PyTorch，从线性回归开始\n\n最好的学习方式是**做一个自己真的想用的东西**。卡住时，回到本网站的练习，把大问题拆成小问题。",
    },
  ],
  exercises: [
    {
      id: "ex-12-1",
      title: "安全除法",
      prompt: "定义函数 `safe_divide(a, b)`：正常返回 a / b；如果 b 是 0，返回 None。\n\n输出 safe_divide(10, 2) 和 safe_divide(10, 0)。",
      starter: String.raw`def safe_divide(a, b):
    # 处理除零
    

print(safe_divide(10, 2))
print(safe_divide(10, 0))`,
      solution: String.raw`def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_divide(10, 2))
print(safe_divide(10, 0))`,
      tests: [
        { name: "正常除法", kind: "python", code: String.raw`assert safe_divide(10, 2) == 5` },
        { name: "除零返回 None", kind: "python", code: String.raw`assert safe_divide(10, 0) is None` },
        { name: "输出 5.0 和 None", kind: "stdout", expect: "5.0\nNone" },
      ],
      hints: ["把 a / b 放进 try。", "用 except ZeroDivisionError 捕获除零。", "返回 None，不要 print。"],
    },
    {
      id: "ex-12-2",
      title: "用 math 模块开平方",
      prompt: "导入 math 模块，计算 144 的平方根，存进 `root` 并输出。",
      starter: String.raw`# 导入 math

root = 

print(root)`,
      solution: String.raw`import math
root = math.sqrt(144)
print(root)`,
      tests: [
        { name: "root 是 12.0", kind: "python", code: String.raw`assert root == 12.0` },
        { name: "输出 12.0", kind: "stdout", expect: "12.0" },
      ],
      hints: ["import math 放在最上面。", "开平方用 math.sqrt()。"],
    },
    {
      id: "ex-12-3",
      title: "结业挑战：班级成绩报告",
      prompt: "给定学生列表：\n\nstudents = [\n  {\"name\": \"小明\", \"score\": 88},\n  {\"name\": \"小红\", \"score\": 95},\n  {\"name\": \"小刚\", \"score\": 72}\n]\n\n请计算：\n\n- 平均分存进 `avg`（保留两位小数）\n- 最高分学生的名字存进 `top_name`\n- 输出 `平均分：85.0` 和 `最高分：小红`",
      starter: String.raw`students = [
    {"name": "小明", "score": 88},
    {"name": "小红", "score": 95},
    {"name": "小刚", "score": 72},
]

total = 0
top_name = ""

# 遍历统计
print(f"平均分：{avg}")
print(f"最高分：{top_name}")`,
      solution: String.raw`students = [
    {"name": "小明", "score": 88},
    {"name": "小红", "score": 95},
    {"name": "小刚", "score": 72},
]

total = 0
top_name = students[0]["name"]
top_score = students[0]["score"]

for s in students:
    total += s["score"]
    if s["score"] > top_score:
        top_score = s["score"]
        top_name = s["name"]

avg = round(total / len(students), 2)
print(f"平均分：{avg}")
print(f"最高分：{top_name}")`,
      tests: [
        { name: "平均分 85.0", kind: "python", code: String.raw`assert avg == 85.0` },
        { name: "最高分同学是小红", kind: "python", code: String.raw`assert top_name == "小红"` },
        { name: "输出报告", kind: "stdout", expect: "平均分：85.0\n最高分：小红" },
      ],
      hints: [
        "遍历时累加 total。",
        "用 top_score 记录当前最高分，遇到更高就更新 top_score 和 top_name。",
        "平均分用 round(total / len(students), 2)。",
      ],
    },
  ],
};

export const lessonsAdvanced = [lesson10, lesson11, lesson12];
