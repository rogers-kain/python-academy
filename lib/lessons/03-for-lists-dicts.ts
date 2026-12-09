import type { Lesson } from "../types";

const lesson7: Lesson = {
  id: "lesson-07",
  slug: "for-range",
  order: 7,
  title: "for 循环与 range",
  subtitle: "当你知道要重复多少次，for 比 while 更顺手。",
  emoji: "🚀",
  level: "基础",
  minutes: 35,
  objectives: [
    "用 for 遍历列表和字符串",
    "熟练使用 range() 生成数字序列",
    "理解嵌套循环的执行过程",
  ],
  sections: [
    {
      heading: "for：把每个元素拿出来",
      body: "for 循环会自动把序列里的元素一个个取出来，赋值给变量，然后执行循环体。不需要你手动维护下标。\n\n「序列」可以是列表、字符串、range 等。",
      code: String.raw`fruits = ["苹果", "香蕉", "橘子"]
for fruit in fruits:
    print(fruit)`,
      output: "苹果\n香蕉\n橘子",
    },
    {
      heading: "range()：生成一串数字",
      body: "range(开始, 结束, 步长) 生成数字序列，**包含开始，不包含结束**。只写一个参数时，默认从 0 开始。\n\nrange(5) → 0,1,2,3,4\nrange(1, 6) → 1,2,3,4,5\nrange(0, 10, 2) → 0,2,4,6,8",
      code: String.raw`for i in range(3):
    print(i)

for i in range(1, 6):
    print(i, end=" ")`,
      output: "0\n1\n2\n1 2 3 4 5 ",
      tip: "print(..., end=\" \") 可以让多个输出留在同一行，用空格分隔。",
    },
    {
      heading: "遍历字符串",
      body: "字符串也是序列，for 可以逐个取出字符。配合一个计数器，就能统计某些字符出现的次数。",
      code: String.raw`word = "banana"
count = 0
for ch in word:
    if ch == "a":
        count += 1
print(count)`,
      output: "3",
    },
    {
      heading: "嵌套循环：循环里面套循环",
      body: "外层循环每走一步，内层循环都要完整跑一遍。打印图形、处理表格时很常用。\n\n下面打印一个 3 行 4 列的星号方阵：",
      code: String.raw`for row in range(3):
    for col in range(4):
        print("*", end="")
    print()`,
      output: "****\n****\n****",
      tip: "内层用 end=\"\" 让星号连在一起；内层结束后用 print() 换行。",
    },
    {
      heading: "for 里的 break 和 continue",
      body: "和 while 一样：break 结束整个循环，continue 跳过本次。\n\n找东西时用 break 可以省时间——找到就不用继续了。",
      code: String.raw`numbers = [3, 7, 5, 9]
for n in numbers:
    if n % 2 == 0:
        print("第一个偶数是", n)
        break
else:
    print("没有偶数")`,
      output: "没有偶数",
      warn: "for 后面的 else 会在「循环正常结束、没有被 break」时执行。初学阶段了解即可，不必强行使用。",
    },
    {
      heading: "本课小结",
      body: "- for 适合「知道要遍历什么」的场景\n- range 含头不含尾\n- 嵌套循环：外层一次，内层一轮\n- for 里同样可以用 break / continue",
    },
  ],
  exercises: [
    {
      id: "ex-7-1",
      title: "打印 1 到 10",
      prompt: "用 for 循环和 range()，把 1 到 10 每个数字单独打印一行。",
      starter: String.raw`# 用 for 循环打印 1 到 10
`,
      solution: String.raw`for i in range(1, 11):
    print(i)`,
      tests: [
        { name: "输出 1 到 10", kind: "stdout", expect: "1\n2\n3\n4\n5\n6\n7\n8\n9\n10" },
      ],
      hints: ["range 的结束值不包含在内。", "要打印到 10，结束值要写 11。"],
    },
    {
      id: "ex-7-2",
      title: "求 1 到 100 的偶数和",
      prompt: "用 for 循环计算 1 到 100 之间所有偶数的和，存进 `total` 并输出。\n\n正确答案是 2550。",
      starter: String.raw`total = 0

# 在这里写 for 循环
`,
      solution: String.raw`total = 0
for i in range(1, 101):
    if i % 2 == 0:
        total += i
print(total)`,
      tests: [
        { name: "total 是 2550", kind: "python", code: String.raw`assert total == 2550` },
        { name: "输出 2550", kind: "stdout", expect: "2550" },
      ],
      hints: ["range(1, 101) 会生成 1 到 100。", "用 if i % 2 == 0 筛出偶数。"],
    },
    {
      id: "ex-7-3",
      title: "打印星号方阵",
      prompt: "用嵌套循环打印一个 3 行 5 列的星号方阵，每行 5 个星号：\n\n*****\n*****\n*****",
      starter: String.raw`# 3 行 5 列
`,
      solution: String.raw`for row in range(3):
    for col in range(5):
        print("*", end="")
    print()`,
      tests: [
        { name: "方阵输出正确", kind: "stdout", expect: "*****\n*****\n*****" },
      ],
      hints: ["外层循环控制行数（3 次）。", "内层循环控制每行的星号数（5 次），用 end=\"\" 不换行。", "内层结束后用 print() 换行。"],
    },
    {
      id: "ex-7-4",
      title: "统计字母 a",
      prompt: "用 for 循环统计字符串 `text = \"banana\"` 中字母 `a` 出现的次数，存进 `count` 并输出。",
      starter: String.raw`text = "banana"
count = 0

# 遍历并统计
`,
      solution: String.raw`text = "banana"
count = 0
for ch in text:
    if ch == "a":
        count += 1
print(count)`,
      tests: [
        { name: "count 是 3", kind: "python", code: String.raw`assert count == 3` },
        { name: "输出 3", kind: "stdout", expect: "3" },
      ],
      hints: ["for ch in text 会逐个取出字符。", "每遇到 a，就让 count 加 1。"],
    },
  ],
};

const lesson8: Lesson = {
  id: "lesson-08",
  slug: "lists",
  order: 8,
  title: "列表：把一堆数据排好队",
  subtitle: "增删改查、排序、切片，一个都不少。",
  emoji: "📋",
  level: "基础",
  minutes: 40,
  objectives: [
    "创建和访问列表",
    "用 append / remove / pop 修改列表",
    "用 len / sum / max / sort 做统计与排序",
  ],
  sections: [
    {
      heading: "列表是一排带编号的格子",
      body: "列表用方括号 [] 表示，元素之间用逗号分隔。里面的元素可以是字符串、数字，甚至另一个列表。\n\n下标从 0 开始，-1 表示最后一个。",
      code: String.raw`fruits = ["苹果", "香蕉", "橘子"]
print(fruits[0])
print(fruits[-1])
print(len(fruits))`,
      output: "苹果\n橘子\n3",
    },
    {
      heading: "切片：一次取一段",
      body: "列表切片的写法和字符串完全一样：[开始:结束:步长]，含头不含尾。\n\n切片会生成一个新列表，原列表不受影响。",
      code: String.raw`nums = [10, 20, 30, 40, 50]
print(nums[1:3])
print(nums[:2])
print(nums[-2:])
print(nums[::2])`,
      output: "[20, 30]\n[10, 20]\n[40, 50]\n[10, 30, 50]",
    },
    {
      heading: "增删改：列表是可变的",
      body: "- append(x)：在末尾追加\n- insert(位置, x)：在指定位置插入\n- remove(x)：删除第一个值为 x 的元素\n- pop()：删除并返回最后一个元素，pop(下标) 删除指定位置\n- 列表[下标] = 新值：直接修改\n\n这和字符串不同：列表可以原地修改。",
      code: String.raw`queue = ["小明", "小红"]
queue.append("小刚")
queue.insert(1, "小美")
print(queue)
queue.remove("小明")
last = queue.pop()
print(queue)
print(last)`,
      output: "['小明', '小美', '小红', '小刚']\n['小美', '小红']\n小刚",
    },
    {
      heading: "统计与排序",
      body: "len() 求长度，sum() 求和，max() / min() 求最大最小，sorted() 返回排序后的新列表，list.sort() 原地排序。\n\nreverse=True 可以倒序。",
      code: String.raw`scores = [88, 92, 75, 60]
print(sum(scores))
print(max(scores))
print(sorted(scores))
print(sorted(scores, reverse=True))`,
      output: "315\n92\n[60, 75, 88, 92]\n[92, 88, 75, 60]",
      warn: "sorted(scores) 不会改变 scores；scores.sort() 才会原地改。",
    },
    {
      heading: "判断元素在不在",
      body: "用 in 判断元素是否在列表里，返回 True / False。\n\n注意：in 对列表是逐个比较，元素多时速度会慢；初学阶段不用纠结性能。",
      code: String.raw`fruits = ["苹果", "香蕉"]
print("香蕉" in fruits)
print("西瓜" in fruits)`,
      output: "True\nFalse",
    },
    {
      heading: "本课小结",
      body: "- 列表有序、可变、元素可重复\n- 下标从 0 开始，切片含头不含尾\n- append / insert / remove / pop 是高频操作\n- sum / max / min / sorted 让统计变简单",
    },
  ],
  exercises: [
    {
      id: "ex-8-1",
      title: "整理购物清单",
      prompt: "从一个空列表 `cart` 开始，依次用 append 加入 `牛奶`、`面包`、`鸡蛋`。\n\n最后输出列表和它的长度。",
      starter: String.raw`cart = []

# 依次加入三样东西
`,
      solution: String.raw`cart = []
cart.append("牛奶")
cart.append("面包")
cart.append("鸡蛋")
print(cart)
print(len(cart))`,
      tests: [
        {
          name: "清单内容正确",
          kind: "python",
          code: String.raw`assert cart == ["牛奶", "面包", "鸡蛋"]`,
        },
        { name: "输出长度 3", kind: "python", code: String.raw`assert len(cart) == 3` },
      ],
      hints: ["append 每次在末尾加一个元素。", "长度用 len(cart) 获取。"],
    },
    {
      id: "ex-8-2",
      title: "成绩小统计",
      prompt: "已知成绩列表 `scores = [88, 92, 75, 60]`。请计算：\n\n- 总分存进 `total`\n- 平均分存进 `average`\n- 最高分存进 `highest`\n\n并分别输出。",
      starter: String.raw`scores = [88, 92, 75, 60]

total = 
average = 
highest = 

print(total)
print(average)
print(highest)`,
      solution: String.raw`scores = [88, 92, 75, 60]
total = sum(scores)
average = total / len(scores)
highest = max(scores)
print(total)
print(average)
print(highest)`,
      tests: [
        { name: "总分 315", kind: "python", code: String.raw`assert total == 315` },
        { name: "平均分 78.75", kind: "python", code: String.raw`assert abs(average - 78.75) < 1e-9` },
        { name: "最高分 92", kind: "python", code: String.raw`assert highest == 92` },
      ],
      hints: ["sum(scores) 求和。", "平均分 = 总分 / 人数。", "max(scores) 求最大值。"],
    },
    {
      id: "ex-8-3",
      title: "切片取数",
      prompt: "已知 `numbers = [10, 20, 30, 40, 50]`。\n\n- 取出前三个元素存进 `first_three`\n- 取出最后两个元素存进 `last_two`\n- 把整个列表反转存进 `reversed_all`\n\n分别输出。",
      starter: String.raw`numbers = [10, 20, 30, 40, 50]

first_three = 
last_two = 
reversed_all = 

print(first_three)
print(last_two)
print(reversed_all)`,
      solution: String.raw`numbers = [10, 20, 30, 40, 50]
first_three = numbers[:3]
last_two = numbers[-2:]
reversed_all = numbers[::-1]
print(first_three)
print(last_two)
print(reversed_all)`,
      tests: [
        { name: "前三个正确", kind: "python", code: String.raw`assert first_three == [10, 20, 30]` },
        { name: "最后两个正确", kind: "python", code: String.raw`assert last_two == [40, 50]` },
        { name: "反转正确", kind: "python", code: String.raw`assert reversed_all == [50, 40, 30, 20, 10]` },
      ],
      hints: ["前三个：numbers[:3]。", "最后两个：numbers[-2:]。", "反转：numbers[::-1]。"],
    },
    {
      id: "ex-8-4",
      title: "给成绩排个序",
      prompt: "已知 `nums = [5, 2, 9, 1, 7]`。\n\n请把从小到大排序的结果存进 `ascending`，从大到小的结果存进 `descending`，并分别输出。",
      starter: String.raw`nums = [5, 2, 9, 1, 7]

ascending = 
descending = 

print(ascending)
print(descending)`,
      solution: String.raw`nums = [5, 2, 9, 1, 7]
ascending = sorted(nums)
descending = sorted(nums, reverse=True)
print(ascending)
print(descending)`,
      tests: [
        { name: "升序正确", kind: "python", code: String.raw`assert ascending == [1, 2, 5, 7, 9]` },
        { name: "降序正确", kind: "python", code: String.raw`assert descending == [9, 7, 5, 2, 1]` },
      ],
      hints: ["sorted(nums) 返回新列表。", "加 reverse=True 变成从大到小。"],
    },
  ],
};

const lesson9: Lesson = {
  id: "lesson-09",
  slug: "dicts",
  order: 9,
  title: "字典：用名字查数据",
  subtitle: "键值对、增删改查，以及超实用的词频统计。",
  emoji: "🗂️",
  level: "基础",
  minutes: 40,
  objectives: [
    "创建字典并用键访问值",
    "用 get 安全取值，增删改键值对",
    "用字典做计数和结构化数据",
  ],
  sections: [
    {
      heading: "字典是「键 → 值」的查找表",
      body: "列表用数字下标找元素，字典用**键**找值。键通常是字符串或数字，值可以是任何类型。\n\n字典用大括号 {} 表示，键和值之间用冒号，多个键值对用逗号分隔。",
      code: String.raw`student = {
    "name": "小明",
    "age": 18,
    "city": "上海"
}
print(student["name"])
print(student["age"])`,
      output: "小明\n18",
    },
    {
      heading: "get()：取不到也不报错",
      body: "用 字典[键] 取值时，如果键不存在会报 KeyError。get(键, 默认值) 更安全：键不存在时返回默认值。",
      code: String.raw`student = {"name": "小明"}
print(student.get("age"))
print(student.get("age", 0))
print(student["age"])`,
      output: "None\n0\nKeyError: 'age'",
      warn: "最后一行会报错，这里只是演示区别。实际写代码时，不确定键在不在就用 get。",
    },
    {
      heading: "增、改、删",
      body: "- 字典[新键] = 值：新增\n- 字典[已有键] = 新值：修改\n- del 字典[键]：删除\n- 键 in 字典：判断键是否存在\n\n字典的键不能重复，后赋的值会覆盖先前的值。",
      code: String.raw`user = {"name": "Ada"}
user["age"] = 36
user["name"] = "Grace"
print(user)
del user["age"]
print(user)
print("name" in user)`,
      output: "{'name': 'Grace', 'age': 36}\n{'name': 'Grace'}\nTrue",
    },
    {
      heading: "遍历字典",
      body: "直接 for x in 字典 拿到的是键。想要键和值一起拿，用 .items()。\n\n顺序问题：Python 3.7+ 的字典会保持插入顺序。",
      code: String.raw`prices = {"苹果": 5, "香蕉": 3}
for name in prices:
    print(name)

for name, price in prices.items():
    print(name, price)`,
      output: "苹果\n香蕉\n苹果 5\n香蕉 3",
    },
    {
      heading: "用字典计数",
      body: "这是字典最实用的套路之一：遍历一串数据，用「元素」当键，出现次数当值。\n\ncounts[word] = counts.get(word, 0) + 1 的意思是：取当前计数（没有就当 0），加 1，再存回去。",
      code: String.raw`words = ["apple", "banana", "apple"]
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)`,
      output: "{'apple': 2, 'banana': 1}",
    },
    {
      heading: "本课小结",
      body: "- 字典用键查值，查找速度快\n- get(键, 默认值) 避免 KeyError\n- 键值对可以增删改\n- .items() 同时遍历键和值\n- 字典计数模板要背下来",
    },
  ],
  exercises: [
    {
      id: "ex-9-1",
      title: "制作学生档案",
      prompt: "创建一个字典 `student`，包含：\n\n- name: 小明\n- age: 18\n- city: 上海\n\n然后输出姓名和城市。",
      starter: String.raw`student = {
    # 在这里填写
}

print(student["name"])
print(student["city"])`,
      solution: String.raw`student = {
    "name": "小明",
    "age": 18,
    "city": "上海"
}
print(student["name"])
print(student["city"])`,
      tests: [
        { name: "姓名正确", kind: "python", code: String.raw`assert student["name"] == "小明"` },
        { name: "年龄正确", kind: "python", code: String.raw`assert student["age"] == 18` },
        { name: "城市正确", kind: "python", code: String.raw`assert student["city"] == "上海"` },
        { name: "输出姓名和城市", kind: "stdout", expect: "小明\n上海" },
      ],
      hints: ["键要加引号，值按类型写。", "每对键值之间用逗号分隔。"],
    },
    {
      id: "ex-9-2",
      title: "统计单词出现次数",
      prompt: "给定单词列表 `words = [\"apple\", \"banana\", \"apple\", \"cherry\", \"apple\"]`。\n\n请用字典统计每个单词出现次数，存进 `counts`，并输出 `counts[\"apple\"]` 的结果。",
      starter: String.raw`words = ["apple", "banana", "apple", "cherry", "apple"]
counts = {}

# 遍历统计
`,
      solution: String.raw`words = ["apple", "banana", "apple", "cherry", "apple"]
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts["apple"])`,
      tests: [
        { name: "apple 出现 3 次", kind: "python", code: String.raw`assert counts["apple"] == 3` },
        { name: "banana 出现 1 次", kind: "python", code: String.raw`assert counts["banana"] == 1` },
        { name: "输出 3", kind: "stdout", expect: "3" },
      ],
      hints: [
        "用 counts.get(w, 0) 取当前计数，没有就返回 0。",
        "记得把加 1 后的结果存回 counts[w]。",
      ],
    },
    {
      id: "ex-9-3",
      title: "查价格，找不到就返回 0",
      prompt: "价格表 `prices = {\"苹果\": 5, \"香蕉\": 3}`。\n\n请查询 `item = \"西瓜\"` 的价格，存进 `price`。如果字典里没有，就用 0 代替，并输出。",
      starter: String.raw`prices = {"苹果": 5, "香蕉": 3}
item = "西瓜"

price = 

print(price)`,
      solution: String.raw`prices = {"苹果": 5, "香蕉": 3}
item = "西瓜"
price = prices.get(item, 0)
print(price)`,
      tests: [
        { name: "price 是 0", kind: "python", code: String.raw`assert price == 0` },
        { name: "输出 0", kind: "stdout", expect: "0" },
      ],
      hints: ["用 get(item, 0) 设置默认值。", "直接 prices[item] 会报 KeyError。"],
    },
    {
      id: "ex-9-4",
      title: "更新库存",
      prompt: "库存字典 `stock = {\"苹果\": 10, \"香蕉\": 5}`。\n\n请完成：\n\n- 苹果数量加 3\n- 新增 `橘子`，数量 8\n- 删除 `香蕉`\n\n最后输出整个字典。",
      starter: String.raw`stock = {"苹果": 10, "香蕉": 5}

# 修改、新增、删除
`,
      solution: String.raw`stock = {"苹果": 10, "香蕉": 5}
stock["苹果"] += 3
stock["橘子"] = 8
del stock["香蕉"]
print(stock)`,
      tests: [
        { name: "苹果 13", kind: "python", code: String.raw`assert stock["苹果"] == 13` },
        { name: "橘子 8", kind: "python", code: String.raw`assert stock["橘子"] == 8` },
        { name: "香蕉已删除", kind: "python", code: String.raw`assert "香蕉" not in stock` },
      ],
      hints: ["stock[\"苹果\"] += 3 可以原地加 3。", "新增直接赋值：stock[\"橘子\"] = 8。", "删除用 del stock[\"香蕉\"]。"],
    },
  ],
};

export const lessonsData = [lesson7, lesson8, lesson9];
