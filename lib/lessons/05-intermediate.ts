import type { Lesson } from "../types";

const lesson13: Lesson = {
  id: "lesson-13",
  slug: "strings-advanced",
  order: 13,
  title: "字符串进阶：把文字处理漂亮",
  subtitle: "格式、拆分、清洗——让输出像一份认真做的作业。",
  emoji: "🧵",
  level: "进阶",
  minutes: 40,
  objectives: [
    "用 f-string 控制小数位、对齐和百分比",
    "用 split / join 拆分与重组文本",
    "用 strip / replace 清洗用户输入",
    "用 startswith / endswith 做简单判断",
  ],
  sections: [
    {
      heading: "f-string 不只是拼接",
      body: "f-string 的花括号里可以加**格式说明符**：`:.2f` 保留两位小数，`:.1%` 显示百分比，`>6` 右对齐、`<6` 左对齐。\n\n格式写在冒号后面，和变量名用冒号隔开。",
      code: String.raw`name = "小葵"
price = 19.9
ratio = 0.875

print(f"{name}的记账本")
print(f"价格：{price:.2f} 元")
print(f"完成度：{ratio:.1%}")
print(f"|{name:>6}|")
print(f"|{name:<6}|")`,
      output:
        "小葵的记账本\n价格：19.90 元\n完成度：87.5%\n|    小葵|\n|小葵    |",
      tip: "金额、平均分用 .2f；进度、正确率用 .1%；表格对齐用 > 或 <。",
    },
    {
      heading: "split：把一整行拆成列表",
      body: "`split(分隔符)` 按分隔符把字符串切成列表。不写分隔符时，会按空白字符切分。\n\n反过来，`\"分隔符\".join(列表)` 可以把列表重新拼成一个字符串。",
      code: String.raw`line = "Python,JavaScript,Go"
langs = line.split(",")

print(langs)
print(" / ".join(langs))
print("小 葵".split())`,
      output:
        "['Python', 'JavaScript', 'Go']\nPython / JavaScript / Go\n['小', '葵']",
    },
    {
      heading: "strip / replace：清洗输入",
      body: "用户输入经常带多余空格。`strip()` 去掉首尾空白，`replace(旧, 新)` 替换内容。\n\n注意：`strip()` 不会修改原字符串，而是返回一个新字符串。",
      code: String.raw`raw = "  小葵  "
name = raw.strip()

print(f"[{name}]")
print(name.replace("小", "大"))
print(raw)`,
      output: "[小葵]\n大葵\n  小葵  ",
      warn: "字符串是不可变的。`raw.strip()` 必须赋给变量，直接调用不会改变 raw。",
    },
    {
      heading: "startswith / endswith：看开头和结尾",
      body: "`startswith(前缀)` 和 `endswith(后缀)` 返回 True 或 False，常用来筛选文件名、网址、命令。\n\n它们区分大小写；不确定时先用 `lower()` 统一成小写。",
      code: String.raw`files = ["main.py", "notes.txt", "app.py", "README.md"]

py_files = []
for f in files:
    if f.endswith(".py"):
        py_files.append(f)

print(py_files)
print("main.py".startswith("main"))
print("Main.py".lower().endswith(".py"))`,
      output: "['main.py', 'app.py']\nTrue\nTrue",
    },
    {
      heading: "本课小结",
      body: "- `:.2f` 保留两位小数，`:.1%` 显示百分比\n- `split` 拆成列表，`join` 拼回字符串\n- `strip` 去首尾空白，`replace` 替换内容\n- `startswith` / `endswith` 做前后缀判断\n- 字符串方法都返回新字符串，不会改原值",
    },
  ],
  exercises: [
    {
      id: "ex-13-1",
      title: "价格标签",
      prompt:
        "已知 `price = 19.9`，用 f-string 输出：\n\n`价格：19.90 元`\n\n要求保留两位小数。",
      starter: String.raw`price = 19.9

# 用 f-string 输出价格`,
      solution: String.raw`price = 19.9
print(f"价格：{price:.2f} 元")`,
      tests: [
        { name: "输出价格标签", kind: "stdout", expect: "价格：19.90 元" },
        {
          name: "格式说明符正确",
          kind: "python",
          code: String.raw`assert f"{price:.2f}" == "19.90"`,
        },
      ],
      hints: ["在 f-string 的变量后面加 `:.2f`。", "冒号不能漏：`{price:.2f}`。"],
    },
    {
      id: "ex-13-2",
      title: "清洗名字",
      prompt:
        "给定 `raw = \"  小葵  \"`，去掉首尾空格后存进 `name`，再输出：\n\n`你好，小葵！`",
      starter: String.raw`raw = "  小葵  "

# 去掉首尾空格，存进 name
name = 

print(f"你好，{name}！")`,
      solution: String.raw`raw = "  小葵  "
name = raw.strip()
print(f"你好，{name}！")`,
      tests: [
        { name: "name 已去掉空格", kind: "python", code: String.raw`assert name == "小葵"` },
        { name: "输出问候", kind: "stdout", expect: "你好，小葵！" },
      ],
      hints: ["用 `raw.strip()`，别忘了赋值给 name。", "原字符串 raw 不会变。"],
    },
    {
      id: "ex-13-3",
      title: "拆分并重组",
      prompt:
        "给定 `line = \"Python,JavaScript,Go\"`，用 `split(\",\")` 拆成列表 `langs`，再用 `\" | \"` 拼起来输出：\n\n`Python | JavaScript | Go`",
      starter: String.raw`line = "Python,JavaScript,Go"

# 拆分
langs = 

# 用 " | " 拼起来
print()`,
      solution: String.raw`line = "Python,JavaScript,Go"
langs = line.split(",")
print(" | ".join(langs))`,
      tests: [
        {
          name: "langs 拆分正确",
          kind: "python",
          code: String.raw`assert langs == ["Python", "JavaScript", "Go"]`,
        },
        { name: "输出用竖线连接", kind: "stdout", expect: "Python | JavaScript | Go" },
      ],
      hints: ["split 的参数是逗号字符串 `\",\"`。", "join 的写法是 `\" | \".join(langs)`。"],
    },
    {
      id: "ex-13-4",
      title: "筛出 Python 文件",
      prompt:
        "给定文件列表：\n\n`files = [\"main.py\", \"notes.txt\", \"app.py\", \"README.md\"]`\n\n把所有以 `.py` 结尾的文件放进 `py_files`，并输出这个列表。",
      starter: String.raw`files = ["main.py", "notes.txt", "app.py", "README.md"]

py_files = []
# 遍历 files，把 .py 文件加进 py_files

print(py_files)`,
      solution: String.raw`files = ["main.py", "notes.txt", "app.py", "README.md"]

py_files = []
for f in files:
    if f.endswith(".py"):
        py_files.append(f)

print(py_files)`,
      tests: [
        {
          name: "py_files 只含 .py",
          kind: "python",
          code: String.raw`assert py_files == ["main.py", "app.py"]`,
        },
        { name: "输出文件列表", kind: "stdout", expect: "['main.py', 'app.py']" },
      ],
      hints: ["遍历用 `for f in files`。", "判断用 `f.endswith(\".py\")`。", "满足条件才 `append`。"],
    },
  ],
};

const lesson14: Lesson = {
  id: "lesson-14",
  slug: "tuples-sets-comprehensions",
  order: 14,
  title: "元组、集合与推导式",
  subtitle: "换几种容器，代码立刻短一截。",
  emoji: "🧩",
  level: "进阶",
  minutes: 45,
  objectives: [
    "用元组打包和解包，理解不可变",
    "用集合去重并做交、并、差",
    "用列表推导式一行生成列表",
    "用字典推导式和 zip 组合数据",
  ],
  sections: [
    {
      heading: "元组：打包一次，不再修改",
      body: "元组用圆括号写，和列表很像，但**创建后不能修改**。适合表示坐标、日期、固定的一组值。\n\n元组可以直接解包：把里面的值一次赋给多个变量。",
      code: String.raw`point = (3, 5)
x, y = point

print(x, y)
print(point[0])

# point[0] = 10  # 会报错：元组不可变`,
      output: "3 5\n3",
      warn: "只有一个元素的元组要写逗号：`(3,)`；`(3)` 只是数字 3。",
    },
    {
      heading: "集合：自动去重",
      body: "集合用花括号写，元素不重复、没有固定顺序。把列表传给 `set()` 就能去重。\n\n集合支持交集 `&`、并集 `|`、差集 `-`，适合做「共同好友」「已选标签」这类判断。",
      code: String.raw`nums = [3, 1, 3, 2, 2]
unique = set(nums)

print(sorted(unique))

a = {1, 2, 3}
b = {2, 3, 4}
print(a & b)
print(a | b)
print(a - b)`,
      output: "[1, 2, 3]\n{2, 3}\n{1, 2, 3, 4}\n{1}",
      tip: "集合不保证顺序；要稳定输出就先 `sorted()`。",
    },
    {
      heading: "列表推导式：一行生成列表",
      body: "列表推导式把「遍历 + 筛选 + 加工」压缩成一行。\n\n基本形状：`[表达式 for 变量 in 可迭代对象 if 条件]`。条件可以省略。",
      code: String.raw`squares = [n * n for n in range(1, 6)]
evens = [n for n in range(10) if n % 2 == 0]

print(squares)
print(evens)`,
      output: "[1, 4, 9, 16, 25]\n[0, 2, 4, 6, 8]",
      warn: "推导式适合简单逻辑。嵌套超过两层，就改回普通循环，别为了短而难读。",
    },
    {
      heading: "字典推导式与 zip",
      body: "`zip(列表1, 列表2)` 把两个列表按位置配对。配合字典推导式，可以快速造出「名字 → 分数」的映射。\n\n`.items()` 遍历字典的键值对。",
      code: String.raw`names = ["小葵", "小明", "小红"]
scores = [92, 78, 85]

score_map = {name: score for name, score in zip(names, scores)}
print(score_map)
print([name for name, score in score_map.items() if score >= 85])`,
      output:
        "{'小葵': 92, '小明': 78, '小红': 85}\n['小葵', '小红']",
    },
    {
      heading: "本课小结",
      body: "- 元组不可变，适合固定组合；解包很方便\n- 集合自动去重，`&` 交、`|` 并、`-` 差\n- 列表推导式：`[表达式 for 变量 in 序列 if 条件]`\n- `zip` 按位置配对，字典推导式快速建映射\n- 推导式要短而清楚，别为了炫技牺牲可读性",
    },
  ],
  exercises: [
    {
      id: "ex-14-1",
      title: "解包坐标",
      prompt:
        "给定 `point = (3, 5)`，用解包把值分别存进 `x` 和 `y`，输出：\n\n`x=3, y=5`",
      starter: String.raw`point = (3, 5)

# 解包
x, y = 

print(f"x={x}, y={y}")`,
      solution: String.raw`point = (3, 5)
x, y = point
print(f"x={x}, y={y}")`,
      tests: [
        { name: "x 是 3", kind: "python", code: String.raw`assert x == 3` },
        { name: "y 是 5", kind: "python", code: String.raw`assert y == 5` },
        { name: "输出坐标", kind: "stdout", expect: "x=3, y=5" },
      ],
      hints: ["等号右边直接写 `point`。", "变量顺序要和元组里的值对应。"],
    },
    {
      id: "ex-14-2",
      title: "去重并排序",
      prompt:
        "给定 `nums = [3, 1, 3, 2, 2]`，去重后按从小到大排序，存进 `unique` 并输出。\n\n期望输出：`[1, 2, 3]`",
      starter: String.raw`nums = [3, 1, 3, 2, 2]

# 去重 + 排序
unique = 

print(unique)`,
      solution: String.raw`nums = [3, 1, 3, 2, 2]
unique = sorted(set(nums))
print(unique)`,
      tests: [
        { name: "unique 是 [1,2,3]", kind: "python", code: String.raw`assert unique == [1, 2, 3]` },
        { name: "输出去重结果", kind: "stdout", expect: "[1, 2, 3]" },
      ],
      hints: ["先用 `set(nums)` 去重。", "再用 `sorted(...)` 得到有序列表。"],
    },
    {
      id: "ex-14-3",
      title: "一行生成平方表",
      prompt:
        "用列表推导式生成 1 到 5 的平方，存进 `squares` 并输出。\n\n期望输出：`[1, 4, 9, 16, 25]`",
      starter: String.raw`# 用列表推导式生成平方
squares = 

print(squares)`,
      solution: String.raw`squares = [n * n for n in range(1, 6)]
print(squares)`,
      tests: [
        {
          name: "squares 正确",
          kind: "python",
          code: String.raw`assert squares == [1, 4, 9, 16, 25]`,
        },
        { name: "输出平方表", kind: "stdout", expect: "[1, 4, 9, 16, 25]" },
      ],
      hints: ["范围是 `range(1, 6)`。", "表达式写 `n * n`。"],
    },
    {
      id: "ex-14-4",
      title: "共同好友",
      prompt:
        "两组成员：\n\n`a = {\"小明\", \"小红\", \"小刚\"}`\n`b = {\"小红\", \"小刚\", \"小美\"}`\n\n求共同好友，排序后存进 `common` 并输出。",
      starter: String.raw`a = {"小明", "小红", "小刚"}
b = {"小红", "小刚", "小美"}

# 交集 + 排序
common = 

print(common)`,
      solution: String.raw`a = {"小明", "小红", "小刚"}
b = {"小红", "小刚", "小美"}
common = sorted(a & b)
print(common)`,
      tests: [
        {
          name: "common 正确",
          kind: "python",
          code: String.raw`assert common == ["小刚", "小红"]`,
        },
        { name: "输出共同好友", kind: "stdout", expect: "['小刚', '小红']" },
      ],
      hints: ["交集用 `a & b`。", "排序用 `sorted(...)`，结果是列表。"],
    },
  ],
};

const lesson15: Lesson = {
  id: "lesson-15",
  slug: "functions-advanced",
  order: 15,
  title: "函数进阶：参数、lambda 与排序",
  subtitle: "让函数更灵活，让排序听你的话。",
  emoji: "🧰",
  level: "进阶",
  minutes: 45,
  objectives: [
    "用 *args 接收任意数量位置参数",
    "用 **kwargs 接收任意数量关键字参数",
    "用 lambda 写简短函数",
    "用 sorted(key=...) 按规则排序",
  ],
  sections: [
    {
      heading: "*args：想传几个就传几个",
      body: "参数名前面加一个 `*`，所有位置参数会被打包成**元组**。函数里可以像列表一样遍历它。\n\n`*args` 是约定俗成的名字，叫 `*nums` 也可以。",
      code: String.raw`def total(*nums):
    return sum(nums)

print(total(1, 2, 3))
print(total())
print(total(10, 20, 30, 40))`,
      output: "6\n0\n100",
    },
    {
      heading: "**kwargs：带名字的参数",
      body: "参数名前面加两个 `*`，所有关键字参数会被打包成**字典**。适合写配置、用户资料这类参数数量不固定的函数。\n\n`name` 是普通参数，`**info` 收剩下的。",
      code: String.raw`def profile(name, **info):
    return f"{name}: {info}"

print(profile("小葵", age=18, city="苏州"))
print(profile("小明", score=92))`,
      output:
        "小葵: {'age': 18, 'city': '苏州'}\n小明: {'score': 92}",
    },
    {
      heading: "lambda：一行的小函数",
      body: "`lambda 参数: 表达式` 用来写非常简单的函数，常作为 `sorted`、`max` 的 `key` 参数。\n\n能写成 `def` 的复杂逻辑，不要硬塞进 lambda。",
      code: String.raw`double = lambda x: x * 2
print(double(5))

students = [
    {"name": "小明", "score": 88},
    {"name": "小红", "score": 95},
    {"name": "小刚", "score": 72},
]

ranked = sorted(students, key=lambda s: s["score"], reverse=True)
for s in ranked:
    print(s["name"], s["score"])`,
      output: "10\n小红 95\n小明 88\n小刚 72",
    },
    {
      heading: "默认参数的坑：别用可变对象",
      body: "默认参数只在函数**定义时**求值一次。如果默认值是列表，所有调用会共用同一个列表。\n\n正确做法：默认值写 `None`，在函数体里再创建新列表。",
      code: String.raw`def add_item(item, box=[]):
    box.append(item)
    return box

print(add_item("a"))
print(add_item("b"))

def add_item_safe(item, box=None):
    if box is None:
        box = []
    box.append(item)
    return box

print(add_item_safe("a"))
print(add_item_safe("b"))`,
      output: "['a']\n['a', 'b']\n['a']\n['b']",
      warn: "看到默认值是 `[]`、`{}`、`set()` 时要警惕：它们会在多次调用之间共享。",
    },
    {
      heading: "本课小结",
      body: "- `*args` 收位置参数，得到元组\n- `**kwargs` 收关键字参数，得到字典\n- lambda 适合一行小函数，复杂逻辑用 def\n- `sorted(..., key=..., reverse=True)` 可以按任意规则排序\n- 默认参数不要用可变对象，改用 None",
    },
  ],
  exercises: [
    {
      id: "ex-15-1",
      title: "任意数量求和",
      prompt:
        "定义 `total(*nums)`，返回所有数字的和。\n\n调用 `total(1, 2, 3)` 并输出结果，要求输出 `6`。",
      starter: String.raw`def total(*nums):
    # 返回所有数的和
    

print(total(1, 2, 3))`,
      solution: String.raw`def total(*nums):
    return sum(nums)

print(total(1, 2, 3))`,
      tests: [
        { name: "total(1,2,3) 是 6", kind: "python", code: String.raw`assert total(1, 2, 3) == 6` },
        { name: "空参数是 0", kind: "python", code: String.raw`assert total() == 0` },
        { name: "输出 6", kind: "stdout", expect: "6" },
      ],
      hints: ["`nums` 在函数里是元组。", "可以直接 `return sum(nums)`。"],
    },
    {
      id: "ex-15-2",
      title: "按单词长度排序",
      prompt:
        "给定 `words = [\"apple\", \"fig\", \"banana\"]`，按长度从短到长排序，存进 `ordered` 并输出。\n\n期望输出：`['fig', 'apple', 'banana']`",
      starter: String.raw`words = ["apple", "fig", "banana"]

# 按长度排序
ordered = 

print(ordered)`,
      solution: String.raw`words = ["apple", "fig", "banana"]
ordered = sorted(words, key=lambda w: len(w))
print(ordered)`,
      tests: [
        {
          name: "ordered 正确",
          kind: "python",
          code: String.raw`assert ordered == ["fig", "apple", "banana"]`,
        },
        { name: "输出排序结果", kind: "stdout", expect: "['fig', 'apple', 'banana']" },
      ],
      hints: ["`sorted` 的 `key` 接收一个函数。", "`lambda w: len(w)` 表示按长度排序。"],
    },
    {
      id: "ex-15-3",
      title: "构造个人资料",
      prompt:
        "定义 `make_profile(name, **info)`，返回一个字典：包含 `name` 和所有 `info`。\n\n调用 `make_profile(\"小葵\", age=18, city=\"苏州\")`，存进 `profile`，输出 `profile[\"city\"]`。",
      starter: String.raw`def make_profile(name, **info):
    # 返回包含 name 和 info 的字典
    

profile = make_profile("小葵", age=18, city="苏州")
print(profile["city"])`,
      solution: String.raw`def make_profile(name, **info):
    return {"name": name, **info}

profile = make_profile("小葵", age=18, city="苏州")
print(profile["city"])`,
      tests: [
        { name: "name 正确", kind: "python", code: String.raw`assert profile["name"] == "小葵"` },
        { name: "age 正确", kind: "python", code: String.raw`assert profile["age"] == 18` },
        { name: "city 正确", kind: "python", code: String.raw`assert profile["city"] == "苏州"` },
        { name: "输出苏州", kind: "stdout", expect: "苏州" },
      ],
      hints: ["`**info` 是字典。", "用 `{\"name\": name, **info}` 合并。"],
    },
    {
      id: "ex-15-4",
      title: "找最高分",
      prompt:
        "给定学生列表，每个学生是 `{\"name\": ..., \"score\": ...}`。\n\n用 `max(..., key=...)` 找出最高分学生，把名字存进 `top_name` 并输出。",
      starter: String.raw`students = [
    {"name": "小明", "score": 88},
    {"name": "小红", "score": 95},
    {"name": "小刚", "score": 72},
]

# 找最高分学生
top_name = 

print(top_name)`,
      solution: String.raw`students = [
    {"name": "小明", "score": 88},
    {"name": "小红", "score": 95},
    {"name": "小刚", "score": 72},
]

top = max(students, key=lambda s: s["score"])
top_name = top["name"]
print(top_name)`,
      tests: [
        { name: "top_name 是小红", kind: "python", code: String.raw`assert top_name == "小红"` },
        { name: "输出小红", kind: "stdout", expect: "小红" },
      ],
      hints: ["`max(students, key=lambda s: s[\"score\"])`。", "取结果里的 `[\"name\"]`。"],
    },
  ],
};

const lesson16: Lesson = {
  id: "lesson-16",
  slug: "classes-objects",
  order: 16,
  title: "类与对象：自己造一个类型",
  subtitle: "把数据和操作包在一起，像搭积木一样造东西。",
  emoji: "🏗️",
  level: "进阶",
  minutes: 50,
  objectives: [
    "用 class 定义自己的类型",
    "用 __init__ 初始化属性",
    "用方法操作对象",
    "用 __str__ 控制打印效果",
  ],
  sections: [
    {
      heading: "class：先画一张图纸",
      body: "类（class）是对象的图纸。用 `class 名字:` 定义，`__init__` 在创建对象时自动执行，用来给属性赋值。\n\n`self` 代表当前对象，方法第一个参数必须是 self。",
      code: String.raw`class Cat:
    def __init__(self, name, age):
        self.name = name
        self.age = age

mimi = Cat("咪咪", 2)
print(mimi.name)
print(mimi.age)`,
      output: "咪咪\n2",
      tip: "类名习惯用大驼峰：`Cat`、`Book`、`Student`。",
    },
    {
      heading: "方法：对象会做的事",
      body: "定义在类里面的函数叫方法。方法可以读取和修改 `self` 上的属性。\n\n调用时用 `对象.方法()`，不用手动传 self。",
      code: String.raw`class Counter:
    def __init__(self):
        self.value = 0

    def add(self, n=1):
        self.value += n
        return self.value

c = Counter()
print(c.add())
print(c.add(5))
print(c.value)`,
      output: "1\n6\n6",
    },
    {
      heading: "__str__：决定 print 长什么样",
      body: "直接 `print(对象)` 默认会显示一串内存地址。定义 `__str__` 方法，可以决定对象被打印成什么样子。\n\n`__str__` 必须返回字符串。",
      code: String.raw`class Book:
    def __init__(self, title, price):
        self.title = title
        self.price = price

    def __str__(self):
        return f"《{self.title}》 ¥{self.price:.2f}"

b = Book("Python 入门", 39.9)
print(b)`,
      output: "《Python 入门》 ¥39.90",
      warn: "`__str__` 里不要 print，要 return 字符串，否则 print(b) 会得到 None。",
    },
    {
      heading: "对象列表：把东西装进列表",
      body: "对象可以像数字、字符串一样放进列表。配合 `max`、`sorted` 和 `key`，就能按属性排序、找最大值。",
      code: String.raw`class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

students = [
    Student("小明", 88),
    Student("小红", 95),
    Student("小刚", 72),
]

top = max(students, key=lambda s: s.score)
print(top.name, top.score)`,
      output: "小红 95",
    },
    {
      heading: "本课小结",
      body: "- class 是图纸，`__init__` 负责初始化\n- `self` 指向当前对象，方法第一个参数必须是 self\n- 属性用 `self.名字` 保存，方法用 `对象.方法()` 调用\n- `__str__` 控制 print 的显示\n- 对象可以放进列表，用 key 按属性排序",
    },
  ],
  exercises: [
    {
      id: "ex-16-1",
      title: "写一个 Book 类",
      prompt:
        "定义 `Book` 类：\n\n- `__init__(self, title, price)` 保存书名和价格\n- `__str__` 返回 `《书名》 ¥价格`，价格保留两位小数\n\n创建 `Book(\"Python 入门\", 39.9)` 并 print。",
      starter: String.raw`class Book:
    def __init__(self, title, price):
        # 保存属性
        pass

    def __str__(self):
        # 返回格式化字符串
        return ""

book = Book("Python 入门", 39.9)
print(book)`,
      solution: String.raw`class Book:
    def __init__(self, title, price):
        self.title = title
        self.price = price

    def __str__(self):
        return f"《{self.title}》 ¥{self.price:.2f}"

book = Book("Python 入门", 39.9)
print(book)`,
      tests: [
        {
          name: "str(book) 正确",
          kind: "python",
          code: String.raw`assert str(book) == "《Python 入门》 ¥39.90"`,
        },
        { name: "输出书籍信息", kind: "stdout", expect: "《Python 入门》 ¥39.90" },
      ],
      hints: ["`self.title = title`，`self.price = price`。", "`__str__` 用 f-string 返回，不要 print。"],
    },
    {
      id: "ex-16-2",
      title: "Student 的及格判断",
      prompt:
        "定义 `Student` 类：\n\n- `__init__(self, name, score)` 保存名字和分数\n- `passed(self)` 返回分数是否 >= 60\n\n创建 `Student(\"小明\", 72)`，输出 `s.passed()`。",
      starter: String.raw`class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def passed(self):
        # 返回是否及格
        pass

s = Student("小明", 72)
print(s.passed())`,
      solution: String.raw`class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def passed(self):
        return self.score >= 60

s = Student("小明", 72)
print(s.passed())`,
      tests: [
        { name: "72 分及格", kind: "python", code: String.raw`assert s.passed() is True` },
        {
          name: "59 分不及格",
          kind: "python",
          code: String.raw`assert Student("小刚", 59).passed() is False`,
        },
        { name: "输出 True", kind: "stdout", expect: "True" },
      ],
      hints: ["方法里用 `self.score`。", "直接 `return self.score >= 60` 就是布尔值。"],
    },
    {
      id: "ex-16-3",
      title: "账户存取",
      prompt:
        "定义 `Account` 类：\n\n- `__init__(self, owner, balance=0)` 保存户主和余额\n- `deposit(self, amount)` 增加余额，返回新余额\n\n创建 `Account(\"小葵\", 100)`，存入 50，输出余额。",
      starter: String.raw`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        # 增加余额并返回
        pass

acc = Account("小葵", 100)
acc.deposit(50)
print(acc.balance)`,
      solution: String.raw`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self.balance

acc = Account("小葵", 100)
acc.deposit(50)
print(acc.balance)`,
      tests: [
        { name: "余额变成 150", kind: "python", code: String.raw`assert acc.balance == 150` },
        { name: "户主正确", kind: "python", code: String.raw`assert acc.owner == "小葵"` },
        { name: "输出 150", kind: "stdout", expect: "150" },
      ],
      hints: ["`self.balance += amount`。", "return 新余额，方便链式使用。"],
    },
  ],
};

export const lessonsIntermediate = [lesson13, lesson14, lesson15, lesson16];
