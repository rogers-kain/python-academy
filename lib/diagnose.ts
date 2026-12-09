export interface Diagnosis {
  type: string;
  line?: number;
  title: string;
  message: string;
  hints: string[];
  tone: "error" | "warn";
}

const ERROR_TITLES: Record<string, string> = {
  SyntaxError: "语法写错啦",
  IndentationError: "缩进不对",
  TabError: "混用了 Tab 和空格",
  NameError: "这个名字 Python 不认识",
  TypeError: "类型对不上",
  ZeroDivisionError: "不能除以 0",
  IndexError: "下标超出范围",
  KeyError: "字典里没有这个键",
  ValueError: "值的格式不对",
  AttributeError: "这个对象没有这个功能",
  EOFError: "程序在等输入",
  RuntimeError: "程序运行时出了点问题",
  ModuleNotFoundError: "找不到这个模块",
  RecursionError: "递归太深了",
  UnboundLocalError: "函数里的变量还没赋值",
};

const ERROR_HINTS: Record<string, string[]> = {
  SyntaxError: [
    "检查这一行是不是漏了冒号 :、括号 () 或引号。",
    "Python 的 print、if、for、def 后面通常要跟一对括号或一个冒号。",
    "报错行不一定是真正写错的行，先看它上一行。",
  ],
  IndentationError: [
    "Python 靠缩进划分代码块。if、for、while、def 下面一行要统一缩进 4 个空格。",
    "同一个代码块里不要一会儿 2 个空格、一会儿 4 个空格。",
  ],
  TabError: ["把 Tab 全部换成 4 个空格，再运行一次。"],
  NameError: [
    "检查变量名是不是拼错了，大小写也要一致。",
    "如果是要输出一段文字，记得给它加引号，比如 \"你好\"。",
    "变量必须先赋值，后面才能使用。",
  ],
  TypeError: [
    "字符串和数字不能直接相加，先用 str() 或 int() 转换。",
    "检查函数参数的数量和类型是否匹配。",
  ],
  ZeroDivisionError: ["除法 /、整除 //、取余 % 的右边都不能是 0。"],
  IndexError: [
    "下标从 0 开始。长度为 3 的列表，合法下标是 0、1、2。",
    "访问前可以先 print(len(列表)) 看看长度。",
  ],
  KeyError: ["检查键名是否拼对；用 字典.get(键) 可以避免报错。"],
  ValueError: [
    "int() 只能转换看起来像整数的字符串，比如 \"123\"，不能转换 \"abc\"。",
    "输入内容后先用 .strip() 去掉多余空格。",
  ],
  AttributeError: [
    "检查方法名拼写，比如列表追加是 append 不是 add。",
    "不同类型有不同的方法，字符串没有 append。",
  ],
  EOFError: ["本站练习不支持 input() 交互，用变量代替输入内容来练习吧。"],
  ModuleNotFoundError: ["检查模块名拼写；本站只内置了 Python 标准库。"],
};

function shortMessage(raw: string) {
  const lines = raw.trim().split(/\r?\n/);
  return lines[lines.length - 1] || raw;
}

export function diagnose(error: string | undefined, fallbackLine?: number): Diagnosis | null {
  if (!error) return null;

  const match = error.match(/([A-Za-z_]*(?:Error|Exception))\s*:\s*([\s\S]*)/);
  const type = match?.[1] || "Error";
  const message = shortMessage(match?.[2] || error);
  const lineMatch = error.match(/line (\d+)/);
  // 运行器返回的 line 已经定位到用户代码；traceback 文本里前面的行号属于执行包装层，不能优先用。
  const line = fallbackLine ?? (lineMatch ? Number(lineMatch[1]) : undefined);

  const hints = [...(ERROR_HINTS[type] || [])];
  const lower = message.toLowerCase();
  let title = ERROR_TITLES[type] || "代码运行时出了点问题";

  if (type === "RuntimeError" && /运行输入/.test(message)) {
    title = "还缺运行输入";
    hints.length = 0;
    hints.push(
      "这段代码用了 input()，它需要你在编辑器下方「运行输入」里填值。",
      "每行填一个值，会按顺序传给每一次 input()。比如代码里问名字，就填：小葵。",
      "填完再点「运行代码」，就不用改代码。",
    );
  }

  if (type === "NameError") {
    const name = message.match(/name '([^']+)' is not defined/)?.[1];
    if (name) hints.unshift(`Python 不认识「${name}」：它既不是变量，也不是加引号的字符串。`);
  }
  if (type === "SyntaxError" && /was never closed|unexpected EOF/.test(lower)) {
    hints.unshift("有括号或引号没有成对闭合，从这行往前找找。");
  }
  if (type === "TypeError" && /concatenate/.test(lower)) {
    hints.unshift("你在把字符串和数字拼在一起，用 f-string 或 str(number) 转换一下。");
  }
  if (type === "ValueError" && /invalid literal for int/.test(lower)) {
    hints.unshift("int() 收到了非数字内容，检查输入或字符串内容。");
  }

  return {
    type,
    line,
    title,
    message,
    hints: hints.length ? hints : ["从报错的最后一行开始读，找到行号，再对照这一行的括号、引号、缩进和变量名。"],
    tone: "error",
  };
}
