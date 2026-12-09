import type { Lesson } from "../types";

const lesson1: Lesson = {
  id: "lesson-01",
  slug: "hello-python",
  order: 1,
  title: "第一次和 Python 说话",
  subtitle: "安装？不存在的。打开就能写的第一行代码。",
  emoji: "🌱",
  level: "入门",
  minutes: 25,
  objectives: [
    "知道 Python 能做什么，以及本网站怎么运行代码",
    "用 print() 输出文字和数字",
    "看懂最简单的报错，并自己修好它",
  ],
  sections: [
    {
      heading: "编程，就是给计算机写一份菜谱",
      body: "计算机不会读心术。它只会一件事：**按顺序执行你写下的指令**。\n\n写程序就像写菜谱：先放油、再打蛋、最后翻炒。顺序错了，菜就糊了；步骤写清楚了，计算机就会一丝不苟地照做。\n\nPython 是一门特别适合初学者的语言：它的代码读起来很像英语，少了很多括号和分号。你在这个网站里写的每一段代码，都会在**你的浏览器里**真正运行，不需要安装任何东西。",
    },
    {
      heading: "第一个程序：让电脑打个招呼",
      body: "print 的意思是「打印 / 输出」。把想说的话放进括号和引号里，再点下面的运行按钮试试：",
      code: String.raw`print("你好，世界！")`,
      output: "你好，世界！",
      tip: "引号可以是英文双引号 \" 也可以是单引号 '，但一定要是**英文**引号。中文引号“”会让 Python 看不懂。",
    },
    {
      heading: "引号里是文字，引号外是代码",
      body: "对比这两行，猜猜输出有什么不同？",
      code: String.raw`print("1 + 2")
print(1 + 2)`,
      output: "1 + 2\n3",
      tip: "加了引号，Python 就把它当成一段文字原样输出；不加引号，Python 会先算一算，再把结果输出。",
    },
    {
      heading: "注释：写给未来的自己",
      body: "在代码前面加一个井号 #，这一行就会变成注释。Python 会跳过它，但人还能看到。注释用来解释「这段代码为什么这么写」。\n\n写注释不是浪费时间。三天后回来复习时，你会感谢现在的自己。",
      code: String.raw`# 下面这行代码负责打招呼
print("你好")  # 也可以写在代码后面`,
    },
    {
      heading: "报错不是失败，是路标",
      body: "初学者最怕红色报错，其实报错是 Python 在帮你：它会告诉你「第几行、出了什么问题」。\n\n比如下面这行少了一个右括号：",
      code: String.raw`print("你好"`,
      output: 'File "<你的代码>", line 1\n    print("你好"\n         ^\nSyntaxError: \'(\' was never closed',
      warn: "读报错先看最后一行：SyntaxError 表示语法错误；再看行号，去那一行检查括号、引号和冒号。",
    },
    {
      heading: "本课小结",
      body: "- print() 用来输出内容\n- 文字要加引号，数字和算式不用\n- # 是注释\n- 报错会告诉你行号和错误类型，先读最后一行\n\n下一课，我们会让程序记住东西——变量。",
    },
  ],
  exercises: [
    {
      id: "ex-1-1",
      title: "两行自我介绍",
      prompt: "用两个 print()，第一行输出 `Hello, Python!`，第二行输出 `我要成为程序员`。\n\n注意大小写和标点，完全一致才算通过。",
      starter: String.raw`# 在这里写下你的第一行代码
`,
      solution: String.raw`print("Hello, Python!")
print("我要成为程序员")`,
      tests: [
        {
          name: "输出两行正确的文字",
          kind: "stdout",
          expect: "Hello, Python!\n我要成为程序员",
        },
      ],
      hints: [
        "每一行 print() 只负责输出一行。",
        "英文逗号和感叹号不要写成中文的。",
        "逗号后面有一个空格：`Hello, Python!`，别漏掉。",
      ],
    },
    {
      id: "ex-1-2",
      title: "让 Python 帮你算数",
      prompt: "用一行 print() 输出 3 + 4 的计算结果。\n\n注意：不要给算式加引号，否则输出的是文字 `3 + 4`。",
      starter: String.raw`# 输出 3 + 4 的结果
`,
      solution: String.raw`print(3 + 4)`,
      tests: [{ name: "输出 7", kind: "stdout", expect: "7" }],
      hints: ["不加引号的 3 + 4 会被 Python 当成数学题。", "print(3 + 4) 会先算再输出。"],
    },
    {
      id: "ex-1-3",
      title: "修好这个坏掉的程序",
      prompt: "下面的程序想输出「你好，Python」，但它坏掉了。找出错误并修好它，让程序成功运行。",
      starter: String.raw`prnt("你好，Python")`,
      solution: String.raw`print("你好，Python")`,
      tests: [{ name: "成功输出问候", kind: "stdout", expect: "你好，Python" }],
      hints: [
        "报错说 NameError: name 'prnt' is not defined。",
        "Python 不认识 prnt 这个词，正确的函数名是 print。",
      ],
    },
  ],
};

const lesson2: Lesson = {
  id: "lesson-02",
  slug: "variables-and-input",
  order: 2,
  title: "变量：给数据起个名字",
  subtitle: "把数据装进盒子，贴上标签，随时取用。",
  emoji: "📦",
  level: "入门",
  minutes: 30,
  objectives: [
    "用变量保存文字和数字",
    "掌握变量命名规则",
    "理解 input() 和类型转换，写出能对话的小程序",
  ],
  sections: [
    {
      heading: "变量是贴了名字的盒子",
      body: "如果每次算完都要重新输入数字，程序就没法处理变化的数据。**变量**就是一个贴了名字的盒子，你可以把数据放进去，之后用名字取出来。\n\n等号 = 不是「等于」，而是「把右边的值放进左边的盒子」。",
      code: String.raw`name = "小 Python"
age = 1
print(name)
print(age)`,
      output: "小 Python\n1",
    },
    {
      heading: "变量命名：能看懂，才改得动",
      body: "变量名只能包含**字母、数字、下划线**，不能以数字开头，也不能有空格。\n\n推荐用「小写字母 + 下划线」：student_name、total_price。名字要能说明里面装的是什么，别用 a、b、c 这种过几天自己都看不懂的名字。\n\nPython 区分大小写：Name 和 name 是两个不同的盒子。",
      code: String.raw`user_name = "Ada"
total_price = 19.9
is_ready = True`,
      warn: "下面这些名字不合法：2name（数字开头）、user name（有空格）、class（Python 的关键字）。",
    },
    {
      heading: "input()：让程序听你说话",
      body: "input() 会在终端里等待用户输入，并把输入的内容**当成文字**返回。注意：就算你输入的是 18，拿到的也是字符串 \"18\"。\n\n本网站的练习题不弹输入框，所以我们会用变量直接模拟输入内容；你在自己电脑上运行 Python 时，input() 会正常工作。",
      code: String.raw`name = input("你叫什么名字？")
print("你好，" + name)`,
    },
    {
      heading: "类型转换：文字和数字别打架",
      body: "字符串和数字不能直接相加。想要计算，先用 int() 把文字转成整数，或用 float() 转成小数。\n\n反过来，用 str() 把数字变成文字，才能和别的文字拼接。",
      code: String.raw`age_text = "18"
age = int(age_text)
print(age + 1)

price = 9.9
print("价格是 " + str(price) + " 元")`,
      output: "19\n价格是 9.9 元",
    },
    {
      heading: "f-string：最舒服的拼接方式",
      body: "在字符串前面加一个 f，然后用大括号 {} 把变量放进去，Python 会自动替换成变量的值。这比用 + 号拼接清楚多了。",
      code: String.raw`name = "小 Python"
age = 1
print(f"{name} 今年 {age} 岁")`,
      output: "小 Python 今年 1 岁",
      tip: "f-string 的大括号里甚至可以写算式，比如 f\"明年我 {age + 1} 岁\"。",
    },
    {
      heading: "本课小结",
      body: "- 变量 = 名字 + 值\n- 名字要合法、好读、区分大小写\n- input() 拿到的永远是字符串\n- int() / float() / str() 负责类型转换\n- f-string 是拼接文字最推荐的方式",
    },
  ],
  exercises: [
    {
      id: "ex-2-1",
      title: "制作你的第一张名片",
      prompt: "创建两个变量：`name` 保存文字 `小 Python`，`age` 保存数字 `1`。\n然后用 f-string 输出：`小 Python 今年 1 岁`。",
      starter: String.raw`# 创建 name 和 age
name = 
age = 

# 用 f-string 输出
`,
      solution: String.raw`name = "小 Python"
age = 1
print(f"{name} 今年 {age} 岁")`,
      tests: [
        { name: "name 是「小 Python」", kind: "python", code: String.raw`assert name == "小 Python"` },
        { name: "age 是数字 1", kind: "python", code: String.raw`assert age == 1` },
        {
          name: "输出完整的句子",
          kind: "stdout",
          expect: "小 Python 今年 1 岁",
        },
      ],
      hints: [
        "文字要加引号，数字不用。",
        "f 要写在引号前面：f\"{name} 今年 {age} 岁\"。",
      ],
    },
    {
      id: "ex-2-2",
      title: "交换两个盒子里的东西",
      prompt: "现在 `a` 里是 3，`b` 里是 8。请交换它们，让 `a` 变成 8、`b` 变成 3。\n\n只能通过赋值完成，不能直接改写成 a = 8、b = 3。",
      starter: String.raw`a = 3
b = 8

# 在这里交换 a 和 b
`,
      solution: String.raw`a = 3
b = 8

temp = a
a = b
b = temp`,
      tests: [
        { name: "a 变成了 8", kind: "python", code: String.raw`assert a == 8` },
        { name: "b 变成了 3", kind: "python", code: String.raw`assert b == 3` },
      ],
      hints: [
        "直接写 a = b 会把 a 原来的值弄丢。",
        "找一个临时变量 temp 先把 a 存起来。",
        "Python 还有一个更短的写法：a, b = b, a，可以试试。",
      ],
    },
    {
      id: "ex-2-3",
      title: "把文字变成数字",
      prompt: "变量 `price_text` 里是文字 `\"12\"`。请把它转换成整数，存进变量 `price`，再输出 `price + 8` 的结果（应该得到 20）。",
      starter: String.raw`price_text = "12"

# 转换成整数
price = 

print(price + 8)`,
      solution: String.raw`price_text = "12"
price = int(price_text)
print(price + 8)`,
      tests: [
        { name: "price 是整数 12", kind: "python", code: String.raw`assert price == 12` },
        { name: "输出 20", kind: "stdout", expect: "20" },
      ],
      hints: ["字符串转整数用 int()。", "如果直接 print(price_text + 8)，会报 TypeError。"],
    },
  ],
};

const lesson3: Lesson = {
  id: "lesson-03",
  slug: "numbers",
  order: 3,
  title: "数字与运算",
  subtitle: "加减乘除之外，还有整除、取余和乘方。",
  emoji: "🔢",
  level: "入门",
  minutes: 30,
  objectives: [
    "区分整数和小数",
    "熟练使用 + - * / // % **",
    "理解运算优先级，会用 round() 保留小数",
  ],
  sections: [
    {
      heading: "整数和小数",
      body: "Python 里最常用的两种数字：**整数 int**（1、42、-7）和**小数 float**（3.14、0.5）。\n\n两个整数相除，结果一定是小数；想做「只要整数部分」的除法，用 //。",
      code: String.raw`print(7 / 2)
print(7 // 2)
print(7 % 2)`,
      output: "3.5\n3\n1",
    },
    {
      heading: "七种常用运算",
      body: "- + 加、- 减、* 乘\n- / 普通除法（结果是小数）\n- // 整除（向下取整）\n- % 取余（余数）\n- ** 乘方\n\n取余特别有用：判断奇偶、做循环、把秒数拆成时分秒，都靠它。",
      code: String.raw`print(2 ** 10)
print(10 % 3)
print(-7 // 2)`,
      output: "1024\n1\n-4",
      warn: "负数的 // 是向下取整，不是向 0 取整：-7 // 2 得到 -4。",
    },
    {
      heading: "运算优先级",
      body: "和数学课一样：先乘除后加减，有括号先算括号。乘方 ** 的优先级比乘除还高。\n\n不确定顺序时，**加括号**永远是最省心的做法。",
      code: String.raw`print(2 + 3 * 4)
print((2 + 3) * 4)
print(2 ** 3 ** 2)`,
      output: "14\n20\n512",
    },
    {
      heading: "round()：把小数变整齐",
      body: "round(数字, 保留几位小数) 可以四舍五入。注意它返回的仍然是数字，不是字符串。",
      code: String.raw`pi = 3.1415926
print(round(pi, 2))
print(round(2.5))
print(round(3.5))`,
      output: "3.14\n2\n4",
      warn: "Python 的 round 遇到 .5 时采用「银行家舍入」，2.5 会变成 2、3.5 会变成 4。初学阶段知道有这回事即可。",
    },
    {
      heading: "类型转换再提醒",
      body: "int(\"12\") 可以；int(\"12.5\") 会报错，要先 float(\"12.5\") 再 int()。\n\n浮点数有精度问题：0.1 + 0.2 并不严格等于 0.3。比较小数时，通常看差值是否足够小，而不是直接用 ==。",
      code: String.raw`print(0.1 + 0.2)
print(abs((0.1 + 0.2) - 0.3) < 1e-9)`,
      output: "0.30000000000000004\nTrue",
    },
    {
      heading: "本课小结",
      body: "- / 得到小数，// 得到整数商，% 得到余数\n- ** 是乘方\n- 括号能拯救优先级\n- round() 保留小数\n- 小数比较要留一点误差空间",
    },
  ],
  exercises: [
    {
      id: "ex-3-1",
      title: "分糖果",
      prompt: "有 17 颗糖，平均分给 5 个小朋友。\n\n请计算：每人分到几颗（变量 `each`），还剩几颗（变量 `left`）。用 print 输出两个结果。",
      starter: String.raw`candies = 17
kids = 5

each = 
left = 

print(each)
print(left)`,
      solution: String.raw`candies = 17
kids = 5
each = candies // kids
left = candies % kids
print(each)
print(left)`,
      tests: [
        { name: "每人 3 颗", kind: "python", code: String.raw`assert each == 3` },
        { name: "剩下 2 颗", kind: "python", code: String.raw`assert left == 2` },
        { name: "输出 3 和 2", kind: "stdout", expect: "3\n2" },
      ],
      hints: ["每人分到几颗用整除 //。", "剩下几颗用取余 %。"],
    },
    {
      id: "ex-3-2",
      title: "摄氏度转华氏度",
      prompt: "华氏度 = 摄氏度 × 9 ÷ 5 + 32。\n\n已知 `celsius = 26`，请算出华氏度存进 `fahrenheit`，并输出结果（26 摄氏度 = 78.8 华氏度）。",
      starter: String.raw`celsius = 26
fahrenheit = 

print(fahrenheit)`,
      solution: String.raw`celsius = 26
fahrenheit = celsius * 9 / 5 + 32
print(fahrenheit)`,
      tests: [
        {
          name: "fahrenheit 约等于 78.8",
          kind: "python",
          code: String.raw`assert abs(fahrenheit - 78.8) < 0.01`,
        },
        { name: "输出 78.8", kind: "stdout", expect: "78.8" },
      ],
      hints: ["先乘 9，再除以 5，最后加 32。", "除法 / 会得到小数，这正是我们需要的。"],
    },
    {
      id: "ex-3-3",
      title: "把秒数拆成时分秒",
      prompt: "已知 `total = 3725` 秒。请把它拆成小时 `h`、分钟 `m`、秒 `s`，并分行输出。\n\n3725 秒 = 1 小时 2 分 5 秒。",
      starter: String.raw`total = 3725

h = 
m = 
s = 

print(h)
print(m)
print(s)`,
      solution: String.raw`total = 3725
h = total // 3600
m = (total % 3600) // 60
s = total % 60
print(h)
print(m)
print(s)`,
      tests: [
        { name: "小时是 1", kind: "python", code: String.raw`assert h == 1` },
        { name: "分钟是 2", kind: "python", code: String.raw`assert m == 2` },
        { name: "秒是 5", kind: "python", code: String.raw`assert s == 5` },
        { name: "输出 1 2 5", kind: "stdout", expect: "1\n2\n5" },
      ],
      hints: [
        "一小时 3600 秒，先用 total // 3600 求小时。",
        "剩下的秒数用 total % 3600，再 // 60 得到分钟。",
        "最后的秒数就是 total % 60。",
      ],
    },
    {
      id: "ex-3-4",
      title: "求平均分（保留两位小数）",
      prompt: "三个人的分数分别是 7、8、10。请计算平均分，保留两位小数，存进 `avg` 并输出。\n\n结果应该是 8.33。",
      starter: String.raw`a = 7
b = 8
c = 10

avg = 

print(avg)`,
      solution: String.raw`a = 7
b = 8
c = 10
avg = round((a + b + c) / 3, 2)
print(avg)`,
      tests: [
        { name: "平均分是 8.33", kind: "python", code: String.raw`assert abs(avg - 8.33) < 1e-9` },
        { name: "输出 8.33", kind: "stdout", expect: "8.33" },
      ],
      hints: ["先求和，再除以人数 3。", "用 round(结果, 2) 保留两位小数。"],
    },
  ],
};

export const lessonsStart = [lesson1, lesson2, lesson3];
