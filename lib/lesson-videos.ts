export type LessonVideo = {
  bvid: string;
  url: string;
  title: string;
  author: string;
  duration: string;
};

// 外链视频，来自 B 站；本站不托管视频文件。
export const lessonVideos: Record<string, LessonVideo[]> = {
  "lesson-01": [
    {
      bvid: "BV1Tb411f7DL",
      url: "https://www.bilibili.com/video/BV1Tb411f7DL/",
      title: "Python输出函数print()详解",
      author: "宇宙机毕业生",
      duration: "11:57",
    },
  ],
  "lesson-02": [
    {
      bvid: "BV1qy4y1o7d6",
      url: "https://www.bilibili.com/video/BV1qy4y1o7d6/",
      title: "python基础知识三：输入函数 input 及 输出函数print",
      author: "Python纤",
      duration: "19:27",
    },
  ],
  "lesson-03": [
    {
      bvid: "BV1gq4y1k718",
      url: "https://www.bilibili.com/video/BV1gq4y1k718/",
      title: "[10] Python数学运算 | 用代码秒杀计算器",
      author: "林粒粒呀",
      duration: "8:03",
    },
  ],
  "lesson-04": [
    {
      bvid: "BV1u69VYaELZ",
      url: "https://www.bilibili.com/video/BV1u69VYaELZ/",
      title: "python新手小白课-003-字符串",
      author: "水哥澎湃",
      duration: "21:42",
    },
  ],
  "lesson-05": [
    {
      bvid: "BV1tR4y1H79E",
      url: "https://www.bilibili.com/video/BV1tR4y1H79E/",
      title: "Python if 条件判断（一）",
      author: "快乐的代码蛋",
      duration: "4:23",
    },
  ],
  "lesson-06": [
    {
      bvid: "BV1ANMgzuEyk",
      url: "https://www.bilibili.com/video/BV1ANMgzuEyk/",
      title: "3 步拆解 while 循环三要素，彻底掌握 Python 循环逻辑",
      author: "水哥澎湃",
      duration: "12:34",
    },
  ],
  "lesson-07": [
    {
      bvid: "BV18V4y1a7gT",
      url: "https://www.bilibili.com/video/BV18V4y1a7gT/",
      title: "【Python教学】for循环(二)之range()函数的用法",
      author: "莫西西干",
      duration: "12:30",
    },
  ],
  "lesson-08": [
    {
      bvid: "BV1NX4y1K75G",
      url: "https://www.bilibili.com/video/BV1NX4y1K75G/",
      title: "Python基础语法：列表",
      author: "周周学Python",
      duration: "25:32",
    },
  ],
  "lesson-09": [
    {
      bvid: "BV1Av7DzVEse",
      url: "https://www.bilibili.com/video/BV1Av7DzVEse/",
      title: "12 分钟视频精华：Python 字典定义、取值与优雅错误处理技巧",
      author: "水哥澎湃",
      duration: "12:17",
    },
  ],
  "lesson-10": [
    {
      bvid: "BV1FoyEBAE8j",
      url: "https://www.bilibili.com/video/BV1FoyEBAE8j/",
      title: "18Python的函数",
      author: "用户xsuidjsjkn",
      duration: "9:06",
    },
  ],
  "lesson-11": [
    {
      bvid: "BV1wVAAekEG5",
      url: "https://www.bilibili.com/video/BV1wVAAekEG5/",
      title: "Python新手推荐：10个简单实战项目, 轻松证明自己（Python五分钟）",
      author: "赛博红兔CyberHongTu",
      duration: "5:53",
    },
  ],
  "lesson-12": [
    {
      bvid: "BV1Xf4y1j7Np",
      url: "https://www.bilibili.com/video/BV1Xf4y1j7Np/",
      title: "Python学习路线一条龙，保姆级教程，自学编程不迷茫！",
      author: "Jack-Cui",
      duration: "7:37",
    },
  ],
  "lesson-13": [
    {
      bvid: "BV18x4y1b7kf",
      url: "https://www.bilibili.com/video/BV18x4y1b7kf/",
      title: "2-5四分钟搞懂python的f-string",
      author: "程序员陈雷雷",
      duration: "4:35",
    },
  ],
  "lesson-14": [
    {
      bvid: "BV1Mv411e7HN",
      url: "https://www.bilibili.com/video/BV1Mv411e7HN/",
      title: "Python基础语法：元组",
      author: "周周学Python",
      duration: "10:18",
    },
    {
      bvid: "BV1Ly4y1275P",
      url: "https://www.bilibili.com/video/BV1Ly4y1275P/",
      title: "Python基础语法：集合",
      author: "周周学Python",
      duration: "10:31",
    },
    {
      bvid: "BV1b54y117KG",
      url: "https://www.bilibili.com/video/BV1b54y117KG/",
      title: "Python基本语法：列表推导式",
      author: "周周学Python",
      duration: "12:42",
    },
  ],
  "lesson-15": [
    {
      bvid: "BV1pW411P7pr",
      url: "https://www.bilibili.com/video/BV1pW411P7pr/",
      title: "Python小技巧：lambda表达式",
      author: "正月点灯笼",
      duration: "14:21",
    },
  ],
  "lesson-16": [
    {
      bvid: "BV1WQtmzcEn9",
      url: "https://www.bilibili.com/video/BV1WQtmzcEn9/",
      title: "7 分钟搞懂 Python 对象和类！零基础也能秒会🔥",
      author: "水哥澎湃",
      duration: "16:56",
    },
  ],
  "lesson-17": [
    {
      bvid: "BV1ha411g79T",
      url: "https://www.bilibili.com/video/BV1ha411g79T/",
      title: "[31] Python文件操作 | 会读文件，程序便有了眼睛",
      author: "林粒粒呀",
      duration: "9:43",
    },
    {
      bvid: "BV1p2ZWBHEqQ",
      url: "https://www.bilibili.com/video/BV1p2ZWBHEqQ/",
      title: "【Python 零基础】JSON 的基础使用与文件数据交互",
      author: "水哥澎湃",
      duration: "13:43",
    },
    {
      bvid: "BV1sV4y1f7V1",
      url: "https://www.bilibili.com/video/BV1sV4y1f7V1/",
      title: "【CSV文件】Python使用CSV文件(新手教程)",
      author: "小枫Geek",
      duration: "4:45",
    },
  ],
  "lesson-18": [
    {
      bvid: "BV1XPzTBuE9z",
      url: "https://www.bilibili.com/video/BV1XPzTBuE9z/",
      title: "Python 异常处理核心！raise 和 try-except 保姆级教程",
      author: "水哥澎湃",
      duration: "14:42",
    },
  ],
  "lesson-19": [
    {
      bvid: "BV1BT4y1P7nn",
      url: "https://www.bilibili.com/video/BV1BT4y1P7nn/",
      title: "15分钟彻底搞懂迭代器、可迭代对象、生成器【python迭代器】",
      author: "武沛齐讲技术",
      duration: "19:25",
    },
  ],
  "lesson-20": [
    {
      bvid: "BV12ukRYCEz9",
      url: "https://www.bilibili.com/video/BV12ukRYCEz9/",
      title: "30分钟搞定Python装饰器",
      author: "死磕源代码",
      duration: "19:24",
    },
  ],
  "lesson-21": [
    {
      bvid: "BV1jP1LYxEoo",
      url: "https://www.bilibili.com/video/BV1jP1LYxEoo/",
      title: "01.python标准库",
      author: "小冯努力学习学习",
      duration: "10:39",
    },
  ],
  "lesson-22": [
    {
      bvid: "BV1da4y1p7iZ",
      url: "https://www.bilibili.com/video/BV1da4y1p7iZ/",
      title: "10分钟快速掌握正则表达式",
      author: "Ross-Ning",
      duration: "10:36",
    },
  ],
  "lesson-23": [
    {
      bvid: "BV1Hu41127my",
      url: "https://www.bilibili.com/video/BV1Hu41127my/",
      title: "Python类——继承和多态",
      author: "快乐的代码蛋",
      duration: "5:34",
    },
  ],
  "lesson-24": [
    {
      bvid: "BV149Mj6SEdT",
      url: "https://www.bilibili.com/video/BV149Mj6SEdT/",
      title: "【2026最新版】1小时速通Python数据结构，全程干货无废话！看完这一篇就够了，小白也能轻松上手，学完就能用！Python入门_Python基础",
      author: "Python入门与进阶",
      duration: "43:35",
    },
  ],
  "lesson-25": [
    {
      bvid: "BV1pp4y1m7aQ",
      url: "https://www.bilibili.com/video/BV1pp4y1m7aQ/",
      title: "手把手教你Python单元测试（和我一起玩Python）",
      author: "赛博红兔CyberHongTu",
      duration: "20:09",
    },
  ],
  "lesson-26": [
    {
      bvid: "BV1sW81zbEkD",
      url: "https://www.bilibili.com/video/BV1sW81zbEkD/",
      title: "为什么越来越多Python项目都在写类型注解？",
      author: "Hucci写代码",
      duration: "11:15",
    },
  ],
  "lesson-27": [
    {
      bvid: "BV1MPnBzoEkY",
      url: "https://www.bilibili.com/video/BV1MPnBzoEkY/",
      title: "81集Python的async/await详解",
      author: "小柯聊AI",
      duration: "11:46",
    },
  ],
  "lesson-28": [
    {
      bvid: "BV1Hf7bz7E1k",
      url: "https://www.bilibili.com/video/BV1Hf7bz7E1k/",
      title: "基于Python的学生成绩分析系统_Python学生成绩分析系统_Python毕设_Python案例_Python实战_",
      author: "暮暮发光时时时",
      duration: "3:28",
    },
  ],
  "lesson-29": [
    {
      bvid: "BV1KS4y1V7AJ",
      url: "https://www.bilibili.com/video/BV1KS4y1V7AJ/",
      title: "Python超市销售数据分析",
      author: "轻蜂游戏加速器口令",
      duration: "50:40",
    },
  ],
  "lesson-30": [
    {
      bvid: "BV1gM7HzuEEJ",
      url: "https://www.bilibili.com/video/BV1gM7HzuEEJ/",
      title: "Python 别再打印了，赶紧学完日志模块，调试的好帮手",
      author: "努力啊小白",
      duration: "14:37",
    },
  ],
  "lesson-31": [
    {
      bvid: "BV1uNrzYMECi",
      url: "https://www.bilibili.com/video/BV1uNrzYMECi/",
      title: "项目【简易】待办事项程序_ToDo List",
      author: "胡说后期",
      duration: "48:22",
    },
  ],
  "lesson-32": [
    {
      bvid: "BV16Q4y1y773",
      url: "https://www.bilibili.com/video/BV16Q4y1y773/",
      title: "从零开始，用Python编辑一个文字游戏？！丨v1.0.2",
      author: "mira捌叁-83",
      duration: "7:59",
    },
  ],
  "lesson-33": [
    {
      bvid: "BV1uGUhBxETK",
      url: "https://www.bilibili.com/video/BV1uGUhBxETK/",
      title: "【快速上手FastAPI，开发电影推荐项目】1.创建开发环境，编写第1个FastAPI程序 | python web | FastAPI | VUE | 大熊课",
      author: "大熊课堂",
      duration: "12:53",
    },
  ],
};

export function getLessonVideos(lessonId: string): LessonVideo[] {
  return lessonVideos[lessonId] ?? [];
}