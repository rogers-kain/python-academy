import type { Lesson } from "../types";

const lesson4: Lesson = {
  id: "lesson-04",
  slug: "strings",
  order: 4,
  title: "字符串的魔法",
  subtitle: "文字不只是文字：拼接、切片、查找、变形。",
  emoji: "✨",
  level: "入门",
  minutes: 35,
  objectives: [
    "理解字符串不可变，掌握拼接与重复",
    "用索引和切片取出想要的片段",
    "会用 strip / replace / split / join 等常用方法",
  ],
  sections: [
    {
      heading: "字符串：一串字符",
      body: "用引号包起来的内容就是字符串。单引号、双引号都可以，三引号可以写多行文字。\n\n字符串里可以放中文、英文、数字、符号。len() 可以数出它有多少个字符。",
      code: String.raw`text = "Python"
print(len(text))
print("你好" + "，" + "世界")
print("-" * 20)`,
      output: "6\n你好，世界\n--------------------",
    },
    {
      heading: "转义字符：在文字里放特殊内容",
      body: "反斜杠 \\ 是转义符：\\n 表示换行，\\t 表示制表符，\\\" 表示一个双引号。\n\n如果字符串里有很多反斜杠，可以在引号前加 r，变成原始字符串。",
      code: String.raw`print("第一行\n第二行")
print("她说：\"你好\"")
print(r"C:\Users\name")`,
      output: '第一行\n第二行\n她说："你好"\nC:\\Users\\name',
    },
    {
      heading: "索引与切片：像切蛋糕一样取字符",
      body: "字符串里每个字符都有编号，从 0 开始。负数表示从右往左数：-1 是最后一个字符。\n\n切片写法是 字符串[开始:结束:步长]，**包含开始，不包含结束**。省略开始表示从头，省略结束表示到尾。",
      code: String.raw`s = "PYTHON"
print(s[0])
print(s[-1])
print(s[0:3])
print(s[::2])
print(s[::-1])`,
      output: "P\nN\nPYT\nPTO\nNOHTYP",
      tip: "s[::-1] 是 Python 里反转字符串的经典写法！",
    },
    {
      heading: "常用方法：字符串自带的工具箱",
      body: "- upper() / lower()：变大写 / 小写\n- strip()：去掉首尾空白\n- replace(旧, 新)：替换\n- split(分隔符)：切成列表\n- join(列表)：把列表粘成字符串\n- count(子串)：数出现次数\n- in：判断包不包含\n\n注意：这些方法**返回新字符串**，不会改变原来的字符串。",
      code: String.raw`name = "  Ada Lovelace  "
clean = name.strip()
print(clean.upper())
print(clean.replace("Ada", "Grace"))
print(clean.split(" "))
print("-".join(["a", "b", "c"]))
print("Py" in clean)`,
      output: "ADA LOVELACE\nGrace Lovelace\n['Ada', 'Lovelace']\na-b-c\nFalse",
    },
    {
      heading: "字符串是不可变的",
      body: "你不能用 s[0] = \"x\" 去改字符串里的某个字符。所有「修改」其实都是生成了一个新字符串。\n\n想让变量指向新内容，就重新赋值：s = s.upper()。",
      code: String.raw`s = "hello"
s = s.upper()
print(s)`,
      output: "HELLO",
      warn: "s[0] = \"H\" 会报 TypeError：'str' object does not support item assignment。",
    },
    {
      heading: "本课小结",
      body: "- 索引从 0 开始，-1 是最后一个\n- 切片 [start:end:step] 含头不含尾\n- strip / replace / split / join / count 是高频工具\n- 字符串不可变，方法返回新值",
    },
  ],
  exercises: [
    {
      id: "ex-4-1",
      title: "把名字收拾干净",
      prompt: "变量 `raw_name` 的值是 `\"  ada lovelace  \"`（前后有空格）。\n\n请去掉首尾空格，再变成「每个单词首字母大写」的形式，存进 `clean_name` 并输出。结果应为 `Ada Lovelace`。",
      starter: String.raw`raw_name = "  ada lovelace  "

clean_name = 

print(clean_name)`,
      solution: String.raw`raw_name = "  ada lovelace  "
clean_name = raw_name.strip().title()
print(clean_name)`,
      tests: [
        { name: "clean_name 正确", kind: "python", code: String.raw`assert clean_name == "Ada Lovelace"` },
        { name: "输出正确", kind: "stdout", expect: "Ada Lovelace" },
      ],
      hints: ["先用 strip() 去空格。", "再用 title() 把每个单词首字母变大写。"],
    },
    {
      id: "ex-4-2",
      title: "反转文字",
      prompt: "变量 `word` 的值是 `\"level\"`。请用切片把它反转，存进 `reversed_word` 并输出。\n\n结果应为 `level`（它刚好是回文）。",
      starter: String.raw`word = "level"

reversed_word = 

print(reversed_word)`,
      solution: String.raw`word = "level"
reversed_word = word[::-1]
print(reversed_word)`,
      tests: [
        { name: "reversed_word 正确", kind: "python", code: String.raw`assert reversed_word == "level"` },
        { name: "输出正确", kind: "stdout", expect: "level" },
      ],
      hints: ["切片三个部分是 [开始:结束:步长]。", "步长写 -1 就是从右往左取。"],
    },
    {
      id: "ex-4-3",
      title: "数一数字母 o",
      prompt: "变量 `sentence` 里有一句话。请统计字母 `o` 出现了几次，存进 `count` 并输出。\n\n提示：count() 方法可以直接数。",
      starter: String.raw`sentence = "to be or not to be, that is a question"

count = 

print(count)`,
      solution: String.raw`sentence = "to be or not to be, that is a question"
count = sentence.count("o")
print(count)`,
      tests: [
        { name: "count 是 5", kind: "python", code: String.raw`assert count == 5` },
        { name: "输出 5", kind: "stdout", expect: "5" },
      ],
      hints: ["sentence.count(\"o\") 会返回出现次数。", "注意只数小写 o。"],
    },
    {
      id: "ex-4-4",
      title: "提取姓名首字母",
      prompt: "变量 `full_name` 的值是 `\"Ada Lovelace\"`。请取出两个单词的首字母，拼成 `A.L.` 存进 `initials` 并输出。",
      starter: String.raw`full_name = "Ada Lovelace"

initials = 

print(initials)`,
      solution: String.raw`full_name = "Ada Lovelace"
parts = full_name.split(" ")
initials = parts[0][0] + "." + parts[1][0] + "."
print(initials)`,
      tests: [
        { name: "initials 正确", kind: "python", code: String.raw`assert initials == "A.L."` },
        { name: "输出正确", kind: "stdout", expect: "A.L." },
      ],
      hints: ["先用 split(\" \") 把名字切成两个部分。", "parts[0][0] 表示第一个单词的第一个字符。"],
    },
  ],
};

const lesson5: Lesson = {
  id: "lesson-05",
  slug: "if-else",
  order: 5,
  title: "让程序做选择",
  subtitle: "if / elif / else：程序的分岔路口。",
  emoji: "🛤️",
  level: "基础",
  minutes: 35,
  objectives: [
    "理解布尔值和比较运算",
    "写出 if / elif / else 多分支判断",
    "用 and / or / not 组合条件",
  ],
  sections: [
    {
      heading: "布尔值：真与假",
      body: "布尔值只有两个：True 和 False（首字母大写）。比较运算会得到布尔值：\n\n- == 等于、!= 不等于\n- > 大于、< 小于、>= 大于等于、<= 小于等于\n\n注意：= 是赋值，== 才是比较。",
      code: String.raw`print(3 > 2)
print(3 == 3)
print("apple" == "Apple")
print(10 != 10)`,
      output: "True\nTrue\nFalse\nFalse",
    },
    {
      heading: "if：只有条件成立才执行",
      body: "if 后面的条件成立（True），就执行缩进的代码块；不成立就跳过。\n\n**冒号和缩进**是 Python 的语法，缺一个都会报错。",
      code: String.raw`age = 18
if age >= 18:
    print("你已成年")
    print("可以投票")
print("程序结束")`,
      output: "你已成年\n可以投票\n程序结束",
      warn: "if 这一行末尾要有冒号；下面属于 if 的代码要统一缩进 4 个空格。",
    },
    {
      heading: "else 与 elif：处理其他情况",
      body: "else 处理「剩下的所有情况」；elif 是 else if 的缩写，用来按顺序检查多个条件。\n\n从上往下判断，**命中一个分支后，后面的分支就不会再执行**。",
      code: String.raw`score = 86
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
elif score >= 60:
    print("C")
else:
    print("D")`,
      output: "B",
    },
    {
      heading: "组合条件：and / or / not",
      body: "- and：两边都真才真\n- or：只要一边真就真\n- not：取反\n\n优先级：not > and > or。不确定时加括号。",
      code: String.raw`has_ticket = True
age = 15
print(has_ticket and age >= 18)
print(has_ticket or age >= 18)
print(not has_ticket)`,
      output: "False\nTrue\nFalse",
    },
    {
      heading: "真值判断：不只有 True/False",
      body: "在 if 里，很多值会被当成「假」：0、0.0、空字符串 \"\"、空列表 []、None。其他值通常为真。\n\n所以检查字符串是否为空，可以直接写 if name:。",
      code: String.raw`name = ""
if name:
    print("有名字")
else:
    print("名字为空")`,
      output: "名字为空",
    },
    {
      heading: "本课小结",
      body: "- == 比较，= 赋值\n- if / elif / else 从上往下判断\n- 冒号和缩进不能少\n- and / or / not 组合条件\n- 空值会被当成假",
    },
  ],
  exercises: [
    {
      id: "ex-5-1",
      title: "成绩等级",
      prompt: "根据分数 `score` 判断等级：\n\n- 90 分及以上：A\n- 80~89：B\n- 60~79：C\n- 60 以下：D\n\n把等级存进 `grade` 并输出。当前分数是 86，结果应为 B。",
      starter: String.raw`score = 86

grade = 

print(grade)`,
      solution: String.raw`score = 86
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 60:
    grade = "C"
else:
    grade = "D"
print(grade)`,
      tests: [
        { name: "等级是 B", kind: "python", code: String.raw`assert grade == "B"` },
        { name: "输出 B", kind: "stdout", expect: "B" },
      ],
      hints: ["从高分往低分判断，顺序很重要。", "用 elif 依次检查 80、60。"],
    },
    {
      id: "ex-5-2",
      title: "闰年判断",
      prompt: "闰年的规则：能被 4 整除，但不能被 100 整除；或者能被 400 整除。\n\n请判断 `year = 2024` 是否为闰年，把 True 或 False 存进 `is_leap` 并输出。",
      starter: String.raw`year = 2024

is_leap = 

print(is_leap)`,
      solution: String.raw`year = 2024
is_leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
print(is_leap)`,
      tests: [
        { name: "is_leap 是 True", kind: "python", code: String.raw`assert is_leap is True` },
        { name: "输出 True", kind: "stdout", expect: "True" },
      ],
      hints: [
        "取余 % 可以判断整除：year % 4 == 0。",
        "注意括号：先判断「能被 4 整除且不能被 100 整除」，再 or 能被 400 整除。",
      ],
    },
    {
      id: "ex-5-3",
      title: "登录检查",
      prompt: "系统里的用户名是 `admin`，密码是 `python123`。\n\n如果 `username` 和 `password` 都匹配，输出 `登录成功`；否则输出 `用户名或密码错误`。",
      starter: String.raw`username = "admin"
password = "python123"

# 在这里写判断
`,
      solution: String.raw`username = "admin"
password = "python123"
if username == "admin" and password == "python123":
    print("登录成功")
else:
    print("用户名或密码错误")`,
      tests: [
        { name: "输出登录成功", kind: "stdout", expect: "登录成功" },
      ],
      hints: ["两个条件都要满足，用 and 连接。", "字符串比较要用 ==，并且注意大小写。"],
    },
    {
      id: "ex-5-4",
      title: "奇偶判断",
      prompt: "判断 `n = 7` 是奇数还是偶数，输出 `奇数` 或 `偶数`。\n\n提示：n % 2 == 0 表示偶数。",
      starter: String.raw`n = 7

# 判断并输出
`,
      solution: String.raw`n = 7
if n % 2 == 0:
    print("偶数")
else:
    print("奇数")`,
      tests: [{ name: "输出奇数", kind: "stdout", expect: "奇数" }],
      hints: ["用 n % 2 的余数判断。", "余数为 0 是偶数，否则是奇数。"],
    },
  ],
};

const lesson6: Lesson = {
  id: "lesson-06",
  slug: "while-loop",
  order: 6,
  title: "循环：让电脑重复干活",
  subtitle: "while、计数器、累加器，还有 break 和 continue。",
  emoji: "🔁",
  level: "基础",
  minutes: 35,
  objectives: [
    "用 while 重复执行代码",
    "设计正确的循环条件，避免死循环",
    "用 break / continue 控制循环",
  ],
  sections: [
    {
      heading: "为什么要循环",
      body: "如果要从 1 打印到 100，复制 100 行 print 当然可以，但又累又容易错。循环让「重复」变成一行代码。\n\nwhile 的意思是：**只要条件成立，就一直执行下面的代码块**。",
      code: String.raw`count = 1
while count <= 5:
    print(count)
    count = count + 1`,
      output: "1\n2\n3\n4\n5",
    },
    {
      heading: "循环的三件套",
      body: "写 while 循环时，心里要清楚三件事：\n\n1. **起点**：计数器从哪里开始\n2. **条件**：什么时候继续\n3. **变化**：每次循环后计数器怎么变\n\n最常见的新手 bug 是忘了第 3 步，条件永远为真，程序卡死。",
      code: String.raw`# 起点
i = 0
# 条件
while i < 3:
    print("第", i, "次")
    # 变化
    i += 1`,
      output: "第 0 次\n第 1 次\n第 2 次",
      warn: "如果循环体里没有让条件趋向 False 的语句，就会变成死循环。本站会在 90 秒后自动停止。",
    },
    {
      heading: "累加器：把结果攒起来",
      body: "想求 1 到 100 的和，可以准备一个 total = 0，每次把当前数字加进去。这种变量叫**累加器**。",
      code: String.raw`total = 0
i = 1
while i <= 100:
    total += i
    i += 1
print(total)`,
      output: "5050",
    },
    {
      heading: "break：提前结束",
      body: "break 会立刻跳出整个循环。常见场景：找到了想要的东西，就不用再找了。",
      code: String.raw`i = 1
while True:
    if i * i > 50:
        print("第一个平方超过 50 的数是", i)
        break
    i += 1`,
      output: "第一个平方超过 50 的数是 8",
    },
    {
      heading: "continue：跳过这一次",
      body: "continue 会跳过本次循环剩下的代码，直接进入下一次。\n\n下面只打印奇数：遇到偶数就 continue。",
      code: String.raw`i = 0
while i < 6:
    i += 1
    if i % 2 == 0:
        continue
    print(i)`,
      output: "1\n3\n5",
    },
    {
      heading: "本课小结",
      body: "- while 条件为真就继续\n- 起点、条件、变化，三件套缺一不可\n- total += x 是累加\n- break 跳出，continue 跳过本次",
    },
  ],
  exercises: [
    {
      id: "ex-6-1",
      title: "打印 1 到 5",
      prompt: "用 while 循环，把 1、2、3、4、5 每个数字单独打印一行。",
      starter: String.raw`# 用 while 循环打印 1 到 5
`,
      solution: String.raw`i = 1
while i <= 5:
    print(i)
    i += 1`,
      tests: [
        { name: "输出 1 到 5", kind: "stdout", expect: "1\n2\n3\n4\n5" },
      ],
      hints: ["计数器从 1 开始。", "条件是 i <= 5。", "每轮结束别忘了 i += 1。"],
    },
    {
      id: "ex-6-2",
      title: "1 到 100 求和",
      prompt: "用 while 循环计算 1 + 2 + 3 + ... + 100，把结果存进 `total` 并输出。\n\n正确答案是 5050。",
      starter: String.raw`total = 0
i = 1

# 在这里写循环
`,
      solution: String.raw`total = 0
i = 1
while i <= 100:
    total += i
    i += 1
print(total)`,
      tests: [
        { name: "total 是 5050", kind: "python", code: String.raw`assert total == 5050` },
        { name: "输出 5050", kind: "stdout", expect: "5050" },
      ],
      hints: ["每轮把 i 加到 total 上。", "每轮结束后 i 增加 1，否则会死循环。"],
    },
    {
      id: "ex-6-3",
      title: "找到第一个正确答案",
      prompt: "有一串猜测值 `guesses = [3, 7, 5, 9]`，正确答案是 5。\n\n请用循环依次检查，找到正确答案时输出 `找到了：5` 并立刻结束循环。",
      starter: String.raw`guesses = [3, 7, 5, 9]
target = 5

# 用循环查找
`,
      solution: String.raw`guesses = [3, 7, 5, 9]
target = 5
i = 0
while i < len(guesses):
    if guesses[i] == target:
        print(f"找到了：{target}")
        break
    i += 1`,
      tests: [
        { name: "输出找到了", kind: "stdout", expect: "找到了：5" },
      ],
      hints: ["用 i 作为下标遍历列表。", "命中时 print 后用 break 结束。"],
    },
    {
      id: "ex-6-4",
      title: "倒计时发射",
      prompt: "用 while 循环输出 5、4、3、2、1，每个数字一行，最后输出 `发射！`。",
      starter: String.raw`# 倒计时
`,
      solution: String.raw`i = 5
while i >= 1:
    print(i)
    i -= 1
print("发射！")`,
      tests: [
        { name: "倒计时输出正确", kind: "stdout", expect: "5\n4\n3\n2\n1\n发射！" },
      ],
      hints: ["从 5 开始，条件是 i >= 1。", "每轮 i -= 1。", "循环结束后再打印发射。"],
    },
  ],
};

export const lessonsControl = [lesson4, lesson5, lesson6];
