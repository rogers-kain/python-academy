import type { Lesson } from "../types";

const lesson23: Lesson = {
  id: "lesson-23",
  slug: "oop-advanced",
  order: 23,
  title: "面向对象进阶：继承、多态与魔术方法",
  subtitle: "让一群对象共享规则，又各自有自己的脾气。",
  emoji: "🧬",
  level: "进阶",
  minutes: 50,
  objectives: [
    "用继承复用父类的代码",
    "理解多态：同一个方法，不同表现",
    "用 __len__、__eq__ 等魔术方法定制对象",
    "知道什么时候用组合代替继承",
  ],
  sections: [
    {
      heading: "继承：子类自动拥有父类的能力",
      body: "`class Dog(Animal)` 表示 Dog 继承 Animal。子类可以直接使用父类的属性和方法，也可以重写（override）。\n\n`super().__init__(...)` 调用父类的初始化，避免重复写属性赋值。",
      code: String.raw`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "......"

class Dog(Animal):
    def speak(self):
        return "汪汪"

class Cat(Animal):
    def speak(self):
        return "喵"

d = Dog("旺财")
print(d.name)
print(d.speak())`,
      output: "旺财\n汪汪",
    },
    {
      heading: "多态：同一句话，不同回答",
      body: "把不同子类放进同一个列表，循环调用同名方法，每个对象会执行自己的版本。这就是多态。\n\n调用方不需要知道具体是 Dog 还是 Cat，只关心「它会 speak」。",
      code: String.raw`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "......"

class Dog(Animal):
    def speak(self):
        return "汪汪"

class Cat(Animal):
    def speak(self):
        return "喵"

animals = [Dog("旺财"), Cat("咪咪")]
for a in animals:
    print(a.name, a.speak())`,
      output: "旺财 汪汪\n咪咪 喵",
      tip: "多态的关键不是继承本身，而是「同一接口，不同实现」。",
    },
    {
      heading: "魔术方法：让对象像内置类型",
      body: "以双下划线开头和结尾的方法叫魔术方法。`__len__` 让 `len(obj)` 可用，`__eq__` 决定 `==` 怎么比较，`__str__` 决定 print 的样子。\n\n它们让自定义对象用起来更像 Python 原生类型。",
      code: String.raw`class Team:
    def __init__(self, members):
        self.members = members

    def __len__(self):
        return len(self.members)

class Book:
    def __init__(self, title):
        self.title = title

    def __eq__(self, other):
        return isinstance(other, Book) and self.title == other.title

t = Team(["小明", "小红", "小刚"])
print(len(t))
print(Book("Python") == Book("Python"))
print(Book("Python") == Book("算法"))`,
      output: "3\nTrue\nFalse",
      warn: "实现 __eq__ 后，对象不再能当字典键，除非同时实现 __hash__。初学阶段先知道这一点即可。",
    },
    {
      heading: "本课小结",
      body: "- 继承用 `class 子类(父类)`，`super()` 调父类\n- 子类可以重写方法\n- 多态：同一方法名，不同对象不同表现\n- `__len__`、`__eq__`、`__str__` 让对象更像内置类型\n- 继承表达「是什么」，组合表达「有什么」；别为了继承而继承",
    },
  ],
  exercises: [
    {
      id: "ex-23-1",
      title: "Dog 继承 Animal",
      prompt:
        "定义 `Animal` 类（`__init__(name)` 保存名字，`speak()` 返回 `......`），再定义 `Dog` 继承它并重写 `speak()` 返回 `汪汪`。\n\n创建 `Dog(\"旺财\")`，输出它的名字和叫声。",
      starter: String.raw`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "......"

class Dog(Animal):
    # 重写 speak
    pass

d = Dog("旺财")
print(d.name, d.speak())`,
      solution: String.raw`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "......"

class Dog(Animal):
    def speak(self):
        return "汪汪"

d = Dog("旺财")
print(d.name, d.speak())`,
      tests: [
        { name: "Dog 是 Animal", kind: "python", code: String.raw`assert isinstance(d, Animal)` },
        { name: "叫声正确", kind: "python", code: String.raw`assert d.speak() == "汪汪"` },
        { name: "输出旺财 汪汪", kind: "stdout", expect: "旺财 汪汪" },
      ],
      hints: ["`class Dog(Animal):`。", "子类里重新定义 speak，返回 `\"汪汪\"`。"],
    },
    {
      id: "ex-23-2",
      title: "让 Team 支持 len()",
      prompt:
        "定义 `Team` 类，`__init__(members)` 保存成员列表，实现 `__len__` 返回成员数量。\n\n创建 `Team([\"小明\", \"小红\", \"小刚\"])`，输出 `len(team)`。",
      starter: String.raw`class Team:
    def __init__(self, members):
        self.members = members

    def __len__(self):
        # 返回成员数量
        pass

team = Team(["小明", "小红", "小刚"])
print(len(team))`,
      solution: String.raw`class Team:
    def __init__(self, members):
        self.members = members

    def __len__(self):
        return len(self.members)

team = Team(["小明", "小红", "小刚"])
print(len(team))`,
      tests: [
        { name: "len(team) 是 3", kind: "python", code: String.raw`assert len(team) == 3` },
        { name: "输出 3", kind: "stdout", expect: "3" },
      ],
      hints: ["`__len__` 必须返回整数。", "直接 `return len(self.members)`。"],
    },
    {
      id: "ex-23-3",
      title: "Book 的相等判断",
      prompt:
        "定义 `Book` 类，保存 `title`，实现 `__eq__`：书名相同就相等。\n\n输出 `Book(\"Python\") == Book(\"Python\")` 和 `Book(\"Python\") == Book(\"算法\")`。",
      starter: String.raw`class Book:
    def __init__(self, title):
        self.title = title

    def __eq__(self, other):
        # 书名相同才相等
        pass

print(Book("Python") == Book("Python"))
print(Book("Python") == Book("算法"))`,
      solution: String.raw`class Book:
    def __init__(self, title):
        self.title = title

    def __eq__(self, other):
        return isinstance(other, Book) and self.title == other.title

print(Book("Python") == Book("Python"))
print(Book("Python") == Book("算法"))`,
      tests: [
        {
          name: "同名相等",
          kind: "python",
          code: String.raw`assert Book("Python") == Book("Python")`,
        },
        {
          name: "不同名不等",
          kind: "python",
          code: String.raw`assert not (Book("Python") == Book("算法"))`,
        },
        { name: "输出 True/False", kind: "stdout", expect: "True\nFalse" },
      ],
      hints: ["先判断 `isinstance(other, Book)`。", "再比较 `self.title == other.title`。"],
    },
  ],
};

const lesson24: Lesson = {
  id: "lesson-24",
  slug: "data-structures-algorithms",
  order: 24,
  title: "数据结构与算法入门",
  subtitle: "栈、队列、二分、递归——让程序更聪明。",
  emoji: "🧮",
  level: "进阶",
  minutes: 55,
  objectives: [
    "用列表实现栈，用 deque 实现队列",
    "写二分查找并在有序列表中定位",
    "用递归拆解问题，知道基线条件",
    "对时间开销有初步直觉",
  ],
  sections: [
    {
      heading: "栈与队列：两种存取顺序",
      body: "栈是后进先出（LIFO）：`append` 压入，`pop` 弹出最后一个。队列是先进先出（FIFO）：用 `collections.deque` 的 `append` 和 `popleft`。\n\n撤销操作、括号匹配适合栈；排队、广度优先搜索适合队列。",
      code: String.raw`from collections import deque

stack = []
stack.append("A")
stack.append("B")
print(stack.pop())

queue = deque(["A", "B"])
queue.append("C")
print(queue.popleft())`,
      output: "B\nA",
    },
    {
      heading: "二分查找：每次砍掉一半",
      body: "在**有序**列表里找目标，可以每次比较中间元素，排除一半。时间复杂度 O(log n)，比逐个找快得多。\n\n前提是列表已经排好序；乱序列表要先 `sorted`。",
      code: String.raw`def binary_search(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

print(binary_search([1, 3, 5, 7, 9], 7))
print(binary_search([1, 3, 5, 7, 9], 4))`,
      output: "3\n-1",
    },
    {
      heading: "递归：自己调用自己",
      body: "递归要有**基线条件**（什么时候停）和**递推关系**（怎么缩小问题）。缺一不可，否则会无限递归。\n\n阶乘、斐波那契、树遍历都适合递归；但 Python 递归深度有限，深问题改用循环。",
      code: String.raw`def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

def fib(n, memo=None):
    if memo is None:
        memo = {}
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]

print(factorial(5))
print([fib(i) for i in range(8)])`,
      output: "120\n[0, 1, 1, 2, 3, 5, 8, 13]",
      tip: "写递归先写基线条件，再写「如何把问题变小」。",
    },
    {
      heading: "本课小结",
      body: "- 栈 LIFO，队列 FIFO\n- 二分查找要求有序，O(log n)\n- 递归 = 基线条件 + 递推关系\n- 记忆化（memo）避免重复计算\n- 先写对，再考虑快；不要过早优化",
    },
  ],
  exercises: [
    {
      id: "ex-24-1",
      title: "括号匹配",
      prompt:
        "用栈判断字符串里的括号是否配对。支持 `()`、`[]`、`{}`。\n\n输出 `is_balanced(\"([])\")` 和 `is_balanced(\"([)]\")`。",
      starter: String.raw`def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    # 遍历字符，用栈判断
    

print(is_balanced("([])"))
print(is_balanced("([)]"))`,
      solution: String.raw`def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

print(is_balanced("([])"))
print(is_balanced("([)]"))`,
      tests: [
        { name: "([]) 配对", kind: "python", code: String.raw`assert is_balanced("([])") is True` },
        { name: "([)] 不配对", kind: "python", code: String.raw`assert is_balanced("([)]") is False` },
        { name: "输出 True/False", kind: "stdout", expect: "True\nFalse" },
      ],
      hints: ["遇到左括号就压栈。", "遇到右括号就弹栈，并检查是否匹配。", "最后栈为空才算全部配对。"],
    },
    {
      id: "ex-24-2",
      title: "二分查找",
      prompt:
        "实现 `binary_search(nums, target)`：在升序列表里返回目标下标，找不到返回 -1。\n\n输出 `binary_search([1, 3, 5, 7, 9], 7)` 和 `binary_search([1, 3, 5, 7, 9], 4)`。",
      starter: String.raw`def binary_search(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        # 比较并缩小范围
        

print(binary_search([1, 3, 5, 7, 9], 7))
print(binary_search([1, 3, 5, 7, 9], 4))`,
      solution: String.raw`def binary_search(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

print(binary_search([1, 3, 5, 7, 9], 7))
print(binary_search([1, 3, 5, 7, 9], 4))`,
      tests: [
        { name: "找到 7 的下标 3", kind: "python", code: String.raw`assert binary_search([1, 3, 5, 7, 9], 7) == 3` },
        { name: "找不到返回 -1", kind: "python", code: String.raw`assert binary_search([1, 3, 5, 7, 9], 4) == -1` },
        { name: "输出 3/-1", kind: "stdout", expect: "3\n-1" },
      ],
      hints: ["中间下标是 `(low + high) // 2`。", "目标更大就 `low = mid + 1`，更小就 `high = mid - 1`。"],
    },
    {
      id: "ex-24-3",
      title: "递归阶乘",
      prompt: "用递归实现 `factorial(n)`，返回 n 的阶乘。输出 `factorial(5)`。",
      starter: String.raw`def factorial(n):
    # 基线条件 + 递归
    

print(factorial(5))`,
      solution: String.raw`def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))`,
      tests: [
        { name: "5! 是 120", kind: "python", code: String.raw`assert factorial(5) == 120` },
        { name: "1! 是 1", kind: "python", code: String.raw`assert factorial(1) == 1` },
        { name: "输出 120", kind: "stdout", expect: "120" },
      ],
      hints: ["先写 `if n <= 1: return 1`。", "否则 `return n * factorial(n - 1)`。"],
    },
  ],
};

const lesson25: Lesson = {
  id: "lesson-25",
  slug: "testing-debugging",
  order: 25,
  title: "测试与调试：让 bug 无处躲",
  subtitle: "先证明它对，再放心改它。",
  emoji: "🧪",
  level: "进阶",
  minutes: 50,
  objectives: [
    "用 assert 写最小测试",
    "覆盖正常值、边界值和异常",
    "用 traceback 定位错误行",
    "知道 print / logging / pdb 的用途",
  ],
  sections: [
    {
      heading: "assert：把预期写成代码",
      body: "`assert 条件, 提示` 在条件为假时抛 `AssertionError`。测试就是把「输入 → 预期输出」写成一堆 assert。\n\n测试函数通常以 `test_` 开头，方便测试工具自动发现。",
      code: String.raw`def add(a, b):
    return a + b

def test_add():
    assert add(2, 3) == 5
    assert add(-1, 1) == 0
    assert add(0, 0) == 0

test_add()
print("全部通过")`,
      output: "全部通过",
      tip: "断言不是给用户看的，是给未来的你（和 CI）看的。",
    },
    {
      heading: "边界与异常也要测",
      body: "正常值容易过，bug 常藏在空列表、0、负数、重复值、超大值里。\n\n预期会抛异常时，用 `try/except` 包住，并在没抛时主动失败。",
      code: String.raw`def safe_div(a, b):
    if b == 0:
        raise ZeroDivisionError("不能除以 0")
    return a / b

def test_safe_div():
    assert safe_div(6, 2) == 3
    try:
        safe_div(1, 0)
    except ZeroDivisionError:
        pass
    else:
        raise AssertionError("除零没有抛异常")

test_safe_div()
print("边界测试通过")`,
      output: "边界测试通过",
    },
    {
      heading: "调试：先读 traceback",
      body: "报错并不可怕，traceback 会告诉你：异常类型、错误信息、调用链、出错行号。\n\n先用 print 缩小范围；复杂问题用 `logging` 记录；需要单步执行时用 `python -m pdb 脚本.py`（本站不支持交互式 pdb，知道有这把工具即可）。",
      code: String.raw`def average(nums):
    return sum(nums) / len(nums)

print(average([1, 2, 3]))
print(average([]))`,
      output: "2.0\nZeroDivisionError: division by zero",
      warn: "空列表会让 len 为 0。读 traceback 最后一行，先看异常类型和行号。",
    },
    {
      heading: "本课小结",
      body: "- assert 写预期，测试函数用 test_ 开头\n- 覆盖正常值、边界值、异常路径\n- traceback 从下往上看：异常类型 → 行号 → 调用链\n- print 快速定位，logging 留痕，pdb 单步\n- 修 bug 前先写一个能复现的测试",
    },
  ],
  exercises: [
    {
      id: "ex-25-1",
      title: "给 add 写测试",
      prompt:
        "定义 `add(a, b)` 和 `test_add()`：至少断言 `add(2, 3) == 5`、`add(-1, 1) == 0`、`add(0, 0) == 0`。\n\n调用 `test_add()` 后输出 `测试通过`。",
      starter: String.raw`def add(a, b):
    return a + b

def test_add():
    # 写三条 assert
    pass

test_add()
print("测试通过")`,
      solution: String.raw`def add(a, b):
    return a + b

def test_add():
    assert add(2, 3) == 5
    assert add(-1, 1) == 0
    assert add(0, 0) == 0

test_add()
print("测试通过")`,
      tests: [
        { name: "add 正确", kind: "python", code: String.raw`assert add(2, 3) == 5` },
        { name: "输出测试通过", kind: "stdout", expect: "测试通过" },
      ],
      hints: ["测试函数里写 `assert add(...) == ...`。", "最后调用 `test_add()`。"],
    },
    {
      id: "ex-25-2",
      title: "测试除零",
      prompt:
        "定义 `safe_div(a, b)`：b 为 0 时抛 `ZeroDivisionError`，否则返回 a / b。\n\n写 `test_safe_div()` 测正常值和除零，调用后输出 `边界通过`。",
      starter: String.raw`def safe_div(a, b):
    # b 为 0 时 raise
    pass

def test_safe_div():
    # 正常值 + 除零
    pass

test_safe_div()
print("边界通过")`,
      solution: String.raw`def safe_div(a, b):
    if b == 0:
        raise ZeroDivisionError("不能除以 0")
    return a / b

def test_safe_div():
    assert safe_div(6, 2) == 3
    try:
        safe_div(1, 0)
    except ZeroDivisionError:
        pass
    else:
        raise AssertionError("除零没有抛异常")

test_safe_div()
print("边界通过")`,
      tests: [
        { name: "正常除法", kind: "python", code: String.raw`assert safe_div(6, 2) == 3` },
        {
          name: "除零抛异常",
          kind: "python",
          code: String.raw`try:
    safe_div(1, 0)
except ZeroDivisionError:
    pass
else:
    raise AssertionError("除零没有抛异常")`,
        },
        { name: "输出边界通过", kind: "stdout", expect: "边界通过" },
      ],
      hints: ["先判断 `if b == 0: raise ZeroDivisionError(...)`。", "测试里用 try/except/else，没抛就主动 AssertionError。"],
    },
    {
      id: "ex-25-3",
      title: "修好平均分函数",
      prompt:
        "下面的 `average` 有两个问题：空列表会除零，非数字会崩。\n\n请改成：空列表返回 `0`，其余情况返回平均值（保留原类型）。输出 `average([1, 2, 3])` 和 `average([])`。",
      starter: String.raw`def average(nums):
    return sum(nums) / len(nums) + 1

print(average([1, 2, 3]))
print(average([]))`,
      solution: String.raw`def average(nums):
    if not nums:
        return 0
    return sum(nums) / len(nums)

print(average([1, 2, 3]))
print(average([]))`,
      tests: [
        { name: "平均值 2.0", kind: "python", code: String.raw`assert average([1, 2, 3]) == 2.0` },
        { name: "空列表返回 0", kind: "python", code: String.raw`assert average([]) == 0` },
        { name: "输出 2.0 和 0", kind: "stdout", expect: "2.0\n0" },
      ],
      hints: ["先处理 `if not nums: return 0`。", "去掉原来的 `+ 1`，保留 `sum(nums) / len(nums)`。"],
    },
  ],
};

const lesson26: Lesson = {
  id: "lesson-26",
  slug: "typing-engineering",
  order: 26,
  title: "类型注解与工程化",
  subtitle: "给代码写说明书，让工具和队友都看得懂。",
  emoji: "📐",
  level: "进阶",
  minutes: 50,
  objectives: [
    "给函数和变量加类型注解",
    "用 dataclass 快速定义数据类",
    "理解 if __name__ == \"__main__\"",
    "知道 venv / pip / requirements 的作用",
  ],
  sections: [
    {
      heading: "类型注解：不运行也能检查",
      body: "`def add(a: int, b: int) -> int` 告诉读者参数和返回值类型。Python 不会强制检查，但编辑器、mypy、pyright 能提前发现问题。\n\n容器类型写 `list[int]`、`dict[str, int]`；可能为空写 `str | None`。",
      code: String.raw`def repeat(text: str, times: int) -> str:
    return text * times

def find(names: list[str], target: str) -> int:
    return names.index(target) if target in names else -1

print(repeat("哈", 3))
print(find(["小葵", "小明"], "小明"))`,
      output: "哈哈哈\n1",
      tip: "类型注解是给人和工具看的，不会改变运行时行为。",
    },
    {
      heading: "dataclass：少写一堆 __init__",
      body: "`@dataclass` 会自动生成 `__init__`、`__repr__`、`__eq__`。适合主要用来装数据的类。\n\n字段类型写在冒号后面；需要默认值就直接赋值。",
      code: String.raw`from dataclasses import dataclass

@dataclass
class Book:
    title: str
    price: float
    tags: list[str] = None

b = Book("Python 入门", 39.9)
print(b)
print(b.title)`,
      output: "Book(title='Python 入门', price=39.9, tags=None)\nPython 入门",
      warn: "可变默认值（list/dict）在 dataclass 里要用 `field(default_factory=list)`，不要直接写 `[]`。",
    },
    {
      heading: "工程化：从单个文件到项目",
      body: "真实项目会拆成多个模块，用 `import` 组合。`if __name__ == \"__main__\":` 里的代码只在直接运行文件时执行，被 import 时不执行。\n\n依赖用 venv 隔离，`pip install` 安装，`requirements.txt` 记录版本。",
      code: String.raw`# tools.py
def shout(text: str) -> str:
    return text.upper() + "!"

if __name__ == "__main__":
    print(shout("hello"))`,
      output: "HELLO!",
      tip: "本站只跑单文件；真实项目里，把可复用函数放模块，把入口放 main。",
    },
    {
      heading: "本课小结",
      body: "- 类型注解提升可读性，工具可静态检查\n- dataclass 自动生成常用方法\n- `if __name__ == \"__main__\"` 区分「直接运行」和「被导入」\n- venv 隔离依赖，requirements 记录版本\n- 先写清楚接口，再填实现",
    },
  ],
  exercises: [
    {
      id: "ex-26-1",
      title: "带类型注解的 repeat",
      prompt:
        "实现 `repeat(text: str, times: int) -> str`，返回重复 times 次的字符串。\n\n输出 `repeat(\"哈\", 3)`。",
      starter: String.raw`def repeat(text: str, times: int) -> str:
    # 返回 text 重复 times 次
    pass

print(repeat("哈", 3))`,
      solution: String.raw`def repeat(text: str, times: int) -> str:
    return text * times

print(repeat("哈", 3))`,
      tests: [
        { name: "重复 3 次", kind: "python", code: String.raw`assert repeat("哈", 3) == "哈哈哈"` },
        { name: "0 次是空串", kind: "python", code: String.raw`assert repeat("哈", 0) == ""` },
        { name: "输出哈哈哈", kind: "stdout", expect: "哈哈哈" },
      ],
      hints: ["字符串乘法：`text * times`。", "类型注解不影响运行。"],
    },
    {
      id: "ex-26-2",
      title: "用 dataclass 定义 Book",
      prompt:
        "用 `@dataclass` 定义 `Book`，字段 `title: str`、`price: float`。\n\n创建 `Book(\"Python 入门\", 39.9)`，输出 `book.title` 和 `book.price`。",
      starter: String.raw`from dataclasses import dataclass

@dataclass
class Book:
    # 定义字段
    pass

book = Book("Python 入门", 39.9)
print(book.title)
print(book.price)`,
      solution: String.raw`from dataclasses import dataclass

@dataclass
class Book:
    title: str
    price: float

book = Book("Python 入门", 39.9)
print(book.title)
print(book.price)`,
      tests: [
        { name: "title 正确", kind: "python", code: String.raw`assert book.title == "Python 入门"` },
        { name: "price 正确", kind: "python", code: String.raw`assert book.price == 39.9` },
        { name: "输出两行", kind: "stdout", expect: "Python 入门\n39.9" },
      ],
      hints: ["字段写成 `title: str`、`price: float`。", "dataclass 会自动生成 __init__。"],
    },
    {
      id: "ex-26-3",
      title: "解析成绩字符串",
      prompt:
        "实现 `parse_scores(raw: str) -> dict[str, int]`：把 `\"小明:88,小红:95\"` 解析成 `{\"小明\": 88, \"小红\": 95}`。\n\n输出 `parse_scores(\"小明:88,小红:95\")`。",
      starter: String.raw`def parse_scores(raw: str) -> dict[str, int]:
    result = {}
    # 按逗号拆，再按冒号拆
    

print(parse_scores("小明:88,小红:95"))`,
      solution: String.raw`def parse_scores(raw: str) -> dict[str, int]:
    result = {}
    for item in raw.split(","):
        name, score = item.split(":")
        result[name] = int(score)
    return result

print(parse_scores("小明:88,小红:95"))`,
      tests: [
        {
          name: "字典正确",
          kind: "python",
          code: String.raw`assert parse_scores("小明:88,小红:95") == {"小明": 88, "小红": 95}`,
        },
        { name: "分数是整数", kind: "python", code: String.raw`assert isinstance(parse_scores("小刚:72")["小刚"], int)` },
        { name: "输出字典", kind: "stdout", expect: "{'小明': 88, '小红': 95}" },
      ],
      hints: ["先 `raw.split(\",\")`。", "每项再 `item.split(\":\")`，分数要 `int()`。"],
    },
  ],
};

const lesson27: Lesson = {
  id: "lesson-27",
  slug: "async-concurrency",
  order: 27,
  title: "并发与异步入门",
  subtitle: "等网络、等文件的时候，别让 CPU 干站着。",
  emoji: "⏱️",
  level: "进阶",
  minutes: 50,
  objectives: [
    "分清 I/O 密集与 CPU 密集",
    "认识 async / await 协程语法",
    "用生成器模拟协作式调度",
    "知道线程、进程、协程的适用场景",
  ],
  sections: [
    {
      heading: "同步 vs 并发：等的时候做点别的",
      body: "同步代码一件一件做：下载 A 时只能等。并发让多个 I/O 任务重叠等待，总时间缩短。\n\nI/O 密集（网络、文件）适合异步/线程；CPU 密集（大量计算）适合多进程。",
      code: String.raw`import time

def download(name, seconds):
    print("开始", name)
    time.sleep(seconds)
    print("完成", name)

download("A", 1)
download("B", 1)`,
      output: "开始 A\n完成 A\n开始 B\n完成 B",
      tip: "上面的代码总耗时约 2 秒；并发版本可以压到约 1 秒。",
    },
    {
      heading: "async / await：协程的写法",
      body: "`async def` 定义协程函数，调用它不会立刻执行，而是返回协程对象。`await` 等待一个异步操作，让出控制权。\n\n入口通常用 `asyncio.run(...)` 启动事件循环。",
      code: String.raw`import asyncio

async def hello():
    await asyncio.sleep(0)
    return "hello"

print(asyncio.run(hello()))`,
      output: "hello",
      warn: "本站的 Pyodide 不支持 WebAssembly 栈切换，`asyncio.run` 在浏览器里会报错。这段代码请复制到本地 Python 3.11+ 运行；练习只检查协程对象，不启动事件循环。",
    },
    {
      heading: "协作式调度：生成器也能并发",
      body: "异步的核心是「遇到等待就让出，等好了再回来」。生成器用 `yield` 也能表达这种切换：每个任务每次只前进一步，调度器轮流推进。\n\n`asyncio.gather` 的底层思想类似，只是由事件循环负责调度。",
      code: String.raw`def task(name, steps):
    for i in range(steps):
        yield f"{name}{i + 1}"

def run_together(*tasks):
    alive = list(tasks)
    while alive:
        for t in alive[:]:
            try:
                yield next(t)
            except StopIteration:
                alive.remove(t)

print(list(run_together(task("A", 2), task("B", 2))))`,
      output: "['A1', 'B1', 'A2', 'B2']",
    },
    {
      heading: "本课小结",
      body: "- I/O 密集用异步/线程，CPU 密集用多进程\n- `async def` 定义协程，`await` 等待\n- 本站不执行 `asyncio.run`，语法和本地代码要分清\n- 生成器 `yield` 可以模拟协作式调度\n- 不要为了并发而并发；先确认瓶颈在哪",
    },
  ],
  exercises: [
    {
      id: "ex-27-1",
      title: "识别协程函数",
      prompt:
        "定义协程函数 `hello()`，返回 `hello`。用 `inspect.iscoroutinefunction` 检查它，输出结果。\n\n期望输出：`True`",
      starter: String.raw`import inspect

async def hello():
    return "hello"

print(inspect.iscoroutinefunction(hello))`,
      solution: String.raw`import inspect

async def hello():
    return "hello"

print(inspect.iscoroutinefunction(hello))`,
      tests: [
        {
          name: "hello 是协程函数",
          kind: "python",
          code: String.raw`assert inspect.iscoroutinefunction(hello) is True`,
        },
        { name: "输出 True", kind: "stdout", expect: "True" },
      ],
      hints: ["函数用 `async def` 定义。", "`inspect.iscoroutinefunction(hello)` 返回布尔值。"],
    },
    {
      id: "ex-27-2",
      title: "创建协程对象",
      prompt:
        "定义协程 `add(a, b)`，返回 a + b。\n\n创建 `coro = add(2, 3)`，用 `inspect.iscoroutine(coro)` 检查并输出，然后 `coro.close()` 关闭它。",
      starter: String.raw`import inspect

async def add(a, b):
    return a + b

coro = add(2, 3)
print(inspect.iscoroutine(coro))
coro.close()`,
      solution: String.raw`import inspect

async def add(a, b):
    return a + b

coro = add(2, 3)
print(inspect.iscoroutine(coro))
coro.close()`,
      tests: [
        {
          name: "add 是协程函数",
          kind: "python",
          code: String.raw`assert inspect.iscoroutinefunction(add) is True`,
        },
        { name: "输出 True", kind: "stdout", expect: "True" },
      ],
      hints: ["调用协程函数不会执行，只返回协程对象。", "不用的协程对象用 `.close()` 关闭，避免警告。"],
    },
    {
      id: "ex-27-3",
      title: "轮流推进两个任务",
      prompt:
        "用生成器实现 `task(name, steps)`，每次 yield 一个 `名字+序号`；再实现 `run_together(*tasks)`，轮流 next 每个任务，直到全部结束。\n\n输出 `list(run_together(task(\"A\", 2), task(\"B\", 2)))`。",
      starter: String.raw`def task(name, steps):
    for i in range(steps):
        yield f"{name}{i + 1}"

def run_together(*tasks):
    alive = list(tasks)
    while alive:
        for t in alive[:]:
            try:
                yield next(t)
            except StopIteration:
                alive.remove(t)

print(list(run_together(task("A", 2), task("B", 2))))`,
      solution: String.raw`def task(name, steps):
    for i in range(steps):
        yield f"{name}{i + 1}"

def run_together(*tasks):
    alive = list(tasks)
    while alive:
        for t in alive[:]:
            try:
                yield next(t)
            except StopIteration:
                alive.remove(t)

print(list(run_together(task("A", 2), task("B", 2))))`,
      tests: [
        {
          name: "交错结果正确",
          kind: "python",
          code: String.raw`assert list(run_together(task("A", 2), task("B", 2))) == ["A1", "B1", "A2", "B2"]`,
        },
        { name: "输出列表", kind: "stdout", expect: "['A1', 'B1', 'A2', 'B2']" },
      ],
      hints: ["每个任务每次只 `next` 一次。", "用 `alive[:]` 复制列表，避免遍历时删除出错。"],
    },
  ],
};

const lesson28: Lesson = {
  id: "lesson-28",
  slug: "capstone-grade-report",
  order: 28,
  title: "综合项目：成绩分析器 2.0",
  subtitle: "把类、文件、JSON、异常、测试串成一个真项目。",
  emoji: "🏁",
  level: "进阶",
  minutes: 60,
  objectives: [
    "从需求拆出数据结构和函数",
    "解析文本成绩并做统计",
    "输出可复用的 JSON 报告",
    "知道结业后继续学习的方向",
  ],
  sections: [
    {
      heading: "需求：一份成绩单进来，一份报告出去",
      body: "输入是逗号分隔的成绩文本：每行 `姓名,分数`。输出要包含：班级平均分、最高分同学、以及每个人的等级。\n\n先定数据结构：每个学生用字典 `{\"name\": ..., \"score\": ...}`；报告用字典，最后 `json.dumps`。",
      code: String.raw`raw = "小明,88\n小红,95\n小刚,72"
lines = raw.strip().split("\n")
print(lines[0].split(","))`,
      output: "['小明', '88']",
    },
    {
      heading: "拆函数：一步只做一件事",
      body: "`parse_students` 负责解析；`average_score` 负责平均分；`top_student` 负责最高分；`build_report` 组装结果。\n\n每个函数都小、可测试、可复用。出错时用 `ValueError` 说明哪一行不合法。",
      code: String.raw`def parse_students(raw):
    students = []
    for line in raw.strip().split("\n"):
        name, score = line.split(",")
        students.append({"name": name, "score": int(score)})
    return students

students = parse_students("小明,88\n小红,95")
print(students)
print((88 + 95) / 2)`,
      output: "[{'name': '小明', 'score': 88}, {'name': '小红', 'score': 95}]\n91.5",
    },
    {
      heading: "完整报告与结业路线",
      body: "把统计结果组装成字典：`{\"average\": ..., \"top\": ..., \"students\": [...]}`，再用 `json.dumps(..., ensure_ascii=False, indent=2)` 输出。\n\n结业后可以选一个方向深入：数据分析（pandas/matplotlib）、Web（FastAPI/Flask）、自动化（脚本/爬虫）、AI（NumPy/PyTorch）。最重要的不是学完语法，而是持续做真实项目。",
      code: String.raw`import json

students = [
    {"name": "小明", "score": 88},
    {"name": "小红", "score": 95},
]
report = {
    "average": 91.5,
    "top": "小红",
    "count": 2,
}
print(json.dumps(report, ensure_ascii=False))`,
      output: '{"average": 91.5, "top": "小红", "count": 2}',
      tip: "能说清楚「输入、处理、输出」，就已经具备做项目的基本思维。",
    },
    {
      heading: "本课小结",
      body: "- 先定数据和接口，再写实现\n- 小函数、单一职责、可测试\n- 解析要校验，错误要说清楚\n- JSON 适合做报告和跨语言交换\n- 结业不是终点：选方向，做项目，持续复盘",
    },
  ],
  exercises: [
    {
      id: "ex-28-1",
      title: "解析成绩文本",
      prompt:
        "实现 `parse_students(raw)`：把 `\"小明,88\\n小红,95\"` 解析成 `[{\"name\": \"小明\", \"score\": 88}, ...]`。\n\n输出解析结果。",
      starter: String.raw`def parse_students(raw):
    students = []
    # 按行、按逗号拆
    

print(parse_students("小明,88\n小红,95"))`,
      solution: String.raw`def parse_students(raw):
    students = []
    for line in raw.strip().split("\n"):
        name, score = line.split(",")
        students.append({"name": name, "score": int(score)})
    return students

print(parse_students("小明,88\n小红,95"))`,
      tests: [
        {
          name: "解析两条",
          kind: "python",
          code: String.raw`assert parse_students("小明,88\n小红,95") == [{"name": "小明", "score": 88}, {"name": "小红", "score": 95}]`,
        },
        { name: "分数是整数", kind: "python", code: String.raw`assert parse_students("小刚,72")[0]["score"] == 72` },
        { name: "输出列表", kind: "stdout", expect: "[{'name': '小明', 'score': 88}, {'name': '小红', 'score': 95}]" },
      ],
      hints: ["`raw.strip().split(\"\\n\")` 按行拆。", "每行 `line.split(\",\")`，分数 `int()`。"],
    },
    {
      id: "ex-28-2",
      title: "算平均分与最高分",
      prompt:
        "实现 `average_score(students)` 和 `top_student(students)`。\n\n给定两个学生，输出平均分和最高分同学的名字。",
      starter: String.raw`students = [
    {"name": "小明", "score": 88},
    {"name": "小红", "score": 95},
]

def average_score(students):
    # 返回平均分
    pass

def top_student(students):
    # 返回最高分同学的名字
    pass

print(average_score(students))
print(top_student(students))`,
      solution: String.raw`students = [
    {"name": "小明", "score": 88},
    {"name": "小红", "score": 95},
]

def average_score(students):
    return sum(s["score"] for s in students) / len(students)

def top_student(students):
    return max(students, key=lambda s: s["score"])["name"]

print(average_score(students))
print(top_student(students))`,
      tests: [
        { name: "平均分 91.5", kind: "python", code: String.raw`assert average_score(students) == 91.5` },
        { name: "最高分小红", kind: "python", code: String.raw`assert top_student(students) == "小红"` },
        { name: "输出 91.5/小红", kind: "stdout", expect: "91.5\n小红" },
      ],
      hints: ["平均分用生成器求和再除以人数。", "最高分用 `max(..., key=lambda s: s[\"score\"])`。"],
    },
    {
      id: "ex-28-3",
      title: "生成 JSON 报告",
      prompt:
        "实现 `build_report(students)`，返回字典：`count` 人数、`average` 平均分、`top` 最高分名字。\n\n用 `json.dumps(..., ensure_ascii=False)` 输出报告。",
      starter: String.raw`import json

students = [
    {"name": "小明", "score": 88},
    {"name": "小红", "score": 95},
]

def build_report(students):
    # 返回 count/average/top
    pass

report = build_report(students)
print(json.dumps(report, ensure_ascii=False))`,
      solution: String.raw`import json

students = [
    {"name": "小明", "score": 88},
    {"name": "小红", "score": 95},
]

def build_report(students):
    return {
        "count": len(students),
        "average": sum(s["score"] for s in students) / len(students),
        "top": max(students, key=lambda s: s["score"])["name"],
    }

report = build_report(students)
print(json.dumps(report, ensure_ascii=False))`,
      tests: [
        { name: "人数 2", kind: "python", code: String.raw`assert report["count"] == 2` },
        { name: "平均分 91.5", kind: "python", code: String.raw`assert report["average"] == 91.5` },
        { name: "最高分小红", kind: "python", code: String.raw`assert report["top"] == "小红"` },
        { name: "JSON 输出", kind: "stdout", expect: '{"count": 2, "average": 91.5, "top": "小红"}' },
      ],
      hints: ["报告是字典，键固定。", "人数 `len`，平均分 `sum/len`，最高分 `max(key=...)`。"],
    },
  ],
};

export const lessonsAdvancedCore = [lesson23, lesson24, lesson25, lesson26, lesson27, lesson28];
