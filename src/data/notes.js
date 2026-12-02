export const NOTES = [
  {
    id: "io",
    weeks: ["1"],
    title: "竞赛 C++：读写、类型和几个必踩的坑",
    summary: "cin/cout、整型溢出、负数取模、整数除法。第 1 周每天都会碰到。",
    blocks: [
      { type: "p", text: "比赛代码和课堂作业的差别不大，但有几处写法会直接 WA 或 TLE。这一页只记会反复用到的几条。先自己写当天的题，输出不对再回来对。" },
      { type: "h", text: "读写" },
      { type: "ul", items: [
        "用 `cin` / `cout` 即可。换行写 `'\\n'`，少用 `endl`，因为 `endl` 会刷新缓冲区。",
        "输入行数不大时，什么都不用加速。n 到 10^5 以上、又读了很多个数，仍然 TLE，再打开下面两行。",
        "打开之后不要再混用 `scanf` / `printf`。",
        "`#include <bits/stdc++.h>` 不是标准头文件。本地编译器没有它时，按需要 include。考试编译器以当场说明为准。",
      ] },
      { type: "code", expect: "ok\n", code: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cout << "ok\\n";
}
` },
      { type: "p", text: "`sync_with_stdio(false)` 让 C++ 流不再和 C 的 stdio 同步，`cin` 才能好好缓冲。`cin.tie(nullptr)` 表示读之前不必先刷新 `cout`。上面这个小程序只是确认两行能编译，运行后应输出 `ok`。" },
      { type: "h", text: "int 先溢出，再赋给 long long 也来不及" },
      { type: "p", text: "`int` 大约到 2×10^9。两个接近上限的 `int` 相加，溢出发生在加法那一步。写成 `long long s = a + b` 仍然是错的，因为 `a + b` 已经按 int 算完了。" },
      { type: "code", expect: "2\n4000000000\n", code: `#include <iostream>
using namespace std;

long long nonneg_mod(long long a, long long m) {
    return (a % m + m) % m;
}

int main() {
    int a = 2000000000;
    int b = 2000000000;
    long long sum = 1LL * a + b;
    cout << nonneg_mod(-7, 3) << "\\n";
    cout << sum << "\\n";
}
` },
      { type: "p", text: "`1LL * a` 先把 `a` 变成 `long long`，后面的加法就在 64 位里进行。运行后第二行应是 `4000000000`。求和、乘积、下标相乘，只要可能超过 2×10^9，就用 `long long`。" },
      { type: "h", text: "负数取模为什么要写成 (a % m + m) % m" },
      { type: "p", text: "从 C++11 起，整数除法向 0 取整，所以余数会带上被除数的符号。`-7 / 3` 得 `-2`，`-7 % 3` 得 `-1`，因为 `-7 = (-2) * 3 + (-1)`。很多题要的是非负余数：`-7` 和 `3` 的非负余数是 `2`，因为 `-7 = (-3) * 3 + 2`。" },
      { type: "p", text: "`(a % m + m) % m` 的意思是：如果余数已经是非负的，加上 `m` 再模一次，结果不变；如果余数是负的，加上 `m` 就把它抬回 `[0, m)`。这里的 `m` 必须是正数。上面程序的第一行输出就是这个例子，应看到 `2`。" },
      { type: "h", text: "另外三个每天都会遇到的点" },
      { type: "ul", items: [
        "整数除法 `5 / 2` 是 `2`，不是 `2.5`。要小数就写成 `5 / 2.0`，或先把操作数转成 `double`。",
        "`double` 不要用 `==` 比较。改成绝对值小于 `1e-8` 这一类写法，阈值按题面精度定。",
        "循环变量和数组下标用 `int` 通常够。一旦用 `i * i` 判断上界，写成 `1LL * i * i`，避免 `i` 接近 5×10^4 时相乘溢出。",
      ] },
      { type: "callout", tone: "info", title: "第 1 周怎么用", text: "D7 要能说出什么时候用 `int`、`long long`、`double`。`int` 够用就不要全换成 `long long`，但求和与计数的上限要先看一眼。" },
    ],
  },
  {
    id: "array",
    weeks: ["2"],
    title: "数组、计数和字符串",
    summary: "下标、计数数组、string 和读整行。第 2 周的 CSP 第一题主要靠这些。",
    blocks: [
      { type: "h", text: "下标先约定好" },
      { type: "p", text: "题面如果说编号从 1 到 n，数组就开 `n + 1`，下标 `1..n` 空着不用 0，能少写很多 `-1`。如果用 `vector`，`vector<int> a(n + 1)`。" },
      { type: "ul", items: [
        "循环写成 `for (int i = 1; i <= n; i++)` 时，合法下标最大是 `n`，不是 `n + 1`。",
        "`a[i]` 和 `a[i - 1]` 同时出现时，确认 `i` 的起点不会读到 0 号以外。",
        "值域很小（比如 0 到 1000，或字符）时，用一个计数数组比排序更快，也更好写。",
      ] },
      { type: "h", text: "计数数组" },
      { type: "p", text: "「出现次数最多」「把每个数出现了几次记下来」都是同一件事：`cnt[x]++`。x 必须落在数组范围内。如果 x 可以是负数，先加上一个偏移，或者改用第 3 周的 `map`。" },
      { type: "p", text: "标记数组是计数的特例：走过的位置记 1。校门外的树、网格里「这个格子有没有被涂过」，都是标记。先问自己：标记的是下标，还是数值本身。" },
      { type: "h", text: "字符串" },
      { type: "ul", items: [
        "单个字符用 `char`，一段文本用 `std::string`。`s.size()` 的类型是无符号的，`s` 为空时 `s.size() - 1` 会变成一个很大的数。先判断空串。",
        "大小写相差 `'a' - 'A'`，也就是 32。只对字母做转换，数字和空格不要一起改。",
        "`cin >> s` 读到空白就停。题面是一整行、中间有空格时，用 `getline(cin, s)`。",
        "如果上一行刚用 `cin >> n` 读过数字，行末的换行还留在缓冲区里，紧接着的 `getline` 会读到空行。中间加 `cin.ignore()`，把这一行剩余部分丢掉。",
      ] },
      { type: "callout", tone: "warn", title: "输出格式也是程序的一部分", text: "多一个空格、少一个换行、调试时留下的文字，都会 WA。样例输出要逐字符对，不要只看「数对了」。" },
    ],
  },
  {
    id: "stl",
    weeks: ["3"],
    title: "STL 速查：vector、排序、map、栈和队列",
    summary: "第 3 周要能说出每个容器解决什么问题，而不是把所有容器都试一遍。",
    blocks: [
      { type: "p", text: "比赛代码里常见 `using namespace std;`。它省掉前缀，也让名字更容易撞上。本站模板沿用这种写法，是为了和每日题的代码一致。" },
      { type: "h", text: "先选容器" },
      { type: "table", columns: ["你要做的事", "用这个", "别用它的时候"], rows: [
        ["长度会变的序列", "`vector`", "需要在开头频繁插入时，vector 会整体后移"],
        ["排序、去重", "`sort`，再 `unique` + `erase`", "`unique` 只删相邻重复，不排序就没用"],
        ["按关键字计数，关键字很大或是字符串", "`map` 或 `unordered_map`", "关键字是小整数时，数组更快也更好写"],
        ["只要有没有出现过，并且要有序", "`set`", "只想要去重后的列表时，vector 排序去重更直接"],
        ["后进先出，例如括号", "`stack`", "需要按层扩展时，那是队列"],
        ["先进先出，例如 BFS", "`queue`", "不要用 stack 冒充队列"],
      ] },
      { type: "h", text: "排序后去重" },
      { type: "p", text: "`unique` 把相邻的重复元素挤到后面，返回新逻辑结尾。所以必须先排序，再用 `erase` 把尾巴砍掉。下面的例子把 `{3,1,2,1,3}` 变成 `1 2 3`。" },
      { type: "code", expect: "1 2 3\n", code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {3, 1, 2, 1, 3};
    sort(a.begin(), a.end());
    a.erase(unique(a.begin(), a.end()), a.end());
    for (int i = 0; i < (int)a.size(); i++) {
        cout << a[i] << (i + 1 == (int)a.size() ? "\\n" : " ");
    }
}
` },
      { type: "h", text: "pair 和自定义比较" },
      { type: "p", text: "`pair` 默认先比 `first`，再比 `second`，都是升序。下面这个序列排序后第一个元素是 `(1, 9)`，输出 `19`。" },
      { type: "code", expect: "19\n", code: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    vector<pair<int, int>> a = {{2, 1}, {2, 3}, {1, 9}};
    sort(a.begin(), a.end());
    cout << a[0].first << a[0].second << "\\n";
}
` },
      { type: "p", text: "成绩这一类「分数高的在前，分数相同再比学号」要写比较函数。比较函数必须构成严格弱序：相等的两个元素，比较结果两个方向都应为假。不要写成 `>=`。" },
      { type: "h", text: "map 和 set" },
      { type: "ul", items: [
        "`map[key]` 在 key 不存在时会插入默认值。查询「在不在」用 `count` 或 `find`，避免不小心插入。",
        "`map` 按 key 有序，每次操作大约 `O(log n)`。CSP 里它够用，也更好调试。",
        "`unordered_map` 平均更快，但最坏情况可能退化。先写 `map`，确认是它慢再换。",
        "`set` 里元素不重复。要删除一个值，用 `s.erase(x)`，不要先找迭代器再把自己弄失效。",
      ] },
      { type: "h", text: "stack 和 queue 只有一端能看" },
      { type: "p", text: "`stack` 用 `push`、`pop`、`top`、`empty`。`queue` 用 `push`、`pop`、`front`、`empty`。`pop` 的返回值是 `void`，要先 `top` / `front` 再 `pop`。空的时候不要 `top`。" },
      { type: "p", text: "括号匹配的自编规格：只用 `()[]{}`。读到左括号，就把对应的右括号压栈；读到右括号，就看栈顶是不是它。最后栈必须为空。先自己写，写完再对下面这段。" },
      { type: "code", expect: "10101\n", code: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool matched(const string& s) {
    stack<char> st;
    const string left = "([{";
    const string right = ")]}";
    for (char c : s) {
        auto pos = left.find(c);
        if (pos != string::npos) st.push(right[pos]);
        else if (right.find(c) != string::npos) {
            if (st.empty() || st.top() != c) return false;
            st.pop();
        }
    }
    return st.empty();
}

int main() {
    cout << matched("([])") << matched("([)]") << matched("")
         << matched("(") << matched("{[]}") << "\\n";
}
` },
      { type: "p", text: "输出 `10101` 表示：`([])` 匹配，`([)]` 不匹配，空串匹配，只有一个左括号不匹配，`{[]}` 匹配。" },
    ],
  },
  {
    id: "sim",
    weeks: ["4"],
    title: "模拟题：把题面拆成规则、状态和顺序",
    summary: "第 4 周的目标不是学新算法，是让长过程在边界上也是对的。",
    blocks: [
      { type: "p", text: "模拟题的分往往丢在「看漏一句规则」和「处理顺序反了」，不是丢在不会写循环。动手之前在纸上写三行：输入是什么，每一步改哪些变量，输出是什么。" },
      { type: "h", text: "拆题的顺序" },
      { type: "ol", items: [
        "用自己的话把样例走一遍，记下每一步之后的状态。状态就是你准备放进变量里的东西：位置、方向、剩余血量、当前窗口。",
        "把规则分成「什么时候发生」和「发生后改什么」。先写会发生的条件，再写修改。",
        "找出题面里的顺序词：从左到右、同时发生、上一秒的结果影响下一秒。同时发生的，通常要先用旧状态算完，再一起写回。",
        "先让样例完全一致，再造一个最小的边界：n = 1、空、全部相同、刚好贴边。",
      ] },
      { type: "h", text: "写法上少给自己挖坑" },
      { type: "ul", items: [
        "一段规则写成一个函数，函数名用规则的名字，例如 `fall`、`rotate`、`hit`。主函数只负责按时间调用它们。",
        "网格题把方向写成数组 `dx`、`dy`，不要在四个 if 里各写一套 `x-1`。",
        "坐标是 1 开始还是 0 开始，在读入时立刻统一，后面不要混。",
        "字符串模拟先原样保存输入。改之前想清楚是在原串上改，还是生成一个新串。",
      ] },
      { type: "callout", tone: "info", title: "卡住超过 40 分钟", text: "看题解只看「状态是什么、顺序是什么」，然后关掉，自己重写。第 4 周的测试要求写过：练过的题必须从零重写。" },
    ],
  },
  {
    id: "prefix",
    weeks: ["5"],
    title: "复杂度、前缀和、差分、双指针",
    summary: "先判断这道题允许多慢，再决定要不要预处理。第 5 周的核心。",
    blocks: [
      { type: "h", text: "用数据范围决定写法" },
      { type: "p", text: "下面是粗表，按大约 10^8 次简单运算来估。常数大、或者每次操作很重时，要再严一档。它用来决定「暴力能不能拿部分分」，不是精确的判题器。" },
      { type: "table", columns: ["n 大约", "通常还来得及", "直观例子"], rows: [
        ["≤ 10", "O(n!) 也要小心", "全排列"],
        ["≤ 20", "O(2^n)", "枚举子集"],
        ["≤ 100", "O(n^3)", "三重循环"],
        ["≤ 1000", "O(n^2)", "二重循环，常常能拿一部分分"],
        ["≤ 10^5", "O(n log n)", "排序、二分、map"],
        ["≤ 10^6", "O(n)", "扫一遍；cin 可能要加速"],
      ] },
      { type: "p", text: "前缀和把「每次询问都重新加一遍」变成「先花 O(n) 预处理，每次询问 O(1)」。询问很多、而 n 到了 10^5 时，这就是过和不过的差别。" },
      { type: "h", text: "一维前缀和" },
      { type: "p", text: "令 `s[0] = 0`，`s[i] = a[1] + ... + a[i]`。区间 `[l, r]` 的和是 `s[r] - s[l - 1]`。减的是 `l - 1`，因为 `s[l]` 已经含了 `a[l]`。下面数组是 `2 4 6 8`，问 `[2, 4]`，应输出 `18`。" },
      { type: "code", expect: "18\n", code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<long long> a = {0, 2, 4, 6, 8};
    int n = 4;
    vector<long long> s(n + 1);
    for (int i = 1; i <= n; i++) s[i] = s[i - 1] + a[i];
    int l = 2, r = 4;
    cout << (s[r] - s[l - 1]) << "\\n";
}
` },
      { type: "p", text: "和可能超过 `int`，`s` 用 `long long`。这就是 D30 自编「区间求和」要做的对照：暴力和前缀和各写一遍，结果必须相同。" },
      { type: "h", text: "二维前缀和" },
      { type: "p", text: "`s[i][j]` 表示左上角到 `(i, j)` 的矩形和。算它的时候，上面一块和左边一块都含了左上角那一块，所以左上角被加了两次，要减掉：" },
      { type: "p", text: "`s[i][j] = s[i-1][j] + s[i][j-1] - s[i-1][j-1] + a[i][j]`" },
      { type: "p", text: "子矩形 `(x1,y1)` 到 `(x2,y2)` 再减两次、把被减掉两次的左上角加回来。下面矩阵是 `[[1,2],[3,4]]`，整个和是 10，右半边 `2+4` 是 6。" },
      { type: "code", expect: "10\n6\n", code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n = 2, m = 2;
    vector<vector<long long>> a(n + 1, vector<long long>(m + 1));
    a[1][1] = 1;
    a[1][2] = 2;
    a[2][1] = 3;
    a[2][2] = 4;
    vector<vector<long long>> s(n + 1, vector<long long>(m + 1));
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            s[i][j] = s[i - 1][j] + s[i][j - 1] - s[i - 1][j - 1] + a[i][j];
        }
    }
    int x1 = 1, y1 = 2, x2 = 2, y2 = 2;
    long long ans = s[x2][y2] - s[x1 - 1][y2] - s[x2][y1 - 1] + s[x1 - 1][y1 - 1];
    cout << s[2][2] << "\\n" << ans << "\\n";
}
` },
      { type: "h", text: "差分是前缀和的逆操作" },
      { type: "p", text: "如果题目是「把很多个区间各自加上一个数，最后问每个位置是多少」，不要每次都把区间扫一遍。在差分数组上 `d[l] += v`，`d[r + 1] -= v`，全部改完再做一次前缀和。`d` 要开到 `n + 2`，因为会写 `r + 1`。" },
      { type: "p", text: "下面先把 `[2,4]` 加 2，再把 `[4,5]` 加 1。还原后应是 `0 2 2 3 1`。" },
      { type: "code", expect: "0 2 2 3 1\n", code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n = 5;
    vector<long long> d(n + 2);
    auto add = [&](int l, int r, long long v) {
        d[l] += v;
        d[r + 1] -= v;
    };
    add(2, 4, 2);
    add(4, 5, 1);
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) a[i] = a[i - 1] + d[i];
    for (int i = 1; i <= n; i++) cout << a[i] << (i == n ? "\\n" : " ");
}
` },
      { type: "h", text: "双指针：第二个下标只往前走" },
      { type: "p", text: "序列已经按升序排好，而且条件随着右端点右移单调变化时，右指针不必每次从头找。两个指针一共只走 O(n)。没排序就不要套这个形状。" },
      { type: "p", text: "下面在 `{1,2,4,7}` 里数有多少对差正好等于 3，应输出 `2`（1 和 4，4 和 7）。这是形状，不是某一道洛谷题的完整代码。" },
      { type: "code", expect: "2\n", code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {1, 2, 4, 7};
    int k = 3, n = (int)a.size(), j = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        while (j < n && a[j] - a[i] < k) j++;
        if (j < n && j != i && a[j] - a[i] == k) ans++;
    }
    cout << ans << "\\n";
}
` },
    ],
  },
  {
    id: "binary",
    weeks: ["6"],
    title: "二分、贪心和质数",
    summary: "排序之后的查找、二分答案的单调性、以及 O(√n) 判质数。",
    blocks: [
      { type: "h", text: "查找：第一个大于等于 x 的位置" },
      { type: "p", text: "数组必须升序。下面这份模板用左闭右开 `[lo, hi)`。`hi` 一开始等于 `n`，表示「可能的答案包含 n，也就是都比 x 小」。循环结束时 `lo` 就是第一个 `a[lo] >= x` 的下标；如果 `lo == n`，说明没有这样的元素。`mid = lo + (hi - lo) / 2` 是为了避免 `lo + hi` 溢出。" },
      { type: "p", text: "`lower_bound` 做的就是这件事。手写是为了 D37 能合上资料默写，不是为了比标准库快。" },
      { type: "code", expect: "1\n3\n4\n", code: `#include <iostream>
#include <vector>
using namespace std;

int first_ge(const vector<int>& a, int x) {
    int lo = 0, hi = (int)a.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    vector<int> a = {1, 3, 3, 7};
    cout << first_ge(a, 3) << "\\n";
    cout << first_ge(a, 4) << "\\n";
    cout << first_ge(a, 8) << "\\n";
}
` },
      { type: "p", text: "`{1,3,3,7}` 里，第一个 `>= 3` 在下标 1，第一个 `>= 4` 在下标 3，`>= 8` 不存在，返回 4。" },
      { type: "h", text: "二分答案" },
      { type: "p", text: "当题目问「最大的、仍然可行的某个值」，并且「如果 x 可行，比 x 更松的一边也可行」，就可以二分这个值，而不是二分下标。砍树、分段、跳石头都是这个形状：写出 `check(x)`，它只回答可行或不可行，然后二分 x。" },
      { type: "ul", items: [
        "先确定答案的上下界。下界不可行、上界可行，或者反过来，整段必须是单调的。",
        "`check` 里不要再二分同一件事，先用暴力判断写对。",
        "结束时 `lo` 和 `hi` 重合。再 `check` 一次，防止区间里其实无解。",
      ] },
      { type: "h", text: "贪心：先排序，再按一个规则拿" },
      { type: "p", text: "很多入门贪心是「按结束时间从早到晚选，选了就跳过和它冲突的」。它不是所有题的答案。换一个排序关键字之前，用两三个小数据看会不会选错。下面约定右端点可以接下一段的左端点，四段 `[1,3] [2,4] [3,5] [5,7]` 选出 3 段。" },
      { type: "code", expect: "3\n", code: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    vector<pair<int, int>> seg = {{1, 3}, {2, 4}, {3, 5}, {5, 7}};
    sort(seg.begin(), seg.end(), [](auto x, auto y) { return x.second < y.second; });
    int last = -1000000000, ans = 0;
    for (auto [l, r] : seg) {
        if (l >= last) {
            ans++;
            last = r;
        }
    }
    cout << ans << "\\n";
}
` },
      { type: "h", text: "质数" },
      { type: "p", text: "判断一个 x 时，试除到 √x 即可。循环条件写成 `1LL * i * i <= x`。要找出 2 到 n 的全部质数、而且 n 到了 10^6 以上，再用筛。一个数分解质因数也是试除：除尽就一直除，最后剩下的大于 1 的部分自己也是质因数。" },
      { type: "code", expect: "0101\n", code: `#include <iostream>
using namespace std;

bool is_prime(int x) {
    if (x < 2) return false;
    for (int i = 2; 1LL * i * i <= x; i++) {
        if (x % i == 0) return false;
    }
    return true;
}

int main() {
    cout << is_prime(1) << is_prime(2) << is_prime(9) << is_prime(97) << "\\n";
}
` },
      { type: "p", text: "输出 `0101`：1 不是质数，2 是，9 不是，97 是。" },
    ],
  },
  {
    id: "search",
    weeks: ["7"],
    title: "DFS、BFS 和并查集",
    summary: "搜索的状态和访问标记，以及「是不是同一组」的并查集。第 7 周允许题量变少，模板要能独立写出来。",
    blocks: [
      { type: "h", text: "先写清楚状态" },
      { type: "p", text: "递归或搜索之前，用一句话写出「我现在站在哪，还要记住什么」。网格题通常是坐标。迷宫还要记住步数的话，步数不要塞进 DFS 的访问标记里胡乱取消，先判断这是不是最短路。最短步数用 BFS。" },
      { type: "ul", items: [
        "四个方向写成 `dx = {-1, 1, 0, 0}`，`dy = {0, 0, -1, 1}`。",
        "出界、墙、已经访问过，都在进入之前挡住。",
        "DFS 在进入时标记。如果是回溯（全排列、组合），标记要在返回后撤销；如果只是数连通块，不要撤销。",
      ] },
      { type: "h", text: "BFS：第一次走到就是最少步数" },
      { type: "p", text: "边权都是 1 时，BFS 按层扩展，第一次到达一个点的步数就是最短步数。标记要在放进队列时做，不要等到取出来再标记，否则同一个点会进队很多次。" },
      { type: "p", text: "下面这个 2 行 3 列的格子，`S` 到 `T` 要绕开 `#`，最短步数是 3。" },
      { type: "code", expect: "3\n", code: `#include <iostream>
#include <queue>
#include <string>
#include <utility>
#include <vector>
using namespace std;

int main() {
    vector<string> g = {"S.#", "..T"};
    int n = 2, m = 3;
    int dx[4] = {-1, 1, 0, 0};
    int dy[4] = {0, 0, -1, 1};
    vector<vector<int>> dist(n, vector<int>(m, -1));
    queue<pair<int, int>> q;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (g[i][j] == 'S') {
                q.push({i, j});
                dist[i][j] = 0;
            }
        }
    }
    int ans = -1;
    while (!q.empty()) {
        auto [x, y] = q.front();
        q.pop();
        if (g[x][y] == 'T') {
            ans = dist[x][y];
            break;
        }
        for (int k = 0; k < 4; k++) {
            int nx = x + dx[k], ny = y + dy[k];
            if (nx < 0 || ny < 0 || nx >= n || ny >= m) continue;
            if (g[nx][ny] == '#' || dist[nx][ny] != -1) continue;
            dist[nx][ny] = dist[x][y] + 1;
            q.push({nx, ny});
        }
    }
    cout << ans << "\\n";
}
` },
      { type: "h", text: "并查集：只关心在不在同一集合" },
      { type: "p", text: "每个点的父亲一开始是自己。`find` 一直找到根。路径压缩把路上的点直接接到根上，下次就快了。`unite` 把两个根连起来；按大小把小的接到大的下面，树不会退化成一条链。判断两个点是否连通，比较 `find` 的结果。" },
      { type: "p", text: "下面把 1-2、2-3 合并。1 和 3 应在同一集合，1 和 4 不在。输出 `10`。这就是 D48 要求默写的模板。" },
      { type: "code", expect: "10\n", code: `#include <iostream>
#include <numeric>
#include <utility>
#include <vector>
using namespace std;

struct DSU {
    vector<int> p, sz;
    DSU(int n) : p(n), sz(n, 1) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a);
        b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a;
        sz[a] += sz[b];
        return true;
    }
};

int main() {
    DSU dsu(5);
    dsu.unite(1, 2);
    dsu.unite(2, 3);
    cout << (dsu.find(1) == dsu.find(3)) << (dsu.find(1) == dsu.find(4)) << "\\n";
}
` },
      { type: "callout", tone: "warn", title: "图怎么存", text: "点不超过几百、而且要方便判断「u 和 v 有没有边」时，邻接矩阵就够。点到了 10^5、边是稀疏的，用 `vector<vector<int>>` 邻接表。第 7 周先把遍历写对，最小生成树只要求能认出「用并查集把不构成环的短边加进去」这个样子。" },
    ],
  },
  {
    id: "dp",
    weeks: ["8"],
    title: "动态规划入门和 0-1 背包",
    summary: "先写清 dp 的含义，再写转移。第 8 周把这个用到 CSP 第二、三题能碰到的规模上。",
    blocks: [
      { type: "p", text: "一维循环能算的，不要叫 DP。DP 是「大问题的答案由规模更小的同类问题拼出来」，而且小问题会重复用到。写代码之前必须能填这四格：状态是什么、从哪转移、边界是什么、循环按什么顺序。" },
      { type: "h", text: "数字三角形这一类线性格子" },
      { type: "p", text: "从下往上：`dp[i][j]` 表示走到第 i 行第 j 个数时，能得到的最大路径和。它等于这个数，加上下面左右两个里较大的一个。边界是最后一行，`dp` 就等于那一行本身。从上往下也可以，记得处理最左边和最右边没有两个前驱的情况。" },
      { type: "p", text: "格子路径（过河卒）同理：只能从上面或左边来，`dp[i][j] = dp[i-1][j] + dp[i][j-1]`，障碍格是 0。马的控制点要先标成不能走。数很大时看要不要取模，取模就用第 1 周的非负取模。" },
      { type: "h", text: "0-1 背包" },
      { type: "p", text: "`dp[j]` 表示容量不超过 j 时的最大价值。每件物品只有拿或不拿。如果容量从左往右循环，`dp[j - w]` 可能已经用过这件物品，物品就被拿了多次，那是完全背包。0-1 必须从右往左，保证用到的 `dp[j - w]` 还是上一件物品时的值。" },
      { type: "p", text: "三件物品重量 `2,3,4`，价值 `3,4,5`，容量 5。最优是前两件，价值和 7。只拿第三件是 5。" },
      { type: "code", expect: "7\n", code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> w = {2, 3, 4};
    vector<int> v = {3, 4, 5};
    int m = 5;
    vector<long long> dp(m + 1);
    for (int i = 0; i < (int)w.size(); i++) {
        for (int j = m; j >= w[i]; j--) {
            dp[j] = max(dp[j], dp[j - w[i]] + v[i]);
        }
    }
    cout << dp[m] << "\\n";
}
` },
      { type: "ul", items: [
        "若问方案数而不是最大价值，`dp[0] = 1`，转移改成相加，并且通常要取模。不要和最大价值的模板混在一个数组里。",
        "物品体积是 0 时要单独看，否则内层循环可能原地反复加。",
        "先用小数据把 `dp` 的含义讲出来，再提交。讲不出来就还没写对。",
      ] },
    ],
  },
  {
    id: "q3",
    weeks: ["9"],
    title: "第三题：长题面、字符串和状态",
    summary: "第 9 周开始，时间主要花在读题和把规则落到状态上。先拿部分分。",
    blocks: [
      { type: "p", text: "大学 CSP 的第三题常常是一段规则：解析命令、改字符串、按事件更新状态。它看起来像工程题，拆开仍是模拟。不要从第一行代码开始写，先用样例走纸。" },
      { type: "h", text: "读题时标这四样" },
      { type: "ol", items: [
        "输入是按空白分隔，还是按整行？整行用 `getline`，注意第 2 周说过的残留换行。",
        "状态有哪些字段？例如当前目录、光标、缓存里的键、括号深度。",
        "每条命令或每个字符，会怎样改这些字段？非法输入题面有没有规定。",
        "数据范围：如果 n 很小，先写清楚的二重循环，把小数据的分拿到。",
      ] },
      { type: "h", text: "按空白切开一行" },
      { type: "p", text: "`stringstream` 能把一行按空白拆开。下面把 `git add .` 拆成第一个词和第二个词。标点和空行要按题面另写，不要假设每行都正好两个词。" },
      { type: "code", expect: "git\nadd\n", code: `#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int main() {
    string line = "git add .";
    stringstream ss(line);
    string cmd, arg;
    ss >> cmd >> arg;
    cout << cmd << "\\n" << arg << "\\n";
}
` },
      { type: "ul", items: [
        "一层层匹配（括号、标签、缩进）时，用一个整数记深度，或用 stack 记还没闭合的名字。",
        "「同时」发生的事件先读完，按时间排序，再一个一个处理。处理到一半不要回头改已经输出的答案，除非题面允许。",
        "自己造一个比样例更短的输入：空命令、只有一个字符、嵌套两层、重复键。",
      ] },
      { type: "callout", tone: "info", title: "部分分是计划的一部分", text: "D63 的要求是前两题目标 180～200，第三题争取 40～70，并且先实现简单数据范围。一个对小数据完全正确的程序，比一个想覆盖全部、样例都过不了的程序分高。" },
    ],
  },
  {
    id: "exam",
    weeks: ["10", "11", "12"],
    title: "四小时怎么用：节奏、部分分、复盘",
    summary: "第 10 周起把单题变成整卷。这一页是考试技术，不是新算法。",
    blocks: [
      { type: "p", text: "计划里的时间预算是起点，不是死命令：第 1 题 15～20 分钟，争取 100；第 2 题 25～40 分钟，争取 100；第 3 题 60～90 分钟，力争完整通过；第 4、5 题 60～100 分钟，争取部分分；最后留 20～30 分钟检查边界和错误。" },
      { type: "p", text: "不同场次难度会变。第一题如果是没见过的考点，到了预算就先跳走，后面有把握的题先拿下，再回来。路线要练的是三件事：简单题又快又对，中档题能自己建出状态，难题能读数据范围并拿到容易的部分分。" },
      { type: "h", text: "开考后的前 10 分钟" },
      { type: "ol", items: [
        "五道题都点开，只看输入输出和数据范围，在纸上写下每题打算用的时间。",
        "确认编译选项和提交方式。平时用 C++17 写（`g++ -std=c++17`），考试以当场编译器为准，不要依赖冷门扩展。",
        "纸质资料可以带，这是认证须知里的规则；U 盘、手机和别的能通讯的设备不能带。出发前再对一遍 [参加 CCF CSP 认证者须知（2026 年 1 月更新）](https://www.cspro.org/cms/show.action?channelid=0000000106&code=publish_4028807662f1ccee0162f55d6abc0037&newsid=677ca1adcdbc4a63b8df662d6d505f64&siteid=100000)。",
      ] },
      { type: "h", text: "怎样拿部分分" },
      { type: "ul", items: [
        "先看 n 的上限，对照第 5 周笔记里的复杂度表。n ≤ 1000 时，正确的 O(n^2) 往往就能覆盖一批测试点。",
        "先交一个保证格式正确、小数据正确的程序，再在剩余时间里优化。提交次数和取哪一次成绩，以当场系统说明为准。",
        "第 4、5 题如果完全没思路，就实现题面里最直接的那一部分，例如只处理 n = 1，或只处理没有特殊约束的那一类输入。前提是输出格式和题面一致，不要输出调试文字。",
        "样例没过就不要花时间猜大测试。样例过了仍 WA，优先查：下标、`int` 溢出、空串、`n = 1`、多空格、答案的顺序。",
      ] },
      { type: "h", text: "WA 和 TLE 分开记" },
      { type: "ul", items: [
        "WA：逻辑和题面不一致，边界没处理，输出多了字。把错误代码留着，旁边写一句原因。",
        "TLE：数一下循环层数，对照 n。先想算法，再考虑 `cin` 加速。快读是最后一步。",
        "RE：数组越界、栈空时 `top`、递归太深。本地可以把数组开大一格做实验，但先看下标。",
      ] },
      { type: "h", text: "复盘模板" },
      { type: "p", text: "整套模拟日除了 4 小时做题，还要留复盘。总览页的草稿可以填这几行：日期，今天的 2～3 个知识点，题目、用时、得分、错误原因，用到的算法和复杂度，3 天后再做和 7 天后再做的题，明天只盯一件事。" },
      { type: "callout", tone: "warn", title: "D84 的卷子", text: "第 12 周的测试要求写明：2026 年 5 月那套卷事先留着，之前不要看题面、题解和代码。熟题的分数只能说明速度，不能当成没见过的卷子。" },
      { type: "p", text: "PCS2 上可能直接看到完整代码。看懂和写得出差一次「合上页面再写」。复练的标记就是这个意思：隔几天，不看旧代码。" },
    ],
  },
  {
    id: "limits",
    weeks: ["5", "9", "10", "11", "12"],
    title: "打开题先看数据范围",
    summary: "300 分里有一块是「这档数据，我写得完也跑得过」。第 5 周建立感觉，后面用来拿部分分。",
    blocks: [
      { type: "p", text: "「复杂度、前缀和、差分、双指针」那一页有一张粗表。这一页讲的是考试时怎么用它：先看范围，再决定写多慢的程序，而不是先想起最难的算法。" },
      { type: "h", text: "题面里先找这三行" },
      { type: "ol", items: [
        "n、m 的上限。它决定循环能套几层。",
        "每个数的范围。它决定用 `int` 还是 `long long`。10^9 乘 10^5 次相加，和一定超出 `int`。",
        "有没有分组。有的题把测试分成几档，小的一档 n 很小。那一档就是你可以先用慢办法拿走的分。",
      ] },
      { type: "p", text: "不要假设「前三题一定简单」。范围写在题面后部时，先翻到那里，在纸上记下 n 的上限，再开始想做法。" },
      { type: "h", text: "用乘法感觉循环有多重" },
      { type: "p", text: "一层循环大约做 n 次，两层大约做 n² 次。n = 1000 时，n² 是一百万，通常来得及。n = 10^5 时，n² 是一百亿，来不及。下面这段把这两个数打出来。第二个数已经放不进 `int`，所以计数本身也要用 `long long`。" },
      { type: "code", expect: "1000000\n10000000000\n", code: `#include <iostream>
using namespace std;

int main() {
    long long small = 1000;
    long long large = 100000;
    cout << small * small << "\\n";
    cout << large * large << "\\n";
}
` },
      { type: "h", text: "部分分怎么落成代码" },
      { type: "ul", items: [
        "如果整题要 O(n log n)，但有一档 n ≤ 1000，就先写正确的二重循环，确认样例，再交。优化留到这档分已经在手里之后。",
        "交之前删掉调试输出。多一行字，小数据的分也会没掉。",
        "内存上，10^7 个 `int` 大约 40MB。这条路线里的数组一般不是瓶颈。真正容易爆的是 n = 10^5 时还开了一张 n×n 的表。",
        "提交取哪一次、能不能反复交，以当场系统说明为准。平时在曙梦上可以多次提交，用这个习惯先保住写法简单的那一档。",
      ] },
      { type: "callout", tone: "info", title: "和第 4、5 题的关系", text: "计划里第 4、5 题的目标是部分分。读完范围仍然没有完整做法时，实现题面里最直接、对小 n 正确的那一部分，比空着不交有用。" },
    ],
  },
  {
    id: "greedy",
    weeks: ["6"],
    title: "贪心：先找一个反例",
    summary: "第 6 周。排序之后按一个规则拿。拿之前用三个小数试，看会不会选错。",
    blocks: [
      { type: "p", text: "贪心是每一步都选眼前最好的，而且以后不反悔。它只在「这一步不会堵死更好的整体」时才对。说不出为什么可以不反悔，就先不要交。" },
      { type: "h", text: "三个数就能否定一条规则" },
      { type: "p", text: "假设规则是「永远先拿价值最大的整件」。物品是价值 5 重量 4、价值 4 重量 2、价值 4 重量 2，容量 4。先拿价值 5 的那件，容量刚好用完，总共 5。先拿两件价值 4 的，总共 8。规则错了。这种三件套比背口诀有用：换一个排序关键字之前，自己编三个数。" },
      { type: "p", text: "能讲清楚的一种理由是相邻交换：把任意一个答案里相邻的两项对调，如果对调不会更好，那么按这个顺序排就是安全的。讲不清对调，规则就还没成立。" },
      { type: "h", text: "这条计划里会反复出现的形状" },
      { type: "ul", items: [
        "按结束时刻从早到晚选、并且不选重叠的区间。代码在「二分、贪心和质数」那一页，那里约定右端点可以接下一段的左端点。",
        "先排序，再从两头往中间看。小的配大的，装得下就配成一组。两个下标只往中间走，所以是 O(n)。",
        "可以拆开的物品按单位价值拿。单位价值用交叉相乘比较，避免一开始就做除法：`x.v / x.w` 和 `y.v / y.w` 谁大，等价于 `x.v * y.w` 和 `y.v * x.w` 谁大，而且乘积用 `long long`。",
      ] },
      { type: "p", text: "下面三件都可以拆开：重量和价值是 (2, 10)、(3, 6)、(2, 6)，单位价值分别是 5、2、3。容量 4。先拿单位价值 5 的整件，再拿单位价值 3 的整件，总值 16。" },
      { type: "code", expect: "16\n", code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

struct Item { int w, v; };

int main() {
    vector<Item> items = {{2, 10}, {3, 6}, {2, 6}};
    int cap = 4;
    sort(items.begin(), items.end(), [](Item x, Item y) {
        return 1LL * x.v * y.w > 1LL * y.v * x.w;
    });
    double got = 0;
    for (Item it : items) {
        if (cap == 0) break;
        int take = min(cap, it.w);
        got += (double)take * it.v / it.w;
        cap -= take;
    }
    cout << (long long)(got + 0.5) << "\\n";
}
` },
      { type: "callout", tone: "warn", title: "和第 6 周测试的关系", text: "D42 要求能手写标准二分、自定义比较和质数判断。贪心那部分，交之前留下你用来否定错误规则的那三个数。对了再写代码。" },
    ],
  },
  {
    id: "graph",
    weeks: ["7"],
    title: "图：点、边，以及先存哪一种",
    summary: "第 7 周。迷宫和图的输入不是同一套下标。边先存对，DFS 和 BFS 才接得上去。",
    blocks: [
      { type: "p", text: "「DFS、BFS 和并查集」那一页写的是网格上的搜索，以及并查集。这一页补图本身：输入如果是 m 条边，要先变成一张能遍历的表。" },
      { type: "h", text: "两种题，两种存法" },
      { type: "ul", items: [
        "迷宫、方阵：每个格子是一个点，上下左右是边。不必另建边表，四个方向的 `dx`、`dy` 就是这张图。",
        "题面给「n 个点 m 条边」：用 `vector<vector<int>> g(n + 1)`。无向边两个方向都要 `push_back`。有向边只加题面说的那一个方向。",
        "点从 1 编号时，数组开 `n + 1`，下标 0 空着。点从 0 编号时不要再加一，两种写法不要在同一题里混用。",
      ] },
      { type: "h", text: "连通块就是「还没走过的点再出发一次」" },
      { type: "p", text: "下面 4 个点，只有边 1—2 和 2—3。从每个还没访问的点出发做一次 DFS，出发次数就是连通块数，应是 2。点 2 的度数是 2。" },
      { type: "code", expect: "2\n2\n", code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n = 4;
    vector<vector<int>> graph(n + 1);
    auto add = [&](int u, int v) {
        graph[u].push_back(v);
        graph[v].push_back(u);
    };
    add(1, 2);
    add(2, 3);
    vector<int> seen(n + 1);
    int components = 0;
    auto dfs = [&](auto&& self, int u) -> void {
        seen[u] = 1;
        for (int v : graph[u]) {
            if (!seen[v]) self(self, v);
        }
    };
    for (int i = 1; i <= n; i++) {
        if (seen[i]) continue;
        components++;
        dfs(dfs, i);
    }
    cout << components << "\\n";
    cout << (int)graph[2].size() << "\\n";
}
` },
      { type: "p", text: "网格上的 BFS 换成这张表之后，队列里放的是点的编号，不再是坐标。第一次入队时标记，和网格那一页是同一条规则。无权最短路仍然是 BFS，不要改成 DFS。" },
      { type: "h", text: "最小生成树只记这个形状" },
      { type: "p", text: "边按权值从小到大看。两个端点已经在同一个并查集里，这条边会成环，丢掉；不在，就选上并把两个集合并起来。这就是第 7 周「最优灌溉」那一类题的骨架。并查集的代码在搜索那一页，这里不重写。证明先不用背，先能把「成环就丢」讲出来。" },
      { type: "callout", tone: "info", title: "第 7 周的时间", text: "这一周允许少 AC 几题。能独立写出网格 DFS、无权 BFS、并查集，以及上面这种邻接表，就达到了计划里的要求。" },
    ],
  },
  {
    id: "debug",
    weeks: ["1", "4", "10"],
    title: "交上去之前：样例、边界、对拍",
    summary: "第 1 周就用得上。WA 先对样例，TLE 先数循环，RE 先看下标。",
    blocks: [
      { type: "p", text: "评测只告诉你 WA、TLE 或 RE，不告诉你哪一行。本地能做的，是把这三类拆开，每次只查一种。" },
      { type: "h", text: "对着样例看的是字符，不是「差不多」" },
      { type: "ul", items: [
        "多一个空格、少最后一行换行、调试时留下的文字，都是 WA。",
        "样例没过，就不要猜后面的大数据。",
        "样例过了仍 WA，按这个顺序看：下标是 0 还是 1、`int` 是不是先溢出、空串和 `n = 1`、答案要不要排序、有没有多输出。",
      ] },
      { type: "h", text: "这条路线上最常见的几处" },
      { type: "ul", items: [
        "`long long s = a + b`，如果 `a` 和 `b` 都是 `int`，相加时已经溢出。要写成 `1LL * a + b`。",
        "`getline` 紧跟在 `cin >> n` 后面，会先读到剩下的换行。中间要 `cin.ignore()`。",
        "`map[key]` 在 key 不存在时会插入 0。只想查询就用 `find`。",
        "`unique` 只去掉相邻重复，不排序等于没去重。",
        "`lower_bound` 要求序列已经按同一规则排好。",
        "BFS 如果取出队首才标记，同一个点会进队很多次，既慢也容易错。放进队列时就标记。",
        "空的 `stack` 不能 `top`。递归搜网格时，出界要在访问之前挡住。",
      ] },
      { type: "h", text: "对拍：慢的一份和快的一份比" },
      { type: "p", text: "前缀和、二分、背包这类，先留一份直接的暴力。用同一组小数据跑两份，结果必须一样。下面用数组 `3 1 4 1` 的全部区间，对暴力求和和前缀和。不一致的次数应是 0。练习时可以把数组换成自己写的随机数；交题前删掉生成数据和调试输出。" },
      { type: "code", expect: "0\n", code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {0, 3, 1, 4, 1};
    int n = 4;
    vector<long long> prefix(n + 1);
    for (int i = 1; i <= n; i++) prefix[i] = prefix[i - 1] + a[i];
    int mismatches = 0;
    for (int l = 1; l <= n; l++) {
        for (int r = l; r <= n; r++) {
            long long brute = 0;
            for (int k = l; k <= r; k++) brute += a[k];
            if (brute != prefix[r] - prefix[l - 1]) mismatches++;
        }
    }
    cout << mismatches << "\\n";
}
` },
      { type: "p", text: "TLE 先数循环层数，对照「打开题先看数据范围」。算法已经是 O(n) 或 O(n log n) 仍超时，再打开 `cin` 加速。快读是最后一步。RE 优先怀疑越界和空容器，而不是改编译器。" },
    ],
  },
];
