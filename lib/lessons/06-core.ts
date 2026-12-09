import type { Lesson } from "../types";

const lesson17: Lesson = {
  id: "lesson-17",
  slug: "files-json-csv",
  order: 17,
  title: "文件、JSON 与 CSV",
  subtitle: "让数据离开内存，留下来、传出去。",
  emoji: "🗂️",
  level: "进阶",
  minutes: 50,
  objectives: [
    "用 with open 读写文本文件",
    "用 json 在字典和字符串之间转换",
    "用 csv 解析表格数据",
    "知道浏览器文件系统的临时性",
  ],
  sections: [
    {
      heading: "with open：安全地读写文件",
      body: "`open(路径, 模式, encoding)` 打开文件。`\"w\"` 覆盖写，`\"r\"` 读，`\"a\"` 追加。\n\n推荐用 `with`，代码块结束时自动关闭文件，即使中途出错也不会泄漏。",
      code: String.raw`with open("note.txt", "w", encoding="utf-8") as f:
    f.write("今天也要写代码\n")

with open("note.txt", "r", encoding="utf-8") as f:
    text = f.read()

print(text.strip())`,
      output: "今天也要写代码",
      tip: "浏览器里的文件系统是虚拟的，刷新页面后文件会消失；真正持久化要用后端或浏览器存储。",
    },
    {
      heading: "json：把字典变成字符串",
      body: "JSON 是通用的数据交换格式。`json.dumps(对象)` 把 Python 对象变成 JSON 字符串，`json.loads(字符串)` 再变回来。\n\n中文想原样显示，加 `ensure_ascii=False`。",
      code: String.raw`import json

data = {"name": "小葵", "age": 18, "skills": ["Python", "写作"]}
text = json.dumps(data, ensure_ascii=False)
print(text)

back = json.loads(text)
print(back["name"])
print(back["skills"][0])`,
      output:
        '{"name": "小葵", "age": 18, "skills": ["Python", "写作"]}\n小葵\nPython',
    },
    {
      heading: "csv：一行一条记录",
      body: "CSV 用逗号分隔字段，第一行通常是表头。`csv.reader` 把每行读成列表。\n\n在浏览器里可以用 `io.StringIO` 把字符串当成文件来读。",
      code: String.raw`import csv
import io

raw = "name,score\n小明,88\n小红,95\n"
rows = list(csv.reader(io.StringIO(raw)))

print(rows[0])
print(rows[1])
print(rows[2][1])`,
      output: "['name', 'score']\n['小明', '88']\n95",
      warn: "CSV 读出来的数字也是字符串，要计算先 `int()` 或 `float()`。",
    },
    {
      heading: "本课小结",
      body: "- `with open(...)` 自动关闭文件\n- `json.dumps` / `json.loads` 做序列化与反序列化\n- `csv.reader` 把 CSV 读成二维列表\n- 浏览器文件系统是临时的，刷新会丢\n- 真实项目里，文件路径和编码要写清楚",
    },
  ],
  exercises: [
    {
      id: "ex-17-1",
      title: "写一张便签",
      prompt:
        "把 `今天也要写代码` 写进 `note.txt`，再读出来并输出（不要输出多余换行）。",
      starter: String.raw`# 写入 note.txt
with open("note.txt", "w", encoding="utf-8") as f:
    ...

# 读出来
with open("note.txt", "r", encoding="utf-8") as f:
    text = ...

print(text.strip())`,
      solution: String.raw`with open("note.txt", "w", encoding="utf-8") as f:
    f.write("今天也要写代码")

with open("note.txt", "r", encoding="utf-8") as f:
    text = f.read()

print(text.strip())`,
      tests: [
        {
          name: "文件内容正确",
          kind: "python",
          code: String.raw`assert open("note.txt", encoding="utf-8").read().strip() == "今天也要写代码"`,
        },
        { name: "输出便签", kind: "stdout", expect: "今天也要写代码" },
      ],
      hints: ["写入用 `f.write(...)`。", "读取用 `f.read()`，最后 strip 掉换行。"],
    },
    {
      id: "ex-17-2",
      title: "JSON 往返",
      prompt:
        "把字典 `data = {\"name\": \"小葵\", \"age\": 18}` 转成 JSON 字符串 `text`，再解析回字典 `back`，输出 `back[\"name\"]`。",
      starter: String.raw`import json

data = {"name": "小葵", "age": 18}

text = 
back = 

print(back["name"])`,
      solution: String.raw`import json

data = {"name": "小葵", "age": 18}
text = json.dumps(data, ensure_ascii=False)
back = json.loads(text)

print(back["name"])`,
      tests: [
        { name: "text 是 JSON", kind: "python", code: String.raw`assert text.startswith("{") and "小葵" in text` },
        { name: "back 年龄正确", kind: "python", code: String.raw`assert back["age"] == 18` },
        { name: "输出小葵", kind: "stdout", expect: "小葵" },
      ],
      hints: ["`json.dumps(data, ensure_ascii=False)`。", "`json.loads(text)` 变回字典。"],
    },
    {
      id: "ex-17-3",
      title: "解析一小段 CSV",
      prompt:
        "给定 CSV 字符串 `raw`，用 `csv.reader` 解析成 `rows`，输出第二行第一列和第三行第二列，中间用空格隔开。\n\n期望输出：`小明 95`",
      starter: String.raw`import csv
import io

raw = "name,score\n小明,88\n小红,95\n"
rows = 

print(rows[1][0], rows[2][1])`,
      solution: String.raw`import csv
import io

raw = "name,score\n小明,88\n小红,95\n"
rows = list(csv.reader(io.StringIO(raw)))

print(rows[1][0], rows[2][1])`,
      tests: [
        { name: "rows 行数正确", kind: "python", code: String.raw`assert len(rows) == 3` },
        { name: "表头正确", kind: "python", code: String.raw`assert rows[0] == ["name", "score"]` },
        { name: "输出小明 95", kind: "stdout", expect: "小明 95" },
      ],
      hints: ["`csv.reader(io.StringIO(raw))`。", "外面套 `list(...)` 才能按下标取行。"],
    },
  ],
};

const lesson18: Lesson = {
  id: "lesson-18",
  slug: "exceptions-advanced",
  order: 18,
  title: "异常进阶与自定义异常",
  subtitle: "不是所有错误都该让程序崩溃。",
  emoji: "🛟",
  level: "进阶",
  minutes: 45,
  objectives: [
    "用 else / finally 补全异常处理",
    "用 raise 主动抛出错误",
    "定义自己的异常类型",
    "写出能说明问题的错误信息",
  ],
  sections: [
    {
      heading: "try / except / else / finally",
      body: "`else` 在 try 没有出错时执行；`finally` 无论成功失败都会执行，常用来清理资源。\n\n顺序是：try → except（出错时）→ else（没出错时）→ finally（总是）。",
      code: String.raw`def parse(text):
    try:
        value = int(text)
    except ValueError:
        print("不是整数")
        return None
    else:
        print("解析成功")
        return value
    finally:
        print("解析结束")

print(parse("18"))
print(parse("abc"))`,
      output: "解析成功\n解析结束\n18\n不是整数\n解析结束\nNone",
    },
    {
      heading: "raise：主动报错",
      body: "当输入不合法时，不要默默返回一个奇怪的值，用 `raise` 把问题说清楚。\n\n`raise ValueError(\"年龄不能为负\")` 会中断当前函数，把错误交给调用者。",
      code: String.raw`def set_age(age):
    if age < 0:
        raise ValueError("年龄不能为负")
    return age

print(set_age(18))

try:
    set_age(-1)
except ValueError as e:
    print("捕获：", e)`,
      output: "18\n捕获： 年龄不能为负",
    },
    {
      heading: "自定义异常：给错误起个名字",
      body: "继承 `Exception` 就能定义自己的异常。它比通用 `ValueError` 更能表达业务含义，调用方也能精确捕获。\n\n异常类名习惯以 Error 结尾。",
      code: String.raw`class NotEnoughError(Exception):
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise NotEnoughError("余额不足")
    return balance - amount

print(withdraw(100, 30))

try:
    withdraw(10, 20)
except NotEnoughError as e:
    print("取款失败：", e)`,
      output: "70\n取款失败： 余额不足",
    },
    {
      heading: "本课小结",
      body: "- else 处理成功分支，finally 做清理\n- raise 主动抛出错误，别让坏数据继续流动\n- 自定义异常继承 Exception，名字以 Error 结尾\n- 捕获要具体，不要用裸 except 吞掉所有问题\n- 错误信息要能指导人修复",
    },
  ],
  exercises: [
    {
      id: "ex-18-1",
      title: "安全转成整数",
      prompt:
        "定义 `to_int(text)`：能转成整数就返回整数，转不了就返回 `None`。\n\n输出 `to_int(\"18\")` 和 `to_int(\"abc\")`。",
      starter: String.raw`def to_int(text):
    # 用 try / except ValueError
    

print(to_int("18"), to_int("abc"))`,
      solution: String.raw`def to_int(text):
    try:
        return int(text)
    except ValueError:
        return None

print(to_int("18"), to_int("abc"))`,
      tests: [
        { name: "18 转成功", kind: "python", code: String.raw`assert to_int("18") == 18` },
        { name: "abc 返回 None", kind: "python", code: String.raw`assert to_int("abc") is None` },
        { name: "输出 18 None", kind: "stdout", expect: "18 None" },
      ],
      hints: ["`int(text)` 放在 try 里。", "捕获 `ValueError`，返回 None。"],
    },
    {
      id: "ex-18-2",
      title: "校验年龄",
      prompt:
        "定义 `set_age(age)`：年龄小于 0 时 `raise ValueError(\"年龄不能为负\")`，否则返回 age。\n\n调用 `set_age(18)` 并输出。",
      starter: String.raw`def set_age(age):
    # 小于 0 就 raise
    

print(set_age(18))`,
      solution: String.raw`def set_age(age):
    if age < 0:
        raise ValueError("年龄不能为负")
    return age

print(set_age(18))`,
      tests: [
        { name: "18 合法", kind: "python", code: String.raw`assert set_age(18) == 18` },
        {
          name: "负数抛出 ValueError",
          kind: "python",
          code: String.raw`try:
    set_age(-1)
except ValueError:
    pass
else:
    raise AssertionError("没有抛出 ValueError")`,
        },
        { name: "输出 18", kind: "stdout", expect: "18" },
      ],
      hints: ["先判断 `age < 0`。", "用 `raise ValueError(\"年龄不能为负\")`。"],
    },
    {
      id: "ex-18-3",
      title: "余额不足异常",
      prompt:
        "定义 `NotEnoughError(Exception)` 和 `withdraw(balance, amount)`：余额不足时抛出 `NotEnoughError(\"余额不足\")`，否则返回余额减金额。\n\n输出 `withdraw(100, 30)`。",
      starter: String.raw`class NotEnoughError(Exception):
    pass

def withdraw(balance, amount):
    # 余额不足就 raise
    

print(withdraw(100, 30))`,
      solution: String.raw`class NotEnoughError(Exception):
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise NotEnoughError("余额不足")
    return balance - amount

print(withdraw(100, 30))`,
      tests: [
        { name: "正常取款 70", kind: "python", code: String.raw`assert withdraw(100, 30) == 70` },
        {
          name: "超额抛 NotEnoughError",
          kind: "python",
          code: String.raw`try:
    withdraw(10, 20)
except NotEnoughError:
    pass
else:
    raise AssertionError("没有抛出 NotEnoughError")`,
        },
        { name: "输出 70", kind: "stdout", expect: "70" },
      ],
      hints: ["先定义异常类，继承 Exception。", "判断 `amount > balance` 再 raise。"],
    },
  ],
};

const lesson19: Lesson = {
  id: "lesson-19",
  slug: "iterators-generators",
  order: 19,
  title: "迭代器、生成器与惰性计算",
  subtitle: "一次只给一个，数据再多也不怕。",
  emoji: "🌀",
  level: "进阶",
  minutes: 45,
  objectives: [
    "理解 iter / next 与 StopIteration",
    "用 yield 写生成器函数",
    "用生成器表达式做惰性计算",
    "知道生成器只能遍历一次",
  ],
  sections: [
    {
      heading: "iter / next：一个一个取",
      body: "可迭代对象（列表、字符串、字典）可以用 `iter()` 变成迭代器，再用 `next()` 逐个取值。\n\n取完后继续 next 会抛 `StopIteration`，for 循环内部就是自动处理这个异常。",
      code: String.raw`nums = [10, 20]
it = iter(nums)

print(next(it))
print(next(it))

try:
    next(it)
except StopIteration:
    print("取完了")`,
      output: "10\n20\n取完了",
    },
    {
      heading: "yield：函数里的传送带",
      body: "函数里出现 `yield`，它就变成生成器函数。调用时不会立刻执行，而是返回一个生成器；每次 `next()` 才往下跑到下一个 yield。\n\n生成器适合处理大文件、无限序列、逐条计算。",
      code: String.raw`def countdown(n):
    while n > 0:
        yield n
        n -= 1

for x in countdown(3):
    print(x)

print(list(countdown(3)))`,
      output: "3\n2\n1\n[3, 2, 1]",
      tip: "生成器只能遍历一次。需要重复用，就重新创建或转成列表。",
    },
    {
      heading: "生成器表达式：把 [] 换成 ()",
      body: "列表推导式用 `[]`，会立刻生成整个列表；生成器表达式用 `()`，只在需要时算下一个。\n\n`sum`、`max`、`any` 这类函数可以直接吃生成器，不占额外内存。",
      code: String.raw`squares = (n * n for n in range(1, 6))

print(next(squares))
print(sum(squares))
print(sum(n * n for n in range(1, 6)))`,
      output: "1\n54\n55",
    },
    {
      heading: "本课小结",
      body: "- `iter()` 得到迭代器，`next()` 取下一个\n- 取完会抛 `StopIteration`，for 会自动处理\n- 含 `yield` 的函数是生成器，调用不立刻执行\n- 生成器表达式用 `()`，惰性、省内存\n- 生成器只能遍历一次",
    },
  ],
  exercises: [
    {
      id: "ex-19-1",
      title: "倒计时生成器",
      prompt:
        "定义生成器 `countdown(n)`，依次 yield 出 n、n-1、…、1。\n\n输出 `list(countdown(3))`。",
      starter: String.raw`def countdown(n):
    # 用 while 和 yield
    

print(list(countdown(3)))`,
      solution: String.raw`def countdown(n):
    while n > 0:
        yield n
        n -= 1

print(list(countdown(3)))`,
      tests: [
        { name: "倒计时正确", kind: "python", code: String.raw`assert list(countdown(3)) == [3, 2, 1]` },
        { name: "输出列表", kind: "stdout", expect: "[3, 2, 1]" },
      ],
      hints: ["函数体里写 `yield n`。", "每轮记得 `n -= 1`。"],
    },
    {
      id: "ex-19-2",
      title: "平方生成器表达式",
      prompt:
        "用生成器表达式生成 1 到 5 的平方，存进 `squares`。\n\n先 `next(squares)` 存进 `first`，再 `sum(squares)` 存进 `rest`，输出 `first` 和 `rest`。",
      starter: String.raw`squares = 

first = next(squares)
rest = sum(squares)

print(first, rest)`,
      solution: String.raw`squares = (n * n for n in range(1, 6))

first = next(squares)
rest = sum(squares)

print(first, rest)`,
      tests: [
        { name: "first 是 1", kind: "python", code: String.raw`assert first == 1` },
        { name: "rest 是 54", kind: "python", code: String.raw`assert rest == 54` },
        { name: "输出 1 54", kind: "stdout", expect: "1 54" },
      ],
      hints: ["生成器表达式用圆括号：`(n * n for n in range(1, 6))`。", "next 取走 1 之后，sum 只剩 4+9+16+25。"],
    },
    {
      id: "ex-19-3",
      title: "斐波那契生成器",
      prompt:
        "定义生成器 `fib(n)`，依次 yield 前 n 个斐波那契数：0、1、1、2、3、5……\n\n输出 `list(fib(6))`。",
      starter: String.raw`def fib(n):
    a, b = 0, 1
    for _ in range(n):
        # yield 当前 a，然后更新 a、b
        

print(list(fib(6)))`,
      solution: String.raw`def fib(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

print(list(fib(6)))`,
      tests: [
        {
          name: "前 6 项正确",
          kind: "python",
          code: String.raw`assert list(fib(6)) == [0, 1, 1, 2, 3, 5]`,
        },
        { name: "输出列表", kind: "stdout", expect: "[0, 1, 1, 2, 3, 5]" },
      ],
      hints: ["先 `yield a`。", "更新写法：`a, b = b, a + b`。"],
    },
  ],
};

const lesson20: Lesson = {
  id: "lesson-20",
  slug: "closures-decorators",
  order: 20,
  title: "闭包与装饰器",
  subtitle: "把函数当值传来传去，代码就能长出翅膀。",
  emoji: "🎁",
  level: "进阶",
  minutes: 50,
  objectives: [
    "理解函数是一等对象",
    "用闭包保存外层变量",
    "写一个基础装饰器",
    "知道 functools.wraps 的作用",
  ],
  sections: [
    {
      heading: "函数也是值",
      body: "Python 里函数可以赋给变量、当参数传、当返回值。理解这一点，才能理解闭包和装饰器。",
      code: String.raw`def greet():
    return "你好"

say = greet
print(say())
print(type(say))`,
      output: "你好\n<class 'function'>",
    },
    {
      heading: "闭包：记住外面的变量",
      body: "内层函数引用了外层函数的变量，并且外层函数返回内层函数，就形成闭包。外层变量会一直被记住。\n\n适合做配置化函数、计数器、乘法器。",
      code: String.raw`def make_multiplier(n):
    def multiply(x):
        return x * n
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)

print(double(5))
print(triple(5))`,
      output: "10\n15",
    },
    {
      heading: "装饰器：给函数套一层",
      body: "装饰器是一个函数：接收函数，返回新函数。用 `@装饰器` 写在定义上方，等于 `func = decorator(func)`。\n\n`functools.wraps` 可以保留原函数的名字和文档，写库时很常用。",
      code: String.raw`import functools

def shout(func):
    @functools.wraps(func)
    def wrapper():
        return func().upper() + "!"
    return wrapper

@shout
def greet():
    return "hello"

print(greet())
print(greet.__name__)`,
      output: "HELLO!\ngreet",
      warn: "装饰器返回的是 wrapper，不是原函数；调用时机和参数要自己转交。",
    },
    {
      heading: "本课小结",
      body: "- 函数可以赋值、传参、返回\n- 闭包让内层函数记住外层变量\n- 装饰器 = 接收函数、返回新函数\n- `@decorator` 是语法糖\n- 用 `functools.wraps` 保留原函数信息",
    },
  ],
  exercises: [
    {
      id: "ex-20-1",
      title: "写一个乘法器",
      prompt:
        "定义 `make_multiplier(n)`，返回一个函数：传入 x，返回 x * n。\n\n用 `make_multiplier(3)` 创建 `triple`，输出 `triple(5)`。",
      starter: String.raw`def make_multiplier(n):
    def multiply(x):
        # 返回 x * n
        pass
    return multiply

triple = make_multiplier(3)
print(triple(5))`,
      solution: String.raw`def make_multiplier(n):
    def multiply(x):
        return x * n
    return multiply

triple = make_multiplier(3)
print(triple(5))`,
      tests: [
        { name: "triple(5) 是 15", kind: "python", code: String.raw`assert triple(5) == 15` },
        { name: "double 也正确", kind: "python", code: String.raw`assert make_multiplier(2)(5) == 10` },
        { name: "输出 15", kind: "stdout", expect: "15" },
      ],
      hints: ["内层函数直接 `return x * n`。", "外层 return 内层函数名，不要加括号。"],
    },
    {
      id: "ex-20-2",
      title: "大声装饰器",
      prompt:
        "定义装饰器 `shout(func)`：返回一个新函数，调用原函数后把结果转大写并加 `!`。\n\n用它装饰 `greet()`（返回 `hello`），输出结果。",
      starter: String.raw`def shout(func):
    def wrapper():
        # 调用 func，转大写并加感叹号
        pass
    return wrapper

@shout
def greet():
    return "hello"

print(greet())`,
      solution: String.raw`def shout(func):
    def wrapper():
        return func().upper() + "!"
    return wrapper

@shout
def greet():
    return "hello"

print(greet())`,
      tests: [
        { name: "greet() 变成 HELLO!", kind: "python", code: String.raw`assert greet() == "HELLO!"` },
        { name: "输出 HELLO!", kind: "stdout", expect: "HELLO!" },
      ],
      hints: ["wrapper 里调用 `func()`。", "字符串方法 `.upper()`，再拼 `\"!\"`。"],
    },
    {
      id: "ex-20-3",
      title: "调用计数器",
      prompt:
        "定义装饰器 `count_calls(func)`：每次调用原函数，给 `wrapper.calls` 加 1。初始 `calls = 0`。\n\n装饰 `add(a, b)`，调用两次后输出 `add.calls`。",
      starter: String.raw`def count_calls(func):
    def wrapper(*args, **kwargs):
        # 计数 + 调用
        pass
    wrapper.calls = 0
    return wrapper

@count_calls
def add(a, b):
    return a + b

add(1, 2)
add(3, 4)
print(add.calls)`,
      solution: String.raw`def count_calls(func):
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper

@count_calls
def add(a, b):
    return a + b

add(1, 2)
add(3, 4)
print(add.calls)`,
      tests: [
        { name: "add.calls 是 2", kind: "python", code: String.raw`assert add.calls == 2` },
        { name: "add 仍然正确", kind: "python", code: String.raw`assert add(10, 5) == 15` },
        { name: "输出 2", kind: "stdout", expect: "2" },
      ],
      hints: ["`wrapper.calls += 1`。", "用 `*args, **kwargs` 把参数转交给原函数。"],
    },
  ],
};

const lesson21: Lesson = {
  id: "lesson-21",
  slug: "standard-library",
  order: 21,
  title: "常用标准库：少写重复代码",
  subtitle: "Counter、datetime、itertools、math，都是现成的工具。",
  emoji: "🧰",
  level: "进阶",
  minutes: 45,
  objectives: [
    "用 collections.Counter 统计频次",
    "用 datetime 处理日期与时间差",
    "用 itertools 生成组合与排列",
    "知道 math 常用函数",
  ],
  sections: [
    {
      heading: "Counter：数数不用自己写循环",
      body: "`Counter(可迭代对象)` 返回一个计数字典。`most_common(n)` 取出现最多的前 n 个。\n\n统计词频、投票、日志，一把好手。",
      code: String.raw`from collections import Counter

words = "apple banana apple cherry apple".split()
counts = Counter(words)

print(counts["apple"])
print(counts.most_common(2))`,
      output: "3\n[('apple', 3), ('banana', 1)]",
    },
    {
      heading: "datetime：日期不是字符串",
      body: "`date(年, 月, 日)` 创建日期；两个日期相减得到 `timedelta`，`.days` 取天数。\n\n格式化用 `strftime`，解析用 `strptime`。",
      code: String.raw`from datetime import date, timedelta

start = date(2026, 12, 1)
end = date(2026, 12, 31)

print((end - start).days)
print(start + timedelta(days=7))
print(start.strftime("%Y年%m月%d日"))`,
      output: "30\n2026-12-08\n2026年12月01日",
    },
    {
      heading: "itertools：组合与排列",
      body: "`combinations(序列, r)` 生成组合，`permutations` 生成排列，`chain` 拼接多个可迭代对象。\n\n它们返回迭代器，通常转成 list 查看。",
      code: String.raw`from itertools import combinations, permutations

print(list(combinations(["A", "B", "C"], 2)))
print(len(list(permutations(["A", "B", "C"], 2))))`,
      output: "[('A', 'B'), ('A', 'C'), ('B', 'C')]\n6",
    },
    {
      heading: "math：数学工具箱",
      body: "`math.sqrt` 开平方，`math.gcd` 最大公约数，`math.floor/ceil` 取整，`math.pi` 圆周率。\n\n需要更复杂的数组运算时，再学 NumPy。",
      code: String.raw`import math

print(math.gcd(24, 36))
print(math.sqrt(81))
print(math.floor(3.9), math.ceil(3.1))`,
      output: "12\n9.0\n3 4",
    },
    {
      heading: "本课小结",
      body: "- Counter 统计频次，most_common 取前几名\n- datetime 处理日期、时间差和格式化\n- itertools 生成组合、排列、拼接\n- math 提供数学函数与常量\n- 先查标准库，再考虑自己写",
    },
  ],
  exercises: [
    {
      id: "ex-21-1",
      title: "统计词频",
      prompt:
        "用 `Counter` 统计 `words` 中每个单词出现次数，存进 `counts`，输出 `counts[\"apple\"]`。",
      starter: String.raw`from collections import Counter

words = "apple banana apple cherry apple".split()

counts = 

print(counts["apple"])`,
      solution: String.raw`from collections import Counter

words = "apple banana apple cherry apple".split()
counts = Counter(words)

print(counts["apple"])`,
      tests: [
        { name: "apple 出现 3 次", kind: "python", code: String.raw`assert counts["apple"] == 3` },
        { name: "banana 出现 1 次", kind: "python", code: String.raw`assert counts["banana"] == 1` },
        { name: "输出 3", kind: "stdout", expect: "3" },
      ],
      hints: ["`Counter(words)`。", "Counter 可以像字典一样用 `[]` 取值。"],
    },
    {
      id: "ex-21-2",
      title: "算日期差",
      prompt:
        "用 `date` 创建 2026-12-01 和 2026-12-31，计算相差天数存进 `days` 并输出。",
      starter: String.raw`from datetime import date

start = date(2026, 12, 1)
end = date(2026, 12, 31)

days = 

print(days)`,
      solution: String.raw`from datetime import date

start = date(2026, 12, 1)
end = date(2026, 12, 31)
days = (end - start).days

print(days)`,
      tests: [
        { name: "days 是 30", kind: "python", code: String.raw`assert days == 30` },
        { name: "输出 30", kind: "stdout", expect: "30" },
      ],
      hints: ["两个日期相减得到 timedelta。", "取 `.days` 属性。"],
    },
    {
      id: "ex-21-3",
      title: "三人里选两人",
      prompt:
        "用 `combinations` 从 `[\"A\", \"B\", \"C\"]` 里选 2 个，结果存进 `pairs`，输出 `len(pairs)`。",
      starter: String.raw`from itertools import combinations

people = ["A", "B", "C"]

pairs = 

print(len(pairs))`,
      solution: String.raw`from itertools import combinations

people = ["A", "B", "C"]
pairs = list(combinations(people, 2))

print(len(pairs))`,
      tests: [
        { name: "组合数是 3", kind: "python", code: String.raw`assert len(pairs) == 3` },
        { name: "包含 A,B", kind: "python", code: String.raw`assert ("A", "B") in pairs` },
        { name: "输出 3", kind: "stdout", expect: "3" },
      ],
      hints: ["`combinations(people, 2)` 返回迭代器。", "外面套 `list(...)` 才能取 len。"],
    },
  ],
};

const lesson22: Lesson = {
  id: "lesson-22",
  slug: "regular-expressions",
  order: 22,
  title: "正则表达式：按模式找文字",
  subtitle: "从一堆文本里，精确捞出你想要的那一段。",
  emoji: "🔎",
  level: "进阶",
  minutes: 55,
  objectives: [
    "用 re.search 找第一个匹配",
    "用 findall 提取所有匹配",
    "用分组取出局部内容",
    "用 sub 做批量替换",
  ],
  sections: [
    {
      heading: "search：找到第一处",
      body: "`re.search(模式, 文本)` 返回第一个匹配对象，找不到返回 None。\n\n`\\d` 匹配数字，`\\w` 匹配字母数字下划线，`.` 匹配任意字符，`+` 表示一个或多个。",
      code: String.raw`import re

text = "订单号：A2026，金额：99 元"
m = re.search(r"A\d+", text)

if m:
    print(m.group())`,
      output: "A2026",
      tip: "正则字符串前加 r，写成 r\"\\d+\"，避免反斜杠被 Python 先转义。",
    },
    {
      heading: "分组：把匹配拆开",
      body: "圆括号是分组。`m.group(1)` 取第一组，`m.group(2)` 取第二组，`m.group(0)` 是整个匹配。\n\n适合从日期、电话、日志里拆字段。",
      code: String.raw`import re

m = re.search(r"(\d{4})-(\d{2})-(\d{2})", "日期：2026-12-09")

print(m.group(0))
print(m.group(1), m.group(2), m.group(3))`,
      output: "2026-12-09\n2026 12 09",
    },
    {
      heading: "findall：一次捞全部",
      body: "`re.findall(模式, 文本)` 返回所有匹配组成的列表；有分组时返回分组内容。",
      code: String.raw`import re

text = "苹果 3 个，香蕉 12 根，橙子 5 个"
print(re.findall(r"\d+", text))
print(re.findall(r"\d+", "没有数字"))`,
      output: "['3', '12', '5']\n[]",
    },
    {
      heading: "sub：批量替换",
      body: "`re.sub(模式, 替换, 文本)` 把所有匹配替换掉。`\\s+` 表示连续空白，常用来把多空格压成一个。",
      code: String.raw`import re

text = "Python    is   fun"
clean = re.sub(r"\s+", " ", text)
print(clean)

masked = re.sub(r"\d", "*", "电话 13812345678")
print(masked)`,
      output: "Python is fun\n电话 ***********",
    },
    {
      heading: "本课小结",
      body: "- `re.search` 找第一处，`findall` 找全部\n- `\\d` 数字、`\\w` 单词字符、`\\s` 空白\n- 圆括号分组，`group(1)` 取局部\n- `re.sub` 批量替换\n- 正则可读性差，复杂规则要写注释和测试",
    },
  ],
  exercises: [
    {
      id: "ex-22-1",
      title: "提取所有数字",
      prompt:
        "用 `re.findall` 从 `text` 中提取所有连续数字，存进 `nums` 并输出。",
      starter: String.raw`import re

text = "订单 3 个，单价 25 元"

nums = 

print(nums)`,
      solution: String.raw`import re

text = "订单 3 个，单价 25 元"
nums = re.findall(r"\d+", text)

print(nums)`,
      tests: [
        { name: "nums 是 ['3','25']", kind: "python", code: String.raw`assert nums == ["3", "25"]` },
        { name: "输出数字列表", kind: "stdout", expect: "['3', '25']" },
      ],
      hints: ["模式写 `r\"\\d+\"`。", "findall 返回字符串列表。"],
    },
    {
      id: "ex-22-2",
      title: "拆日期",
      prompt:
        "用 `re.search` 匹配 `2026-12-09`，把年、月、日分别存进 `year`、`month`、`day`，输出 `year month day`。",
      starter: String.raw`import re

m = re.search(r"(\d{4})-(\d{2})-(\d{2})", "日期：2026-12-09")

year = m.group(1)
month = 
day = 

print(year, month, day)`,
      solution: String.raw`import re

m = re.search(r"(\d{4})-(\d{2})-(\d{2})", "日期：2026-12-09")
year = m.group(1)
month = m.group(2)
day = m.group(3)

print(year, month, day)`,
      tests: [
        { name: "year 是 2026", kind: "python", code: String.raw`assert year == "2026"` },
        { name: "month 是 12", kind: "python", code: String.raw`assert month == "12"` },
        { name: "day 是 09", kind: "python", code: String.raw`assert day == "09"` },
        { name: "输出日期", kind: "stdout", expect: "2026 12 09" },
      ],
      hints: ["分组从 1 开始编号。", "`m.group(2)` 是月份，`m.group(3)` 是日期。"],
    },
    {
      id: "ex-22-3",
      title: "压缩多余空格",
      prompt:
        "用 `re.sub` 把 `text` 中连续的空白替换成一个空格，存进 `clean` 并输出。",
      starter: String.raw`import re

text = "Python    is   fun"

clean = 

print(clean)`,
      solution: String.raw`import re

text = "Python    is   fun"
clean = re.sub(r"\s+", " ", text)

print(clean)`,
      tests: [
        { name: "clean 正确", kind: "python", code: String.raw`assert clean == "Python is fun"` },
        { name: "输出干净文本", kind: "stdout", expect: "Python is fun" },
      ],
      hints: ["空白模式是 `r\"\\s+\"`。", "替换成一个空格字符串 `\" \"`。"],
    },
  ],
};

export const lessonsCore = [lesson17, lesson18, lesson19, lesson20, lesson21, lesson22];
