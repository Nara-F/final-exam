window.EXAM_DATA = {
  "subject": "离散数学",
  "meta": {
    "course": "上海大学《离散数学》（屈婉玲 第4版 / 封卫兵 课件）",
    "examFormat": "客观题 50 分（不定项选择 5×2=10 + 判断 5×2=10 + 填空 15×2=30）+ 解答/证明五大题（约 50 分）",
    "conventions": [
      "关系合成 S∘R、函数复合 (f∘g)(x)=g(f(x))、置换乘积 (στ)(x)=τ(σ(x)) 全科统一采用【右复合（先左后右）】。",
      "自然推理每步须标注行号与规则依据（前提引入 / P、T、CP、反证等），全科题目 100% 离线可运行。"
    ],
    "zeroStages": [
      {
        "stage": 1,
        "title": "第 1 阶段 · 逻辑地基与两大逻辑大题",
        "ids": [
          "T7",
          "T1",
          "T2"
        ],
        "desc": "先学 T7 真值表/量词 → 再攻 T1 主范式大题、T2 自然推理大题"
      },
      {
        "stage": 2,
        "title": "第 2 阶段 · 集合关系与函数证明",
        "ids": [
          "T6",
          "T4"
        ],
        "desc": "先学 T6 关系性质/右复合/哈斯图 → 再攻 T4 函数复合单满射证明大题"
      },
      {
        "stage": 3,
        "title": "第 3 阶段 · 图论公式、树与矩阵大题",
        "ids": [
          "T8",
          "T3"
        ],
        "desc": "先学 T8 握手/欧拉/树/Kruskal → 再攻 T3 邻接矩阵与可达性大题"
      },
      {
        "stage": 4,
        "title": "第 4 阶段 · 代数群论与子群证明",
        "ids": [
          "T9",
          "T5"
        ],
        "desc": "先学 T9 群阶梯/循环群/置换 → 再攻 T5 子群证明大题"
      }
    ]
  },
  "types": [
    {
      "id": "T1",
      "rank": 1,
      "zeroOrder": 2,
      "zeroStage": "第 1 阶段 · 逻辑大题（先学 T7 地基再学本题）",
      "name": "给自然语言选派/约束条件，用主范式求全部可行方案",
      "tags": [
        "黑板必考大题四",
        "教材 P47 例2.21",
        "第2章 §2.3.2"
      ],
      "rankReason": "黑板明示必考大题且直接点名教材 P47 例2.21；在 2020A、2012A 连续出现，合取时把各条件的成假编号取并集，再取补集得到可行编号。",
      "conceptLesson": {
        "intro": "<strong>先试一步</strong>　甲参加就必须有乙陪同。两人都不来算违规吗？<details class=\"starter\"><summary>核对思路</summary>依次用 1 表示参加、0 表示不参加。甲来而乙不来（10）才违规。00、01、11 都合法，按二进制编号就是 0、1、3。每个合法行写成一个只在该行成立的式子，称为极小项。例如 01 就是“甲不来且乙来”。把这些式子用“或”连起来便是主析取范式。</details>",
        "table": {
          "headers": [
            "概念/句式",
            "数学符号",
            "什么时候为假（被淘汰）",
            "零基础口诀/坑点"
          ],
          "rows": [
            [
              "“若 $A$ 去，则 $B$ 去”",
              "$A \\to B \\Leftrightarrow \\neg A \\lor B$",
              "仅 $A=1,\\ B=0$（前真后假）",
              "只要 $A$ 没去（$A=0$），不管 $B$ 去不去都算合格！"
            ],
            [
              "“除非 $B$ 去，否则 $A$ 不去”",
              "$\\neg B \\to \\neg A \\Leftrightarrow A \\to B$",
              "仅 $A=1,\\ B=0$",
              "等价于“若 $A$ 去，则 $B$ 必去”，千万别把箭头写反！"
            ],
            [
              "“$A$ 和 $B$ 不能都去”",
              "$\\neg(A \\land B) \\Leftrightarrow \\neg A \\lor \\neg B$",
              "仅 $A=1,\\ B=1$",
              "允许都不去（$00$ 合格），不是 $\\neg A\\land\\neg B$！"
            ],
            [
              "“$A$ 和 $B$ 恰去一人”",
              "$(A\\land\\neg B)\\lor(\\neg A\\land B)$",
              "$A=B$（即 $00$ 或 $11$）",
              "两人状态必须一真一假；而“至少一人”是 $A\\lor B$（仅 $00$ 假）"
            ],
            [
              "“$A$ 和 $B$ 同去或同不去”",
              "$A \\leftrightarrow B$",
              "$A\\neq B$（即 $01$ 或 $10$）",
              "两人绑定成连体婴，必须同 0 或同 1"
            ],
            [
              "二进制编号与位权",
              "$m_i\\ (\\Sigma)$ 与 $M_i\\ (\\Pi)$",
              "$n$ 变元共 $2^n$ 个编号 $0\\sim 2^n-1$",
              "3变元位权 $4,2,1$；4变元 $8,4,2,1$；5变元 $16,8,4,2,1$"
            ]
          ]
        },
        "visual": "<div class=\"ascii-box\">【为什么用“找淘汰黑名单 Π → 取补集得合格名单 Σ”最稳？】\n\n总方案全集（3变元共 8 种：0, 1, 2, 3, 4, 5, 6, 7）\n   ├── 条件(1)淘汰一批编号 → 记作 Π₁\n   ├── 条件(2)淘汰一批编号 → 记作 Π₂\n   └── 条件(3)淘汰一批编号 → 记作 Π₃\n               │\n               ▼  所有条件必须同时满足（合取 ∧）= 黑名单取【并集】：Π = Π₁ ∪ Π₂ ∪ Π₃\n               │\n               ▼  从全集 {0..2ⁿ-1} 中划掉 Π 中所有编号，剩下的就是【主析取范式 Σ】！</div>",
        "decisionTree": [
          "<strong>3 变元（共 8 种组合）</strong>：既可用 $\\Pi\\to\\Sigma$ 快速筛选，也可以顺手画一张 8 行真值表双重核对。",
          "<strong>4 变元（16 种）或 5 变元（32 种）</strong>：严禁硬乘分配律！一律采用<strong>“固定违规位 + 自由位加权凑编号”</strong>写出每条的 $\\Pi$，分段（0–7, 8–15, ...）划掉，最后剩谁就是 $\\Sigma$！"
        ]
      },
      "warmups": [
        {
          "q": "设 3 个变项按顺序 $(p,q,r)$ 排列（位权 $4,2,1$），赋值 $p=1, q=0, r=1$ 对应的极小项下标是 $m_{\\text{?}}$？",
          "a": "二进制 $101_2 = 4\\times 1 + 2\\times 0 + 1\\times 1 = \\mathbf{5}$，对应极小项 $m_5 = p\\land\\neg q\\land r$。"
        },
        {
          "q": "在 3 变元 $(A,B,C)$ 中，条件“$A$ 和 $B$ 不能都去”写成 $\\neg(A\\land B)$，会让哪两个编号被淘汰（写入 $\\Pi$）？",
          "a": "为假当且仅当 $A=1, B=1$，$C$ 自由取 $0$ 或 $1$，即 $110_2 = 6$ 和 $111_2 = 7$，故为 $\\mathbf{\\Pi(6, 7)}$。"
        },
        {
          "q": "中文句子“除非 $B$ 参加，否则 $A$ 不参加”应该翻译成 $A\\to B$ 还是 $B\\to A$？",
          "a": "翻译成 $\\mathbf{A\\to B}$！因为“除非 $B$ 否则不 $A$”字面是 $\\neg B \\to \\neg A$，逆否等价于 $A \\to B$（$A$ 要参加就必须有 $B$ 参加）。"
        }
      ],
      "signals": [
        "题干出现 3–5 个人（A, B, C 或 甲、乙、丙、丁）的选派、值班、看电视等约束条件",
        "明确要求“用主范式（主析取/主合取范式）求选派方案”"
      ],
      "conditions": "必须固定命题变项顺序（决定二进制位权）；不可只凭口头逻辑猜结果，阅卷按“设变项与翻译 → 合取式 → 求主范式 $\\Pi/\\Sigma$ → 译回中文方案”分步给分。",
      "template": [
        "按顺序设 $p,q,r,\\dots$（1=去，0=不去），并标出二进制位权。",
        "逐条翻译中文条件，写出总合取公式 $F = C_1 \\land C_2 \\land \\dots \\land C_k$。",
        "对每条条件求成假赋值编号 $\\Pi_j$（用“固定违规位 + 自由位变化”数清 $2^{n-k}$ 个编号）。",
        "合并所有 $\\Pi_j$（取并集）得总主合取范式 $\\Pi$，取补集得主析取范式 $\\Sigma$（含极小项表达式）。",
        "把 $\\Sigma$ 的每个编号转回 $n$ 位二进制，译为中文方案，并代回原题口头复检。"
      ],
      "pitfalls": [
        "“不能都去”是 $\\neg(A\\land B)$（仅淘汰 $11$），绝不是 $\\neg A\\land\\neg B$！",
        "如果编号 $0$（$00\\dots 0$，即“都不去”）没有被任何条件淘汰，千万不要漏写“都不去”这一方案！",
        "4 变元以上条件 $X\\to(Y\\oplus Z)$ 只有当 $X=1$ 且 $Y=Z$ 时才为假（$X=0$ 时该条件恒真，不淘汰任何编号）。"
      ],
      "train": [
        {
          "id": "T1-TR1",
          "title": "训练 1（入门 · 3 变元黑板母题）：科研骨干出国选派",
          "source": "原题：[S07] 屈婉玲《离散数学(第4版)》P47 例2.21（黑板直接点名）",
          "answerOrigin": "资料答案（已通过 8 行真值表穷举核验）",
          "target": "掌握 3 变元设符号、逐句翻译、用“淘汰黑名单 $\\Pi$ → 取补集得 $\\Sigma$”以及真值表双核验。",
          "stem": "某科研所要从 3 名科研骨干 $A, B, C$ 中挑选 $1\\sim 2$ 名出国进修。由于工作需要，选派时要满足以下条件：\n<ol>\n<li>若 $A$ 去，则 $C$ 同去；</li>\n<li>若 $B$ 去，则 $C$ 不能去；</li>\n<li>若 $C$ 不去，则 $A$ 或 $B$ 可以去。</li>\n</ol>\n请用主范式的方法求所有可行的选派方案。",
          "translation": [
            {
              "phrase": "从 A, B, C 选派（1=去, 0=不去）",
              "symbol": "$p, q, r$",
              "meaning": "3 位二进制位权依次为 $4, 2, 1$（共 $0\\sim 7$）",
              "clue": "固定顺序绝不中途对调"
            },
            {
              "phrase": "若 A 去，则 C 同去",
              "symbol": "$p \\to r$",
              "meaning": "等价于 $\\neg p \\lor r$",
              "clue": "仅 $p=1, r=0$ 为假"
            },
            {
              "phrase": "若 B 去，则 C 不能去",
              "symbol": "$q \\to \\neg r$",
              "meaning": "等价于 $\\neg q \\lor \\neg r$",
              "clue": "仅 $q=1, r=1$ 为假"
            },
            {
              "phrase": "若 C 不去，则 A 或 B 可以去",
              "symbol": "$\\neg r \\to (p \\lor q)$",
              "meaning": "等价于 $r \\lor p \\lor q$",
              "clue": "仅 $p=q=r=0$ 为假"
            },
            {
              "phrase": "求所有可行方案（且满足 1~2 名）",
              "symbol": "主析取范式 $\\Sigma$",
              "meaning": "同时让 3 条都为 1 的赋值",
              "clue": "最后顺手核对人数是否为 1~2 名"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：把三条条件用合取 ∧ 拼成总公式 F",
              "why": "三条要求必须同时成立，所以用“且” $\\land$ 把三个子公式连成一个整体。",
              "detail": "设 $p$：派 $A$ 去，$q$：派 $B$ 去，$r$：派 $C$ 去（位权 $4, 2, 1$）。总公式为：\n$$F = (p \\to r) \\land (q \\to \\neg r) \\land (\\neg r \\to (p \\lor q))$$"
            },
            {
              "title": "第 2 步：逐条数出“淘汰黑名单” $\\Pi_1, \\Pi_2, \\Pi_3$",
              "why": "每条蕴含式只在“前真后假”时为 0。固定违规位后，没提到的变项可自由取 0 或 1，立刻算出十进制编号！",
              "detail": "<ol>\n<li><strong>条件(1) $p\\to r \\Leftrightarrow \\neg p \\lor r$</strong>：违规需 $p=1, r=0$，$q\\in\\{0,1\\}$。<br>\n$\\Rightarrow$ 违规二进制为 $100_2 = \\mathbf{4}$ 和 $110_2 = \\mathbf{6}$，即 $p\\to r \\Leftrightarrow M_4\\land M_6 = \\Pi(4, 6)$。</li>\n<li><strong>条件(2) $q\\to\\neg r \\Leftrightarrow \\neg q \\lor \\neg r$</strong>：违规需 $q=1, r=1$，$p\\in\\{0,1\\}$。<br>\n$\\Rightarrow$ 违规二进制为 $011_2 = \\mathbf{3}$ 和 $111_2 = \\mathbf{7}$，即 $q\\to\\neg r \\Leftrightarrow M_3\\land M_7 = \\Pi(3, 7)$。</li>\n<li><strong>条件(3) $\\neg r\\to(p\\lor q) \\Leftrightarrow p\\lor q\\lor r$</strong>：违规需 $r=0$ 且 $p\\lor q=0$（即 $p=0,q=0,r=0$）。<br>\n$\\Rightarrow$ 唯一违规二进制为 $000_2 = \\mathbf{0}$，即 $\\neg r\\to(p\\lor q) \\Leftrightarrow M_0 = \\Pi(0)$。</li>\n</ol>"
            },
            {
              "title": "第 3 步：合并黑名单 Π 并取补集得主析取范式 Σ（附 8 行真值表对照）",
              "why": "黑名单合并就是取并集 $\\{4,6\\}\\cup\\{3,7\\}\\cup\\{0\\} = \\{0,3,4,6,7\\}$；从全集 $\\{0,1,2,3,4,5,6,7\\}$ 划掉它们，剩下的 $1, 2, 5$ 就是全部合格方案！下面用完整真值表让你亲眼确认每一行：",
              "detail": "$$F \\Leftrightarrow \\Pi(0, 3, 4, 6, 7) \\Leftrightarrow \\Sigma(1, 2, 5) = (\\neg p\\land\\neg q\\land r)\\lor(\\neg p\\land q\\land\\neg r)\\lor(p\\land\\neg q\\land r)$$\n<table class=\"mini-table\">\n<thead><tr><th>编号</th><th>$p\\ q\\ r$</th><th>(1) $p\\to r$</th><th>(2) $q\\to\\neg r$</th><th>(3) $\\neg r\\to(p\\lor q)$</th><th>合取 $F$</th><th>对应方案</th></tr></thead>\n<tbody>\n<tr><td>0</td><td>0 0 0</td><td>1</td><td>1</td><td><strong>0</strong></td><td>0（淘汰 $M_0$）</td><td>都不去</td></tr>\n<tr class=\"hl-ok\"><td><strong>1</strong></td><td><strong>0 0 1</strong></td><td>1</td><td>1</td><td>1</td><td><strong>1（保留 $m_1$）</strong></td><td><strong>只派 C</strong></td></tr>\n<tr class=\"hl-ok\"><td><strong>2</strong></td><td><strong>0 1 0</strong></td><td>1</td><td>1</td><td>1</td><td><strong>1（保留 $m_2$）</strong></td><td><strong>只派 B</strong></td></tr>\n<tr><td>3</td><td>0 1 1</td><td>1</td><td><strong>0</strong></td><td>1</td><td>0（淘汰 $M_3$）</td><td>B, C</td></tr>\n<tr><td>4</td><td>1 0 0</td><td><strong>0</strong></td><td>1</td><td>1</td><td>0（淘汰 $M_4$）</td><td>A</td></tr>\n<tr class=\"hl-ok\"><td><strong>5</strong></td><td><strong>1 0 1</strong></td><td>1</td><td>1</td><td>1</td><td><strong>1（保留 $m_5$）</strong></td><td><strong>派 A, C</strong></td></tr>\n<tr><td>6</td><td>1 1 0</td><td><strong>0</strong></td><td>1</td><td>1</td><td>0（淘汰 $M_6$）</td><td>A, B</td></tr>\n<tr><td>7</td><td>1 1 1</td><td>1</td><td><strong>0</strong></td><td>1</td><td>0（淘汰 $M_7$）</td><td>全去</td></tr>\n</tbody></table>"
            },
            {
              "title": "第 4 步：译回中文方案并核对“挑选 1~2 名”约束",
              "why": "检查 $m_1, m_2, m_5$ 对应人数分别是 1 人、1 人、2 人，均满足题干“挑选 $1\\sim 2$ 名”的要求，全部保留！",
              "detail": "<ul>\n<li>$m_1\\ (001)$：派 $C$ 去，$A, B$ 不去（1 人 ✓）；</li>\n<li>$m_2\\ (010)$：派 $B$ 去，$A, C$ 不去（1 人 ✓）；</li>\n<li>$m_5\\ (101)$：派 $A, C$ 去，$B$ 不去（2 人 ✓）。</li>\n</ul>"
            }
          ],
          "examAnswer": "解：设命题变项 $p$：派 $A$ 去，$q$：派 $B$ 去，$r$：派 $C$ 去（顺序为 $p, q, r$）。<br>\n由题意，三条条件分别符号化为：(1) $p\\to r$；(2) $q\\to\\neg r$；(3) $\\neg r\\to(p\\lor q)$。<br>\n同时满足三条条件的命题公式为：\n$$F = (p\\to r)\\land(q\\to\\neg r)\\land(\\neg r\\to(p\\lor q))$$\n分别化为主合取范式：\n<ul>\n<li>$p\\to r \\Leftrightarrow \\neg p\\lor r \\Leftrightarrow M_4\\land M_6 = \\Pi(4,6)$；</li>\n<li>$q\\to\\neg r \\Leftrightarrow \\neg q\\lor\\neg r \\Leftrightarrow M_3\\land M_7 = \\Pi(3,7)$；</li>\n<li>$\\neg r\\to(p\\lor q) \\Leftrightarrow p\\lor q\\lor r \\Leftrightarrow M_0 = \\Pi(0)$。</li>\n</ul>\n从而 $F \\Leftrightarrow \\Pi(0,3,4,6,7) \\Leftrightarrow \\Sigma(1,2,5) = (\\neg p\\land\\neg q\\land r)\\lor(\\neg p\\land q\\land\\neg r)\\lor(p\\land\\neg q\\land r)$。<br>\n成真赋值为 $001, 010, 101$（对应人数分别为 1, 1, 2 人，均满足 $1\\sim 2$ 名要求）。<br>\n答：共有 3 种选派方案：① 只派 $C$ 去；② 只派 $B$ 去；③ 派 $A$ 和 $C$ 去。",
          "rubric": [
            "按固定顺序定义 3 个命题变项 $p,q,r$（1分，建议得分点）",
            "正确写出 3 条条件的命题公式及合取式 $F$（3分，每条1分）",
            "正确求出各条的 $\\Pi$ 并合并得 $F\\Leftrightarrow\\Pi(0,3,4,6,7)\\Leftrightarrow\\Sigma(1,2,5)$（4分）",
            "正确写出全部 3 种中文选派方案并核对人数（2分）"
          ],
          "pitfalls": [
            "条件(3)“$A$ 或 $B$ 可以去”是相容或 $p\\lor q$，不要误译成排斥或。",
            "答卷必须写出主析取范式（极小项表达式或 $\\Sigma(1,2,5)$），不能跳过主范式直接口头猜 3 种方案。"
          ]
        },
        {
          "id": "T1-TR2",
          "title": "训练 2（进阶 · 4 变元全覆盖）：含“除非…否则…”、条件排斥或与 $m_0$ 边界的实验室排班",
          "source": "自拟进阶题（专门对齐测试集“除非…否则…”、“若 X 则 Y/Z 恰去一人”与 $m_0$ 都不去边界，经 Python 16 行穷举核验）",
          "answerOrigin": "自行推导参考答案（已通过 Python 穷举核验）",
          "target": "演练 4 变元位权（8,4,2,1）、“除非…否则…”翻译、条件排斥或 $C\\to(A\\oplus B)$ 求 $\\Pi$，以及正确保留 $m_0(0000)$（都不值班）方案。",
          "stem": "某实验室从甲($A$)、乙($B$)、丙($C$)、丁($D$)四名同学中安排周末值班（可无人值班），需同时满足以下 5 个条件：\n<ol>\n<li>除非乙值班，否则甲不值班；</li>\n<li>若丙值班，则甲和乙中恰有一人值班；</li>\n<li>乙和丁不能同时值班；</li>\n<li>若丁值班，则甲或丙至少有一人值班；</li>\n<li>若甲值班，则丙也值班。</li>\n</ol>\n请用主范式求所有可行的值班方案。",
          "translation": [
            {
              "phrase": "甲、乙、丙、丁值班（1=值班, 0=不值班）",
              "symbol": "$A, B, C, D$",
              "meaning": "4 位二进制位权依次为 $8, 4, 2, 1$（共 $0\\sim 15$）",
              "clue": "16 种组合，分 0–7 与 8–15 两段筛"
            },
            {
              "phrase": "除非乙值班，否则甲不值班",
              "symbol": "$\\neg B\\to\\neg A \\Leftrightarrow A\\to B$",
              "meaning": "甲要值班则乙必值班",
              "clue": "仅 $A=1, B=0$（$10\\text{xx}$）违规"
            },
            {
              "phrase": "若丙值班，则甲和乙恰有一人值班",
              "symbol": "$C\\to((A\\land\\neg B)\\lor(\\neg A\\land B))$",
              "meaning": "仅当 $C=1$ 且 $A=B$ 时违规",
              "clue": "$C=0$ 时恒真，绝不淘汰！"
            },
            {
              "phrase": "乙和丁不能同时值班",
              "symbol": "$\\neg(B\\land D)$",
              "meaning": "等价于 $\\neg B\\lor\\neg D$",
              "clue": "仅 $B=1, D=1$（$\\text{x}1\\text{x}1$）违规"
            },
            {
              "phrase": "若丁值班，则甲或丙至少一人值班",
              "symbol": "$D\\to(A\\lor C)$",
              "meaning": "等价于 $\\neg D\\lor A\\lor C$",
              "clue": "仅 $D=1, A=0, C=0$（$0\\text{x}01$）违规"
            },
            {
              "phrase": "若甲值班，则丙也值班",
              "symbol": "$A\\to C$",
              "meaning": "等价于 $\\neg A\\lor C$",
              "clue": "仅 $A=1, C=0$（$1\\text{x}0\\text{x}$）违规"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：把 5 条条件符号化并合取",
              "why": "重点盯住条件(1)“除非乙否则不甲” = $\\neg B\\to\\neg A \\Leftrightarrow A\\to B$，以及条件(2)的条件排斥或。",
              "detail": "设 $A, B, C, D$ 分别表示甲、乙、丙、丁值班（位权 $8, 4, 2, 1$）。合取公式为：\n$$F = (A\\to B)\\land\\big(C\\to((A\\land\\neg B)\\lor(\\neg A\\land B))\\big)\\land\\neg(B\\land D)\\land(D\\to(A\\lor C))\\land(A\\to C)$$"
            },
            {
              "title": "第 2 步：逐条算出 5 个淘汰黑名单 $\\Pi_1\\sim\\Pi_5$",
              "why": "每条都先固定让它为假的几位，再让剩下的自由位取遍 0/1，算出精确的十进制编号！",
              "detail": "<ol>\n<li><strong>(1) $A\\to B$</strong>：假 $\\iff A=1, B=0$（$10\\text{xx}$，固定 $8$，后两位加 $0,1,2,3$）$\\Rightarrow \\Pi_1 = \\Pi(8, 9, 10, 11)$。</li>\n<li><strong>(2) $C\\to((A\\land\\neg B)\\lor(\\neg A\\land B))$</strong>：假 $\\iff C=1$ 且 $A=B$（即 $001\\text{x}$ 或 $111\\text{x}$）：<br>\n$0010=2,\\ 0011=3,\\ 1110=14,\\ 1111=15 \\Rightarrow \\Pi_2 = \\Pi(2, 3, 14, 15)$。</li>\n<li><strong>(3) $\\neg(B\\land D)$</strong>：假 $\\iff B=1, D=1$（$\\text{x}1\\text{x}1$）：<br>\n$0101=5,\\ 0111=7,\\ 1101=13,\\ 1111=15 \\Rightarrow \\Pi_3 = \\Pi(5, 7, 13, 15)$。</li>\n<li><strong>(4) $D\\to(A\\lor C)$</strong>：假 $\\iff D=1, A=0, C=0$（$0\\text{x}01$）：<br>\n$0001=1,\\ 0101=5 \\Rightarrow \\Pi_4 = \\Pi(1, 5)$。</li>\n<li><strong>(5) $A\\to C$</strong>：假 $\\iff A=1, C=0$（$1\\text{x}0\\text{x}$）：<br>\n$1000=8,\\ 1001=9,\\ 1100=12,\\ 1101=13 \\Rightarrow \\Pi_5 = \\Pi(8, 9, 12, 13)$。</li>\n</ol>"
            },
            {
              "title": "第 3 步：两段式（0–7 与 8–15）合并黑名单，抓出全部幸存者！",
              "why": "把 16 个编号拆成两行挨个划叉，绝对不会看漏！",
              "detail": "<table class=\"mini-table\">\n<thead><tr><th>段</th><th>编号排查结果（写明被哪条淘汰）</th><th>本段幸存</th></tr></thead>\n<tbody>\n<tr><td><strong>8–15</strong></td><td>8,9,10,11 被(1)灭；12,13 被(5)灭；14,15 被(2)灭</td><td>无</td></tr>\n<tr><td><strong>0–7</strong></td><td><strong>0 无人淘汰！</strong> 1 被(4)灭；2,3 被(2)灭；<strong>4 无人淘汰！</strong> 5 被(3)(4)灭；<strong>6 无人淘汰！</strong> 7 被(3)灭</td><td><strong>0, 4, 6</strong></td></tr>\n</tbody></table>\n于是总主合取范式与主析取范式为：\n$$F \\Leftrightarrow \\Pi(1,2,3,5,7,8,9,10,11,12,13,14,15) \\Leftrightarrow \\Sigma(0, 4, 6) = m_0 \\lor m_4 \\lor m_6$$"
            },
            {
              "title": "第 4 步：把 0, 4, 6 翻成 4 位二进制并逐一检验（特别别漏 $m_0$！）",
              "why": "看到编号 0 活下来时，千万别潜意识把它扔掉！0000 表示“四人都不值班”，代回 5 条条件全是前件为假或不同时为真，全部成立！",
              "detail": "<ul>\n<li>$m_0\\ (0000) = \\neg A\\land\\neg B\\land\\neg C\\land\\neg D$：<strong>四人都不值班</strong>（5 条全真 ✓）；</li>\n<li>$m_4\\ (0100) = \\neg A\\land B\\land\\neg C\\land\\neg D$：<strong>只派乙值班</strong>（5 条全真 ✓）；</li>\n<li>$m_6\\ (0110) = \\neg A\\land B\\land C\\land\\neg D$：<strong>派乙和丙值班</strong>（检验(2)：丙去且甲不去乙去，恰一人 ✓；其余全真 ✓）。</li>\n</ul>"
            }
          ],
          "examAnswer": "解：设命题变项 $A, B, C, D$ 分别表示甲、乙、丙、丁值班（顺序 $A,B,C,D$，位权 $8,4,2,1$）。<br>\n5 个条件依次符号化为：(1) $A\\to B$；(2) $C\\to((A\\land\\neg B)\\lor(\\neg A\\land B))$；(3) $\\neg(B\\land D)$；(4) $D\\to(A\\lor C)$；(5) $A\\to C$。<br>\n各条件的主合取范式为：(1) $\\Pi(8,9,10,11)$；(2) $\\Pi(2,3,14,15)$；(3) $\\Pi(5,7,13,15)$；(4) $\\Pi(1,5)$；(5) $\\Pi(8,9,12,13)$。<br>\n合并得 $F \\Leftrightarrow \\Pi(1,2,3,5,7,8,9,10,11,12,13,14,15) \\Leftrightarrow \\Sigma(0,4,6)$，即：\n$$F \\Leftrightarrow (\\neg A\\land\\neg B\\land\\neg C\\land\\neg D)\\lor(\\neg A\\land B\\land\\neg C\\land\\neg D)\\lor(\\neg A\\land B\\land C\\land\\neg D)$$\n答：共有 3 种可行值班方案：① 都不值班；② 只派乙值班；③ 派乙和丙值班。",
          "rubric": [
            "正确设变项并将“除非乙否则不甲”译为 $A\\to B$、条件排斥或译为 $C\\to((A\\land\\neg B)\\lor(\\neg A\\land B))$ 及其他三条（3分，建议得分点）",
            "正确写出 5 条条件各自的主合取范式 $\\Pi_1\\sim\\Pi_5$（4分）",
            "正确合并得 $\\Sigma(0,4,6)$ 并完整译出全部 3 种方案（含 $m_0$ 都不值班）（3分）"
          ],
          "pitfalls": [
            "切勿把“除非乙值班，否则甲不值班”误写成 $B\\to A$！",
            "条件(2)中，当 $C=0$ 且 $A=B$（例如 $0000$、$0100$）时蕴含式前件为假，整个公式为真，绝不能把 $0, 1, 12, 13$ 算进 $\\Pi_2$！"
          ]
        },
        {
          "id": "T1-TR3",
          "title": "训练 3（压轴 · 5 变元真题）：一家五口谁看了电视",
          "source": "原题：[S03] 上海大学 2012–2013 秋《离散数学(一)》A 卷 题三(1)（10分，含官方评分点）",
          "answerOrigin": "资料答案（已通过 32 行真值表穷举核验）",
          "target": "掌握 5 变元（32 种组合）下的分段划叉法，以及双条件 $C\\leftrightarrow D$、排斥或、含合取后件 $E\\to(A\\land D)$ 的快速求 $\\Pi$ 技巧。",
          "stem": "有父亲 ($A$)、母亲 ($B$) 和三个孩子 ($C, D, E$) 组成的一个家庭，关于家中哪几个人看了电视的问题，有以下五种正确说法：\n<ol>\n<li>$A$ 在看电视时，$B$ 也在看；</li>\n<li>$D$ 和 $E$ 或两人都看，或者他们之中的一个看了；</li>\n<li>$B$ 和 $C$ 只有一人看了；</li>\n<li>$C$ 和 $D$ 或者两人都看，或者两人都没看；</li>\n<li>如果 $E$ 看了，那么 $A$ 和 $D$ 也看了。</li>\n</ol>\n请用主范式证明到底哪几个人看了电视？",
          "translation": [
            {
              "phrase": "A, B, C, D, E 看了电视",
              "symbol": "$A,B,C,D,E$",
              "meaning": "5 位二进制位权 $16,8,4,2,1$（共 $0\\sim 31$）",
              "clue": "拆成 4 段（每段 8 个）逐段团灭"
            },
            {
              "phrase": "A 在看时，B 也在看",
              "symbol": "$A \\to B$",
              "meaning": "仅 $A=1, B=0$（$10\\text{xxx}$）假",
              "clue": "直接团灭 16~23 整段"
            },
            {
              "phrase": "D 和 E 两人都看或其中之一看",
              "symbol": "$D \\lor E$",
              "meaning": "即至少一人看，仅 $D=E=0$（$\\text{xxx}00$）假",
              "clue": "所有 4 的倍数：$0,4,8,\\dots,28$"
            },
            {
              "phrase": "B 和 C 只有一人看",
              "symbol": "$(B\\land\\neg C)\\lor(\\neg B\\land C)$",
              "meaning": "假 $\\iff B=C$（$\\text{x}00\\text{xx}$ 或 $\\text{x}11\\text{xx}$）",
              "clue": "0~3, 12~15, 16~19, 28~31"
            },
            {
              "phrase": "C 和 D 同看或同没看",
              "symbol": "$C \\leftrightarrow D$",
              "meaning": "假 $\\iff C\\neq D$（后三位为 $01\\text{x}$ 或 $10\\text{x}$）",
              "clue": "每段中都淘汰 $+2,+3,+4,+5$"
            },
            {
              "phrase": "若 E 看，则 A 和 D 也看",
              "symbol": "$E \\to (A\\land D)$",
              "meaning": "$(\\neg E\\lor A)\\land(\\neg E\\lor D)$",
              "clue": "假 $\\iff E=1$ 且（$A=0$ 或 $D=0$）"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：写出 5 条符号化公式与总合取式 F（稳拿官方前 6 分）",
              "why": "按 2012A 官方评分标准，单是准确写出这 5 条公式与合取式就已经拿到 6/10 分！",
              "detail": "设命题变项 $A, B, C, D, E$ 分别表示五人看了电视（位权 $16,8,4,2,1$）：\n<ul>\n<li>(1) $A\\to B$（1分）；(2) $D\\lor E$（1分）；(3) $(B\\land\\neg C)\\lor(\\neg B\\land C)$（1分）；(4) $C\\leftrightarrow D$（1分）；(5) $E\\to(A\\land D)$（1分）。</li>\n</ul>\n总合取式（1分）：\n$$F = (A\\to B)\\land(D\\lor E)\\land\\big((B\\land\\neg C)\\lor(\\neg B\\land C)\\big)\\land(C\\leftrightarrow D)\\land\\big(E\\to(A\\land D)\\big)$$"
            },
            {
              "title": "第 2 步：按固定位权逐条写出 $\\Pi_1\\sim\\Pi_5$",
              "why": "5 变元千万不要画 32 行真值表！直接找“让该条为假”的位模式，30 秒全部写完：",
              "detail": "<ol>\n<li><strong>(1) $\\neg A\\lor B$</strong>：$10\\text{xxx} \\Rightarrow \\Pi(16,17,\\dots,23)$（8 个）。</li>\n<li><strong>(2) $D\\lor E$</strong>：$\\text{xxx}00$（4 的倍数）$\\Rightarrow \\Pi(0,4,8,12,16,20,24,28)$（8 个）。</li>\n<li><strong>(3) $(B\\lor C)\\land(\\neg B\\lor\\neg C)$</strong>：$000\\text{xx}(0\\sim 3),\\ 011\\text{xx}(12\\sim 15),\\ 100\\text{xx}(16\\sim 19),\\ 111\\text{xx}(28\\sim 31)$（16 个）。</li>\n<li><strong>(4) $(\\neg C\\lor D)\\land(C\\lor\\neg D)$</strong>：后三位 $010(2),011(3),100(4),101(5)$，前两位加 $0,8,16,24 \\Rightarrow \\Pi(2\\sim 5, 10\\sim 13, 18\\sim 21, 26\\sim 29)$（16 个）。</li>\n<li><strong>(5) $(\\neg E\\lor A)\\land(\\neg E\\lor D)$</strong>：$A=0,E=1$（前 16 个中全部奇数：$1,3,5,7,9,11,13,15$）并上 $A=1,D=0,E=1$（$10001=17, 10101=21, 11001=25, 11101=29$）$\\Rightarrow \\Pi(1,3,5,7,9,11,13,15,17,21,25,29)$（12 个）。</li>\n</ol>"
            },
            {
              "title": "第 3 步：四段式查表，揪出唯一幸存者 $m_6$",
              "why": "把 $0\\sim 31$ 按每 8 个一段列出排查表，一目了然！",
              "detail": "<table class=\"mini-table\">\n<thead><tr><th>编号段</th><th>淘汰来源</th><th>幸存编号</th></tr></thead>\n<tbody>\n<tr><td><strong>16–23</strong></td><td>整段被 (1) $\\Pi(16\\sim 23)$ 团灭</td><td>无</td></tr>\n<tr><td><strong>24–31</strong></td><td>24被(2)灭；25被(5)灭；26–29被(4)灭；28–31被(3)灭</td><td>无</td></tr>\n<tr><td><strong>8–15</strong></td><td>8被(2)灭；9被(5)灭；10–13被(4)灭；12–15被(3)灭</td><td>无</td></tr>\n<tr class=\"hl-ok\"><td><strong>0–7</strong></td><td>0–3被(3)灭；2–5被(4)灭；7被(5)灭；<strong>6 不在任何 $\\Pi$ 中！</strong></td><td><strong>6</strong></td></tr>\n</tbody></table>\n故 $F \\Leftrightarrow \\Pi(0,\\dots,5,7,\\dots,31) \\Leftrightarrow \\Sigma(6) = m_6$。"
            },
            {
              "title": "第 4 步：将 $m_6$ 还原为 5 位二进制并验证",
              "why": "$6 = 0\\times 16 + 0\\times 8 + 1\\times 4 + 1\\times 2 + 0\\times 1 = 00110_2$，即 $C=1, D=1$，其余为 0。",
              "detail": "$m_6 = \\neg A\\land\\neg B\\land C\\land D\\land\\neg E \\Rightarrow$ <strong>看电视的人为 $C$ 和 $D$</strong>。<br>\n代回验证：(1)$A$没看真；(2)$D$看真；(3)$B$没看$C$看恰一人真；(4)$C,D$同看真；(5)$E$没看真。全部成立！"
            }
          ],
          "examAnswer": "解：设命题变项 $A, B, C, D, E$ 分别表示 $A, B, C, D, E$ 看了电视（顺序为 $A,B,C,D,E$）。<br>\n(1) $A\\to B \\Leftrightarrow \\neg A\\lor B \\Leftrightarrow \\Pi(16,\\dots,23)$；<br>\n(2) $D\\lor E \\Leftrightarrow \\Pi(0,4,8,12,16,20,24,28)$；<br>\n(3) $(B\\land\\neg C)\\lor(\\neg B\\land C) \\Leftrightarrow (B\\lor C)\\land(\\neg B\\lor\\neg C) \\Leftrightarrow \\Pi(0,\\dots,3,12,\\dots,19,28,\\dots,31)$；<br>\n(4) $C\\leftrightarrow D \\Leftrightarrow (\\neg C\\lor D)\\land(C\\lor\\neg D) \\Leftrightarrow \\Pi(2,\\dots,5,10,\\dots,13,18,\\dots,21,26,\\dots,29)$；<br>\n(5) $E\\to(A\\land D) \\Leftrightarrow (\\neg E\\lor A)\\land(\\neg E\\lor D) \\Leftrightarrow \\Pi(1,3,5,7,9,11,13,15,17,21,25,29)$。<br>\n五式合取 $F \\Leftrightarrow \\Pi(0,\\dots,5,7,\\dots,31) \\Leftrightarrow \\Sigma(6) = \\neg A\\land\\neg B\\land C\\land D\\land\\neg E$，唯一成真赋值为 $00110$。<br>\n答：看电视的人是 $C$ 和 $D$。",
          "rubric": [
            "正确设变项并译出 (1)~(5) 五条公式（官方标准：每条 1 分，共 5 分）",
            "正确写出五条条件的合取式 $F$（官方标准：1 分）",
            "正确求得各分式主合取范式并合取化出 $\\Pi(0,\\dots,5,7,\\dots,31) \\Leftrightarrow \\Sigma(6)$（官方标准：3 分）",
            "正确得出“看电视的人为 $C$ 和 $D$”（官方标准：1 分）"
          ],
          "pitfalls": [
            "条件(5) $E\\to(A\\land D)$ 展开成合取范式是 $(\\neg E\\lor A)\\land(\\neg E\\lor D)$，两个简单析取式的 $\\Pi$ 要取并集（共 12 项），别漏掉 17, 21, 25, 29！"
          ]
        }
      ],
      "test": [
        {
          "id": "T1-TE1",
          "title": "测试 1（3 变元真题）：出差人员选派方案",
          "source": "原题：[S02] 上海大学 2020–2021 冬《离散数学(一)》A 卷 题六（10分，含官方评分点）",
          "answerOrigin": "资料答案（已通过真值表穷举核验；原卷题干“四个人”系印刷笔误，实为三人）",
          "stem": "设 $A, B, C$ 分别表示选派 $A, B, C$ 三人出差，按下述三个条件选派人员出差：\n<ol>\n<li>若 $A$ 去，则 $B$ 和 $C$ 中要去一人（恰去一人）；</li>\n<li>$B$ 和 $C$ 不能都去；</li>\n<li>$C$ 去，则 $A$ 要留下（即 $A$ 不去）。</li>\n</ol>\n请用主范式的方法得到所有可行的选派方案。",
          "answer": "$F \\Leftrightarrow \\Pi(3,4,5,7) \\Leftrightarrow \\Sigma(0,1,2,6)$。共有 4 种选派方案：① 都不去；② 只派 $C$ 去；③ 只派 $B$ 去；④ 派 $A, B$ 去。",
          "steps": [
            "设 $A, B, C$ 分别表示派 $A, B, C$ 出差（位权 $4,2,1$）。符号化：① $A\\to((B\\land\\neg C)\\lor(\\neg B\\land C))$；② $\\neg(B\\land C)$；③ $C\\to\\neg A$。",
            "分别求主合取范式：① $A=1$ 且 $B=C \\Rightarrow 100(4), 111(7) \\Rightarrow \\Pi(4,7)$；② $B=C=1 \\Rightarrow 011(3), 111(7) \\Rightarrow \\Pi(3,7)$；③ $A=C=1 \\Rightarrow 101(5), 111(7) \\Rightarrow \\Pi(5,7)$。",
            "合取取并集：$F \\Leftrightarrow \\Pi(3,4,5,7)$，取补集得 $F \\Leftrightarrow \\Sigma(0,1,2,6) = m_0\\lor m_1\\lor m_2\\lor m_6$。",
            "成真赋值为 $000, 001, 010, 110$，对应 4 种方案：① 都不去；② 只派 $C$ 去；③ 只派 $B$ 去；④ 派 $A, B$ 去。"
          ],
          "rubric": [
            "正确符号化 ①②③ 三个条件（官方标准：每条 1 分，共 3 分）",
            "正确求出每条条件的 $\\Pi(4,7)$、$\\Pi(3,7)$、$\\Pi(5,7)$（官方标准：每条 1 分，共 3 分）",
            "正确合并得 $\\Pi(3,4,5,7) \\Leftrightarrow \\Sigma(0,1,2,6)$（官方标准：2 分）",
            "完整译出 4 种方案（含 $m_0$ 都不去）（官方标准：2 分）"
          ],
          "pitfalls": [
            "极易遗漏 $m_0(000)$ “都不去”方案——题干没有要求“至少派一人”，$000$ 满足全部三条条件！"
          ]
        },
        {
          "id": "T1-TE2",
          "title": "测试 2（4 变元进阶）：项目评审专家指派",
          "source": "自拟题（覆盖“除非…否则…”与条件排斥或，经 Python 穷举核验）",
          "answerOrigin": "自行推导参考答案（已通过 16 行真值表穷举核验）",
          "stem": "从 $A, B, C, D$ 四位专家中挑选若干人组成评审组，必须同时满足以下条件：\n<ol>\n<li>除非 $B$ 参加，否则 $A$ 不参加；</li>\n<li>$B$ 和 $C$ 不能都参加；</li>\n<li>$C$ 和 $D$ 至少有一人参加；</li>\n<li>若 $D$ 参加，则 $A$ 和 $B$ 中恰有一人参加；</li>\n<li>若 $A$ 不参加，则 $D$ 必须参加。</li>\n</ol>\n请用主范式求所有可行的评审组人选方案。",
          "answer": "$F \\Leftrightarrow \\Pi(0,1,2,3,4,6,7,8,9,10,11,12,13,14,15) \\Leftrightarrow \\Sigma(5) = \\neg A\\land B\\land\\neg C\\land D$。唯一可行方案：选派 $B$ 和 $D$ 参加。",
          "steps": [
            "设 $A,B,C,D$ 分别表示四位专家参加（位权 $8,4,2,1$）。符号化：① $A\\to B$；② $\\neg(B\\land C)$；③ $C\\lor D$；④ $D\\to((A\\land\\neg B)\\lor(\\neg A\\land B))$；⑤ $\\neg A\\to D$。",
            "分别求各条件的淘汰集 $\\Pi$：① $\\Pi(8,9,10,11)$；② $\\Pi(6,7,14,15)$；③ $\\Pi(0,4,8,12)$；④ $D=1$ 且 $A=B \\Rightarrow 0001(1),0011(3),1101(13),1111(15) \\Rightarrow \\Pi(1,3,13,15)$；⑤ $A=0,D=0 \\Rightarrow \\Pi(0,2,4,6)$。",
            "合并并集：8–15 全灭；0,2,4,6 被⑤灭，1,3 被④灭，7 被②灭，唯一余下 $5$。故 $F \\Leftrightarrow \\Sigma(5) = m_5$。",
            "$5 = 0101_2$，唯一方案为选派 $B$ 和 $D$ 参加。"
          ],
          "rubric": [
            "正确翻译“除非 $B$ 否则 $\\neg A$”为 $A\\to B$ 及其他 4 条公式（3分，建议得分点）",
            "正确求出 5 条条件各自的 $\\Pi$ 集（4分）",
            "正确合并得 $\\Sigma(5)$ 并译回“选派 $B$ 和 $D$”（3分）"
          ],
          "pitfalls": [
            "“除非 $B$，否则不 $A$”等价于 $\\neg B\\to\\neg A \\Leftrightarrow A\\to B$，切勿写反！"
          ]
        }
      ]
    },
    {
      "id": "T2",
      "rank": 2,
      "zeroOrder": 3,
      "zeroStage": "第 1 阶段 · 逻辑大题（紧接 T1 学习）",
      "name": "给前提与结论，在自然推理系统 P 中构造形式证明并写明依据",
      "tags": [
        "黑板必考大题五",
        "写出推理依据",
        "第2章 §2.4.2"
      ],
      "rankReason": "黑板明示必考大题且专门括号强调“写出依据”；在全部 4 套《离散(一)》历年卷出现 4/4 次，按步给分（每步 1–2 分）。",
      "conceptLesson": {
        "intro": "<strong>先试一步</strong>　已知“下雨就停赛”和“今天下雨”。怎样写出停赛的依据？<details class=\"starter\"><summary>核对思路</summary>令 p 表示下雨，q 表示停赛。<br>① p → q　前提<br>② p　前提<br>③ q　由①②，用假言推理。<br>若①改为 (p ∧ r) → q，就得先凑齐 p 和 r。训练题中先圈出箭头左边的整个式子，再找能推出它的行。</details>",
        "table": {
          "headers": [
            "高频规则名（直接写进依据栏）",
            "出牌口诀（手牌 → 新牌）",
            "大白话直觉"
          ],
          "rows": [
            [
              "<strong>前提引入 / 附加前提引入</strong>",
              "直接写前提；或结论是 $C\\to B$ 时把 $C$ 领进门",
              "亮出题目给的已知牌，或用 CP 规则借用前件 $C$"
            ],
            [
              "<strong>化简 / 合取引入</strong>",
              "$A\\land B \\Rightarrow A$；$A, B \\Rightarrow A\\land B$",
              "“两件事都真”可拆成单件；两张单牌可粘在一起"
            ],
            [
              "<strong>假言推理</strong>",
              "$A\\to B,\\ A \\Rightarrow B$",
              "顺推：有 $A$ 必有 $B$，现在 $A$ 真，故 $B$ 真"
            ],
            [
              "<strong>拒取式</strong>",
              "$A\\to B,\\ \\neg B \\Rightarrow \\neg A$",
              "倒推：有 $A$ 必有 $B$，现在 $B$ 假，故 $A$ 必假"
            ],
            [
              "<strong>析取三段论</strong>",
              "$A\\lor B,\\ \\neg B \\Rightarrow A$",
              "排除法：二选一，排掉一个，剩下那个必真"
            ],
            [
              "<strong>构造性二难</strong>",
              "$A\\lor C,\\ A\\to B,\\ C\\to D \\Rightarrow B\\lor D$",
              "分情况两条路：走 $A$ 得 $B$，走 $C$ 得 $D$，若 $B=D=r$ 再幂等得 $r$"
            ],
            [
              "<strong>置换规则</strong>（德摩根/双否/等价）",
              "$\\neg(A\\land B)\\Leftrightarrow\\neg A\\lor\\neg B$；$\\neg\\neg A\\Leftrightarrow A$；$A\\leftrightarrow B\\Leftrightarrow(A\\to B)\\land(B\\to A)$",
              "遇到否定括号或双向箭头 $\\leftrightarrow$，先置换拆壳再用！"
            ]
          ]
        },
        "visual": "<div class=\"ascii-box\">【3 秒选定证明策略决策树】\n\n看“结论”长什么样？\n  ├── 结论是蕴含式 C → B ──▶ 首选【附加前提法 (CP规则)】！把 C 当新前提，只推 B！\n  ├── 结论是单文字/合取，且前提里有单文字能一路撞开 ──▶ 用【直接法】顺推！\n  └── 直接推卡壳 / 结论很短（如 ¬q）──▶ 启用保底大招【归谬法】：把结论取反 ¬B 扔进前提，推出矛盾 A ∧ ¬A (0)！</div>",
        "decisionTree": [
          "<strong>第一步永远找“孤单单文字”或“合取式”</strong>（如 $p, \\neg s, p\\land s$），先把合取式“化简”拆开，拿单文字去撞含它的 $\\to$ 或 $\\lor$。",
          "<strong>遇到双向箭头 $X\\leftrightarrow Y$</strong>：不能直接拿来假言推理！先用<strong>等价等值式置换</strong>拆成 $(X\\to Y)\\land(Y\\to X)$，再<strong>化简</strong>取出需要的那一半！",
          "<strong>遇到 $A\\lor B$ 且手里没有 $\\neg A$ 或 $\\neg B$</strong>：看看前提里有没有 $A\\to R$ 和 $B\\to R$，有就触发<strong>构造性二难</strong>直接推出 $R\\lor R \\Leftrightarrow R$！"
        ]
      },
      "warmups": [
        {
          "q": "已知前提有 $p\\to q$ 和 $\\neg q$，推出 $\\neg p$ 应该写什么推理依据？",
          "a": "写<strong>“拒取式”</strong>（连同引用的两行编号，如 `①② 拒取式`）。注意：不能从 $p\\to q$ 和 $q$ 推出 $p$！"
        },
        {
          "q": "要证明结论是 $(p\\land s)\\to r$，用附加前提法（CP 规则）时，第 ① 行应该引入什么作为附加前提？最终要推到什么？",
          "a": "第 ① 行引入 $\\mathbf{p\\land s}$（依据写 `附加前提引入`），接着立刻化简成 $p$ 和 $s$，最终只需推到 $\\mathbf{r}$，最后可补写 $(p\\land s)\\to r$（依据 `CP规则`）！"
        },
        {
          "q": "前提中出现 $\\neg D \\leftrightarrow B$，想取出 $\\neg D \\to B$ 来用，中间必须经过哪两步？",
          "a": "① 先用<strong>等价等值式置换</strong>变为 $(\\neg D\\to B)\\land(B\\to\\neg D)$；② 再用<strong>化简</strong>取出 $\\neg D\\to B$。"
        }
      ],
      "signals": [
        "题干出现“在自然推理系统 P 中证明”、“用推理规则证明”",
        "给出一组中文陈述或若干前提公式，要求写出推理步骤及每步依据"
      ],
      "conditions": "文字题必先设肯定句命题变项并写明前提与结论；每一步必须规范写出“行号 + 公式 + 依据（引用行号 + 规则名）”。",
      "template": [
        "文字题先设肯定句变项（如 $p,q,r,s$），写出“前提：…”“结论：…”。",
        "根据结论形态选定策略：结论为 $C\\to B$ 选 CP 附加前提法；否则用直接法或归谬法。",
        "优先引入单文字/附加前提，拆解合取式（化简）与双向等价（等价置换+化简），连续碰撞推进。",
        "核对每一行右侧依据的行号引用是否 100% 准确。"
      ],
      "pitfalls": [
        "缺写推理依据直接丢掉一半以上步骤分！",
        "由 $\\neg r\\to p$ 与 $\\neg p$ 用拒取式严格得到 $\\neg\\neg r$，再经双重否定置换才得 $r$，不要跳步。",
        "构造性二难中若两个后件相同（均为 $r$），严格推出 $r\\lor r$，再加一步幂等律置换得 $r$。"
      ],
      "train": [
        {
          "id": "T2-TR1",
          "title": "训练 1（入门 · 直接法 & 归谬法双解）：含合取前件的自然推理",
          "source": "原题：[S03] 上海大学 2012–2013 秋《离散数学(一)》A 卷 题四(4)（10分，含官方双解）",
          "answerOrigin": "资料答案（已逐行核验）",
          "target": "掌握单文字破局法（析取三段论 + 拒取式 + 德摩根律置换）以及保底的归谬法完整写法。",
          "stem": "在自然推理系统 $P$ 中构造下面推理的证明（写出每步依据）：\n<br>前提：$(p \\land q) \\to r,\\ \\neg r \\lor s,\\ \\neg s,\\ p$\n<br>结论：$\\neg q$",
          "translation": [
            {
              "phrase": "单文字前提 $\\neg s$ 和 $p$",
              "symbol": "$\\neg s,\\ p$",
              "meaning": "最容易引发连锁反应的突破口",
              "clue": "先拿 $\\neg s$ 撞 $\\neg r\\lor s$"
            },
            {
              "phrase": "合取前件 $(p\\land q)\\to r$",
              "symbol": "$(p\\land q)\\to r$",
              "meaning": "后件被否定时，整体前件被否定",
              "clue": "得到 $\\neg(p\\land q)$ 后必用德摩根律拆开"
            },
            {
              "phrase": "结论 $\\neg q$",
              "symbol": "$\\neg q$",
              "meaning": "单个否定文字，不是蕴含式",
              "clue": "直接法可直达；亦可用归谬法引入 $q$ 撞矛盾"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步（直接法）：拿孤单牌 $\\neg s$ 撞 $\\neg r\\lor s$，再倒推撞 $(p\\land q)\\to r$",
              "why": "$\\neg r\\lor s$ 表示“$\\neg r$ 和 $s$ 至少真一个”。既然 $\\neg s$ 说 $s$ 假，剩下 $\\neg r$ 必真（析取三段论）；再由 $(p\\land q)\\to r$ 和 $\\neg r$ 倒推出 $\\neg(p\\land q)$（拒取式）！",
              "detail": "① $\\neg s$ （前提引入）<br>\n② $\\neg r \\lor s$ （前提引入）<br>\n③ $\\neg r$ （①② 析取三段论）<br>\n④ $(p\\land q)\\to r$ （前提引入）<br>\n⑤ $\\neg(p\\land q)$ （③④ 拒取式）"
            },
            {
              "title": "第 2 步（直接法）：用德摩根律拆开 $\\neg(p\\land q)$，再用 $p$ 收尾得 $\\neg q$",
              "why": "手里有 $\\neg(p\\land q)$ 和单牌 $p$，但否定号卡在括号外面没法直接碰！用德摩根律把否定号推入括号得 $\\neg p\\lor\\neg q$，再和 $p$（注意 $p\\Leftrightarrow\\neg(\\neg p)$）用析取三段论消掉 $\\neg p$，立得 $\\neg q$！",
              "detail": "⑥ $\\neg p \\lor \\neg q$ （⑤ 德摩根律置换）<br>\n⑦ $p$ （前提引入）<br>\n⑧ $\\neg q$ （⑥⑦ 析取三段论，得证！）"
            },
            {
              "title": "第 3 步（对照演练 · 归谬法）：引入结论否定 $q$，正推撞出 $s\\land\\neg s$",
              "why": "若考场上没想到德摩根律，直接把结论 $\\neg q$ 取反成 $q$ 当新前提，跟 $p$ 拼成 $p\\land q$ 一路顺推更轻松！",
              "detail": "<div class=\"proof-table\">\n<div><span>① $q$</span><span>结论的否定引入（归谬法）</span></div>\n<div><span>② $p$</span><span>前提引入</span></div>\n<div><span>③ $p \\land q$</span><span>①② 合取引入</span></div>\n<div><span>④ $(p \\land q) \\to r$</span><span>前提引入</span></div>\n<div><span>⑤ $r$</span><span>③④ 假言推理</span></div>\n<div><span>⑥ $\\neg r \\lor s$</span><span>前提引入</span></div>\n<div><span>⑦ $s$</span><span>⑤⑥ 析取三段论</span></div>\n<div><span>⑧ $\\neg s$</span><span>前提引入</span></div>\n<div><span>⑨ $s \\land \\neg s$（即 $0$）</span><span>⑦⑧ 合取引入，矛盾，故原结论有效</span></div>\n</div>"
            }
          ],
          "examAnswer": "证明（直接法）：\n<div class=\"proof-table\">\n<div><span>① $\\neg s$</span><span>前提引入</span></div>\n<div><span>② $\\neg r \\lor s$</span><span>前提引入</span></div>\n<div><span>③ $\\neg r$</span><span>①② 析取三段论</span></div>\n<div><span>④ $(p \\land q) \\to r$</span><span>前提引入</span></div>\n<div><span>⑤ $\\neg(p \\land q)$</span><span>③④ 拒取式</span></div>\n<div><span>⑥ $\\neg p \\lor \\neg q$</span><span>⑤ 德摩根律置换</span></div>\n<div><span>⑦ $p$</span><span>前提引入</span></div>\n<div><span>⑧ $\\neg q$</span><span>⑥⑦ 析取三段论</span></div>\n</div>\n故推理有效，$\\neg q$ 为有效结论。",
          "rubric": [
            "正确引入 $\\neg s, \\neg r\\lor s$ 并用析取三段论推出 $\\neg r$（官方按步给分，约 3 分）",
            "正确用拒取式推出 $\\neg(p\\land q)$ 并用德摩根律置换成 $\\neg p\\lor\\neg q$（约 4 分）",
            "引入 $p$ 并用析取三段论推出 $\\neg q$，每步依据含行号与规则名（约 3 分）"
          ],
          "pitfalls": [
            "切勿跳过第 ⑥ 步德摩根律置换直接从 $\\neg(p\\land q)$ 和 $p$ 写 $\\neg q$。",
            "用归谬法时，最后一行必须显式写出矛盾式 $s\\land\\neg s$（或 $0$）。"
          ]
        },
        {
          "id": "T2-TR2",
          "title": "训练 2（进阶 · 文字应用 + CP 附加前提法 + 化简）：体操运动员参赛推理",
          "source": "原题：[S05]《逻辑部分复习题》题 8(5)（按教材 §2.4 规则名规范化）",
          "answerOrigin": "资料答案（结合课件 §2.4 规则名规范化并核验）",
          "target": "掌握中文应用题先设肯定变项、再触发 CP 附加前提法 + 化简 + 连续假言推理的标准流水线。",
          "stem": "四位体操运动员 $A, B, C, D$ 应邀参加表演赛。今知：\n<br>如果 $A$ 参加，则若 $B$ 参加，$C$ 一定参加；\n<br>如果 $D$ 参加，则 $A$ 一定参加，$B$ 也一定参加。\n<br>用自然推理系统 $P$ 证明：如果 $D$ 参加，则 $C$ 一定参加。（写出每步依据）",
          "translation": [
            {
              "phrase": "A, B, C, D 参加比赛",
              "symbol": "$p, q, r, s$",
              "meaning": "均设为肯定陈述句命题变项",
              "clue": "先声明字母含义"
            },
            {
              "phrase": "若 A 参加，则若 B 参加，C 一定参加",
              "symbol": "$p\\to(q\\to r)$",
              "meaning": "嵌套蕴含式（右结合！）",
              "clue": "需依次拿到 $p$ 和 $q$ 才能剥出 $r$"
            },
            {
              "phrase": "若 D 参加，则 A 参加且 B 也参加",
              "symbol": "$s\\to(p\\land q)$",
              "meaning": "后件是合取式 $p\\land q$",
              "clue": "推出后立刻用“化简”拆成 $p$ 和 $q$"
            },
            {
              "phrase": "结论：若 D 参加，则 C 一定参加",
              "symbol": "$s\\to r$",
              "meaning": "蕴含式结论",
              "clue": "秒选 CP 附加前提法，引入 $s$ 改推 $r$！"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：把中文符号化为前提和结论",
              "why": "文字推理题若不写变项定义和形式结构，会直接扣掉 3–4 分基础分。",
              "detail": "设 $p$：$A$ 参加；$q$：$B$ 参加；$r$：$C$ 参加；$s$：$D$ 参加。<br>\n前提：$p \\to (q \\to r),\\ s \\to (p \\land q)$；<br>\n结论：$s \\to r$。"
            },
            {
              "title": "第 2 步：启动 CP 附加前提法，引入 $s$ 并拆出 $p, q$",
              "why": "结论是 $s\\to r$，直接把前件 $s$ 领进门当已知条件！拿 $s$ 撞 $s\\to(p\\land q)$ 得到 $p\\land q$，立刻用“化简”拆出两张单牌 $p$ 和 $q$！",
              "detail": "① $s$ （附加前提引入）<br>\n② $s\\to(p\\land q)$ （前提引入）<br>\n③ $p\\land q$ （①② 假言推理）<br>\n④ $p$ （③ 化简）<br>\n⑤ $q$ （③ 化简）"
            },
            {
              "title": "第 3 步：连续两次假言推理直达 $r$，并用 CP 规则收尾",
              "why": "拿 $p$ 剥掉 $p\\to(q\\to r)$ 的外壳得到 $q\\to r$，再拿 $q$ 剥掉它得到 $r$，最后由 CP 规则合回 $s\\to r$！",
              "detail": "⑥ $p\\to(q\\to r)$ （前提引入）<br>\n⑦ $q\\to r$ （④⑥ 假言推理）<br>\n⑧ $r$ （⑤⑦ 假言推理）<br>\n⑨ $s\\to r$ （①⑧ CP规则）"
            }
          ],
          "examAnswer": "证明：设 $p$：$A$ 参加，$q$：$B$ 参加，$r$：$C$ 参加，$s$：$D$ 参加。<br>\n前提：$p\\to(q\\to r),\\ s\\to(p\\land q)$；结论：$s\\to r$。\n<div class=\"proof-table\">\n<div><span>① $s$</span><span>附加前提引入</span></div>\n<div><span>② $s \\to (p \\land q)$</span><span>前提引入</span></div>\n<div><span>③ $p \\land q$</span><span>①② 假言推理</span></div>\n<div><span>④ $p$</span><span>③ 化简</span></div>\n<div><span>⑤ $q$</span><span>③ 化简</span></div>\n<div><span>⑥ $p \\to (q \\to r)$</span><span>前提引入</span></div>\n<div><span>⑦ $q \\to r$</span><span>④⑥ 假言推理</span></div>\n<div><span>⑧ $r$</span><span>⑤⑦ 假言推理</span></div>\n<div><span>⑨ $s \\to r$</span><span>①⑧ CP规则（附加前提证明法）</span></div>\n</div>\n故推理有效，如果 $D$ 参加，则 $C$ 一定参加。",
          "rubric": [
            "正确设命题变项，写出前提 $p\\to(q\\to r), s\\to(p\\land q)$ 与结论 $s\\to r$（3分，建议得分点）",
            "正确使用附加前提引入 $s$，推出 $p\\land q$ 并分别化简出 $p$ 与 $q$（4分）",
            "两次假言推理推出 $r$ 并由 CP 规则得出 $s\\to r$，依据规范（3分）"
          ],
          "pitfalls": [
            "切勿把 $p\\to(q\\to r)$ 错写成 $(p\\to q)\\to r$，两者真值表完全不同！",
            "不要省略“化简”步骤就直接从 $p\\land q$ 跳到 $p$。"
          ]
        },
        {
          "id": "T2-TR3",
          "title": "训练 3（综合 · $\\leftrightarrow$ 拆解 + 构造性二难 + 拒取式）：全规则综合演练",
          "source": "自拟综合题（专门对齐测试集 2006A 的 $\\leftrightarrow$ 拆解与 2005A 的构造性二难，经真值表验证有效）",
          "answerOrigin": "自行推导参考答案（已通过 Python 16 行穷举核验有效）",
          "target": "一次性打通测试集剩余两大高频规则：双向等价 $\\leftrightarrow$ 的置换拆解与化简、构造性二难 + 幂等律、拒取式。",
          "stem": "在自然推理系统 $P$ 中构造下面推理的证明（写出每步依据）：\n<br>前提：$p \\lor q,\\ \\neg r \\leftrightarrow p,\\ q \\to \\neg r,\\ s \\to r$\n<br>结论：$\\neg s$",
          "translation": [
            {
              "phrase": "析取式 $p\\lor q$ 且无单文字",
              "symbol": "$p\\lor q$",
              "meaning": "走 $p$ 或走 $q$ 两条路",
              "clue": "立刻想到【构造性二难】！"
            },
            {
              "phrase": "双向等价 $\\neg r \\leftrightarrow p$",
              "symbol": "$\\neg r\\leftrightarrow p$",
              "meaning": "$(\\neg r\\to p)\\land(p\\to\\neg r)$",
              "clue": "先等价置换，再化简取出 $p\\to\\neg r$！"
            },
            {
              "phrase": "同后件 $p\\to\\neg r$ 与 $q\\to\\neg r$",
              "symbol": "$\\neg r\\lor\\neg r \\Leftrightarrow \\neg r$",
              "meaning": "两条路都指向 $\\neg r$",
              "clue": "构造性二难 + 幂等律直出 $\\neg r$！"
            },
            {
              "phrase": "由 $s\\to r$ 与 $\\neg r$ 推 $\\neg s$",
              "symbol": "$s\\to r,\\ \\neg r \\Rightarrow \\neg s$",
              "meaning": "经典拒取式收尾",
              "clue": "一步出结论 $\\neg s$"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：把双向等价 $\\neg r\\leftrightarrow p$ 拆壳，取出 $p\\to\\neg r$",
              "why": "看到前提里有 $p\\lor q$ 和 $q\\to\\neg r$，就差一条 $p\\to\\neg r$ 就能凑齐构造性二难！它正好藏在 $\\neg r\\leftrightarrow p$ 里！",
              "detail": "① $\\neg r \\leftrightarrow p$ （前提引入）<br>\n② $(\\neg r \\to p) \\land (p \\to \\neg r)$ （① 等价等值式置换）<br>\n③ $p \\to \\neg r$ （② 化简）"
            },
            {
              "title": "第 2 步：发动【构造性二难】+ 幂等律，两路合一推出 $\\neg r$",
              "why": "现在手里齐活了：$p\\lor q$、$p\\to\\neg r$、$q\\to\\neg r$！按标准构造性二难 $(A\\to B)\\land(C\\to D)\\land(A\\lor C)\\Rightarrow B\\lor D$，这里 $B=D=\\neg r$，先推 $\\neg r\\lor\\neg r$，再幂等得 $\\neg r$！",
              "detail": "④ $p \\lor q$ （前提引入）<br>\n⑤ $q \\to \\neg r$ （前提引入）<br>\n⑥ $\\neg r \\lor \\neg r$ （③④⑤ 构造性二难）<br>\n⑦ $\\neg r$ （⑥ 幂等律置换）"
            },
            {
              "title": "第 3 步：拿 $\\neg r$ 撞 $s\\to r$，一步拒取式搞定 $\\neg s$",
              "why": "后件 $r$ 被 $\\neg r$ 否定，直接由拒取式推出前件的否定 $\\neg s$！",
              "detail": "⑧ $s \\to r$ （前提引入）<br>\n⑨ $\\neg s$ （⑦⑧ 拒取式，得证！）"
            },
            {
              "title": "迁移练习 · 撤销假设",
              "why": "自拟，以下为自行推导。由 A∨B、A→C、D→(B→C) 证 D→(C∨E)。假设 D 后缺哪条箭头？",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>① 暂设 D。② 由①和第三前提用假言推理得 B→C。③ 用前两前提及②作构造性二难得 C∨C。④ 由③幂等得 C。⑤ 由④附加得 C∨E。⑥ 撤销①，用条件证明法把①到⑤写成 D→(C∨E)。</details>"
            }
          ],
          "examAnswer": "证明：\n<div class=\"proof-table\">\n<div><span>① $\\neg r \\leftrightarrow p$</span><span>前提引入</span></div>\n<div><span>② $(\\neg r \\to p) \\land (p \\to \\neg r)$</span><span>① 等价等值式置换</span></div>\n<div><span>③ $p \\to \\neg r$</span><span>② 化简</span></div>\n<div><span>④ $p \\lor q$</span><span>前提引入</span></div>\n<div><span>⑤ $q \\to \\neg r$</span><span>前提引入</span></div>\n<div><span>⑥ $\\neg r \\lor \\neg r$</span><span>③④⑤ 构造性二难</span></div>\n<div><span>⑦ $\\neg r$</span><span>⑥ 幂等律置换</span></div>\n<div><span>⑧ $s \\to r$</span><span>前提引入</span></div>\n<div><span>⑨ $\\neg s$</span><span>⑦⑧ 拒取式</span></div>\n</div>\n故推理有效，$\\neg s$ 为有效结论。",
          "rubric": [
            "正确用等价等值式置换 $\\neg r\\leftrightarrow p$ 并化简得 $p\\to\\neg r$（3分，建议得分点）",
            "正确联用 $p\\lor q, p\\to\\neg r, q\\to\\neg r$ 执行构造性二难得 $\\neg r\\lor\\neg r$ 并由幂等律置换得 $\\neg r$（4分）",
            "正确引入 $s\\to r$ 并由拒取式得 $\\neg s$，所有行号依据准确无误（3分）"
          ],
          "pitfalls": [
            "不可跳过第 ②③ 步直接从 $\\neg r\\leftrightarrow p$ 取用 $p\\to\\neg r$！",
            "若同时出现否定后的双重否定（如 $\\neg\\neg D$），记得补一步“双重否定律置换”得到 $D$。"
          ]
        }
      ],
      "test": [
        {
          "id": "T2-TE1",
          "title": "测试 1（近年真题）：星期三测验推理",
          "source": "原题：[S02] 上海大学 2020–2021 冬《离散数学(一)》A 卷 题七（10分，含官方评分点）",
          "answerOrigin": "资料答案（已逐行核验）",
          "stem": "如果今天是星期三，那么我有一次离散数学或数字逻辑测验；如果离散数学老师有事，那么没有离散数学测验。\n<br>用自然推理系统 $P$ 证明：今天是星期三且离散数学老师有事，所以，我有一次数字逻辑测验。（写出每步依据）",
          "answer": "设 $p$: 今天是星期三，$q$: 有离散数学测验，$r$: 有数字逻辑测验，$s$: 离散数学老师有事。前提：$p\\to(q\\lor r),\\ s\\to\\neg q$；结论：$(p\\land s)\\to r$。引入 $p\\land s$ 化简得 $p, s$，两次假言推理得 $q\\lor r$ 与 $\\neg q$，析取三段论得 $r$，由 CP 规则得证。",
          "steps": [
            "设 $p$: 今天是星期三，$q$: 我有一次离散数学测验，$r$: 我有一次数字逻辑测验，$s$: 离散数学老师有事。前提：$p\\to(q\\lor r),\\ s\\to\\neg q$；结论：$(p\\land s)\\to r$。",
            "① $p\\land s$（附加前提引入）；② $p$（①化简）；③ $s$（①化简）；",
            "④ $p\\to(q\\lor r)$（前提引入）；⑤ $q\\lor r$（②④假言推理）；",
            "⑥ $s\\to\\neg q$（前提引入）；⑦ $\\neg q$（③⑥假言推理）；⑧ $r$（⑤⑦析取三段论）；⑨ $(p\\land s)\\to r$（①⑧ CP规则）。"
          ],
          "rubric": [
            "正确设变项（1分），写出前提（2分）与结论（1分）（官方标准共 4 分）",
            "正确附加前提引入 $p\\land s$ 并化简出 $p$ 与 $s$（官方标准：3 分，每步 1 分）",
            "两次假言推理分别得 $q\\lor r$ 与 $\\neg q$（官方标准：2 分，每步 1 分）",
            "析取三段论得 $r$ 并完整写出依据（官方标准：1 分）"
          ],
          "pitfalls": [
            "切勿漏写“化简”步骤就直接从 $p\\land s$ 和 $p\\to(q\\lor r)$ 跳到 $q\\lor r$。"
          ]
        },
        {
          "id": "T2-TE2",
          "title": "测试 2（真题含双向等价）：带 $\\leftrightarrow$ 的推理证明",
          "source": "原题：[S03] 上海大学 2006–2007 春《离散数学(一)》A 卷 题六（10分）",
          "answerOrigin": "资料答案（改用教材 §2.4 规则名称并逐行核验）",
          "stem": "在自然推理系统 $P$ 中证明（写出每步依据）：\n<br>前提：$A \\to \\neg B,\\ A \\lor C,\\ \\neg D \\leftrightarrow B$\n<br>结论：$\\neg C \\to D$",
          "answer": "用附加前提法引入 $\\neg C$，结合 $A\\lor C$ 得 $A$，再由 $A\\to\\neg B$ 得 $\\neg B$；将 $\\neg D\\leftrightarrow B$ 置换并化简出 $\\neg D\\to B$，与 $\\neg B$ 用拒取式得 $\\neg\\neg D$，双重否定置换得 $D$，由 CP 规则证得 $\\neg C\\to D$。",
          "steps": [
            "① $\\neg C$（附加前提引入）；② $A\\lor C$（前提引入）；③ $A$（①②析取三段论）；",
            "④ $A\\to\\neg B$（前提引入）；⑤ $\\neg B$（③④假言推理）；",
            "⑥ $\\neg D\\leftrightarrow B$（前提引入）；⑦ $(\\neg D\\to B)\\land(B\\to\\neg D)$（⑥等价等值式置换）；",
            "⑧ $\\neg D\\to B$（⑦化简）；⑨ $\\neg\\neg D$（⑤⑧拒取式）；⑩ $D$（⑨双重否定律置换）；⑪ $\\neg C\\to D$（①⑩ CP规则）。"
          ],
          "rubric": [
            "正确采用 CP 规则引入附加前提 $\\neg C$ 并推得 $A$ 和 $\\neg B$（4分，建议得分点）",
            "正确用等价等值式拆解 $\\neg D\\leftrightarrow B$ 并化简得 $\\neg D\\to B$（3分）",
            "用拒取式得 $\\neg\\neg D$、双重否定置换得 $D$ 并由 CP 规则完成证明（3分）"
          ],
          "pitfalls": [
            "不要把 $\\neg D\\leftrightarrow B$ 不经置换就直接当成 $\\neg D\\to B$ 使用，必须先写出等价等值式置换再化简！"
          ]
        },
        {
          "id": "T2-TE3",
          "title": "测试 3（真题含构造性二难）：合用 CP 与二难推理",
          "source": "原题：[S03] 上海大学 2005–2006 春《离散数学(一)》A 卷 题三(2)",
          "answerOrigin": "资料答案（改用教材 §2.4 规则名称并逐行核验）",
          "stem": "在自然推理系统 $P$ 中，用附加前提法（CP 规则）证明（写出每步依据）：\n<br>前提：$p \\lor q,\\ p \\to r,\\ s \\to (q \\to r)$\n<br>结论：$s \\to r$",
          "answer": "引入附加前提 $s$，与 $s\\to(q\\to r)$ 用假言推理得 $q\\to r$；结合前提 $p\\lor q$ 与 $p\\to r$，由构造性二难得 $r\\lor r$，幂等律置换得 $r$，由 CP 规则得证 $s\\to r$。",
          "steps": [
            "① $s$（附加前提引入）；② $s\\to(q\\to r)$（前提引入）；③ $q\\to r$（①②假言推理）；",
            "④ $p\\lor q$（前提引入）；⑤ $p\\to r$（前提引入）；",
            "⑥ $r\\lor r$（③④⑤构造性二难规则）；⑦ $r$（⑥幂等律置换）；⑧ $s\\to r$（①⑦ CP规则）。"
          ],
          "rubric": [
            "正确引入附加前提 $s$ 并用假言推理得 $q\\to r$（3分，建议得分点）",
            "正确联用 $p\\lor q, p\\to r, q\\to r$ 使用构造性二难推出 $r\\lor r$ 并经幂等律置换得 $r$（5分）",
            "由 CP 规则得出 $s\\to r$，每步依据规范（2分）"
          ],
          "pitfalls": [
            "标准构造性二难推出的是 $r\\lor r$，务必补写一步幂等律置换得 $r$！"
          ]
        }
      ]
    },
    {
      "id": "T3",
      "rank": 3,
      "zeroOrder": 7,
      "zeroStage": "第 3 阶段 · 图论大题（先学 T8 图论基础再学本题）",
      "name": "给有向图，用邻接矩阵幂次求通路/回路数、可达矩阵并判连通性",
      "tags": [
        "黑板必考大题六",
        "教材 例6.10",
        "第6章 §6.3"
      ],
      "rankReason": "黑板明示必考大题且直接点名教材例 6.10；在全部 4 套《离散(二)》历年卷出现 4/4 次，纯机械矩阵运算、稳拿满分。",
      "conceptLesson": {
        "intro": "<strong>先试一步</strong>　只有三条箭头 A → B、B → C、A → C。从 A 恰走两步到 C 有几种走法？<details class=\"starter\"><summary>核对思路</summary>直达只走一步。按中间点 A、B、C 的顺序，第一步可走的次数为 [0,1,1]，从这些点再走到 C 的次数为 [1,1,0]。对应相乘配对两段路，再求和合并不同中间点，得 0×1 + 1×1 + 1×0 = 1。这就是邻接矩阵的 A 行乘 C 列。</details>",
        "table": {
          "headers": [
            "概念/矩阵",
            "数学定义（$n$ 阶图）",
            "读数口诀（考场直接用）",
            "极易踩错点"
          ],
          "rows": [
            [
              "<strong>邻接矩阵 $A$</strong>",
              "$a_{ij}$ = $v_i\\to v_j$ 的有向边条数",
              "行是起点、列是终点；环填对角线、平行边填重数",
              "写完立刻验算：<strong>全体元素之和 = 总边数 $m$</strong>"
            ],
            [
              "<strong>幂矩阵 $A^l$</strong>",
              "普通实数矩阵连乘 $l$ 次（$A^2=A\\cdot A$ 等）",
              "$a_{ij}^{(l)}$ = $v_i\\to v_j$ 长为 $l$ 通路数；全矩阵和=总通路；主对角线和=总回路",
              "<strong>绝不是布尔乘法</strong>！里面可以出现 2, 3, 4, 6！"
            ],
            [
              "<strong>累加矩阵 $B_l$</strong>",
              "$B_l = A + A^2 + \\dots + A^l$",
              "求“长度 $\\le l$”的通路/回路总数，直接累加 $A\\sim A^l$ 对应位置或对角线",
              "长度 $\\le 4$ 的回路要把 $A^1,A^2,A^3,A^4$ 四条对角线全加！"
            ],
            [
              "<strong>可达矩阵 $P$</strong>",
              "先算 $B_{n-1}=A+\\dots+A^{n-1}$，再改写为 0/1",
              "① 非零全改 1；② <strong>主对角线强制全改 1</strong>",
              "4 阶图加到 $A^3$，<strong>5 阶图必须加到 $A^4$</strong>！"
            ],
            [
              "<strong>连通性分类</strong>",
              "强连通 $\\subset$ 单向连通 $\\subset$ 弱连通",
              "强连通 $\\iff P$ 全为 1；单向连通 $\\iff \\forall i\\neq j,\\ p_{ij}+p_{ji}\\ge 1$",
              "若图存在经<strong>全部顶点</strong>的有向回路 $\\Rightarrow$ 必强连通（$P$ 全 1）！"
            ]
          ]
        },
        "visual": "<div class=\"ascii-box\">【零基础矩阵乘法防错绝招：行线性组合法】\n\n算 M · A 的第 i 行时，把 M 的第 i 行当成“菜谱系数”去加 A 的各行！\n例：若左矩阵第 4 行是 [1, 0, 2, 0]\n   👉 乘积的第 4 行 = 1 × (A的第1行) + 0 × (A的第2行) + 2 × (A的第3行) + 0 × (A的第4行)！\n比逐格点乘快 3 倍，尤其当某行只有一个 1（如 [0,0,1,0]）时，直接照抄 A 的第 3 行即可！</div>",
        "decisionTree": [
          "<strong>步骤 1</strong>：写 $A$ 并用“元素总和 = 边数”验收（无向图顺手验证 $A$ 对称且行和 = 顶点度数）。",
          "<strong>步骤 2</strong>：按题目问到的最高长度 $l$（或求可达矩阵所需的 $n-1$，二者取大）逐次算出 $A^2, A^3, \\dots$。",
          "<strong>步骤 3</strong>：按教材定理 6.6（定义意义下，区分起点）直接读数，再由 $B_{n-1}$ 改写 $P$（主对角线全 1）判连通性。"
        ]
      },
      "warmups": [
        {
          "q": "若 4 阶有向图的邻接矩阵 $A$ 中第 1 行是 $[1, 2, 1, 0]$，这表示从顶点 $v_1$ 出发有哪些边？$v_1$ 的出度是多少？",
          "a": "表示 $v_1$ 有 1 个自环（$v_1\\to v_1$）、2 条平行边指向 $v_2$、1 条边指向 $v_3$，不指向 $v_4$；出度 $d^+(v_1) = 1+2+1+0 = \\mathbf{4}$。"
        },
        {
          "q": "在计算 5 阶有向图的可达矩阵 $P$ 时，$B_{n-1}$ 至少需要加到 $A$ 的几次幂？改写 $P$ 时若 $B_{n-1}$ 主对角线上某个位置是 0，应该写成 0 还是 1？",
          "a": "5 阶图 $n-1=4$，必须加到 $\\mathbf{A^4}$（即 $B_4 = A+A^2+A^3+A^4$）；写 $P$ 时主对角线<strong>必须全部强制写成 1</strong>（任何顶点到自身 0 步可达）。"
        },
        {
          "q": "若某 4 阶有向图的可达矩阵 $P$ 中，上三角全为 1、主对角线全为 1、下三角全为 0，它是强连通的吗？是单向连通的吗？",
          "a": "因为 $P$ 中存在 0，所以<strong>不是强连通</strong>；但任意不同两点 $i<j$ 都有 $p_{ij}=1$（至少单向可达），所以<strong>是单向连通</strong>！"
        }
      ],
      "signals": [
        "给出 4 阶或 5 阶有向图（或无向图），要求用邻接矩阵求通路数、回路数、可达矩阵 $P$ 与强/单向连通性"
      ],
      "conditions": "严格按教材定理 6.6（定义意义下，区分起点与平行边）用普通实数矩阵乘法计算；求 $P$ 须计算至 $B_{n-1}$ 且强制令所有 $p_{ii}=1$。",
      "template": [
        "写邻接矩阵 $A$，立即核对“元素总和 = 总边数”。",
        "用行线性组合法逐次算出 $A^2, A^3, \\dots$。",
        "对照矩阵读出指定两点通路数 $a_{ij}^{(l)}$、总通路 $\\sum a_{ij}^{(l)}$、总回路 $\\sum a_{ii}^{(l)}$ 及累加回路数。",
        "算 $B_{n-1}=A+\\dots+A^{n-1}$，非零改 1 + 主对角线全改 1 得 $P$。",
        "由 $P$ 判强连通（全 1）与单向连通（$\\forall i\\neq j,\\ p_{ij}+p_{ji}\\ge 1$）。"
      ],
      "pitfalls": [
        "算 $A^l$ 绝不能用布尔乘法！",
        "写 $P$ 绝不能忘把主对角线 0 改成 1；5 阶图必须加到 $B_4$（不能只加到 $B_3$）！",
        "区分“长为 4 的回路”（只加 $A^4$ 对角线）和“长度 $\\le 4$ 的回路”（$A^1\\sim A^4$ 四条对角线全加）。"
      ],
      "train": [
        {
          "id": "T3-TR1",
          "title": "训练 1（核心母题 · 黑板点名原题）：教材例 6.10 / 2013A 题八",
          "source": "原题：[S07] 教材 P148–149 例 6.10 & [S04] 2013–2014 春《离散数学(二)》A 卷 题八（10分）",
          "answerOrigin": "资料答案（已通过 Python 矩阵运算逐元素核验）",
          "target": "彻底练透含自环与平行边的 4 阶有向图：写 $A$、手算 $A^2\\sim A^4$、读单点通路/总通路/累加回路、求 $P$ 与单向连通判定。",
          "svg": "<svg viewBox=\"0 0 330 210\" class=\"graph-svg\" aria-label=\"例6.10有向图\">\n  <defs>\n    <marker id=\"arr1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e3a5f\"/>\n    </marker>\n  </defs>\n  <path d=\"M 93 52 C 59 10, 141 10, 107 52\" fill=\"none\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr1)\"/>\n  <path d=\"M 93 72 C 73 108, 73 132, 93 158\" fill=\"none\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr1)\"/>\n  <path d=\"M 107 72 C 127 108, 127 132, 107 158\" fill=\"none\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr1)\"/>\n  <line x1=\"113\" y1=\"68\" x2=\"240\" y2=\"158\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr1)\"/>\n  <line x1=\"116\" y1=\"168\" x2=\"235\" y2=\"168\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr1)\"/>\n  <path d=\"M 259 154 C 279 122, 279 98, 259 74\" fill=\"none\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr1)\"/>\n  <path d=\"M 245 74 C 225 106, 225 130, 245 154\" fill=\"none\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr1)\"/>\n  <circle cx=\"100\" cy=\"60\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"100\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₁</text>\n  <circle cx=\"100\" cy=\"168\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"100\" y=\"173\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₂</text>\n  <circle cx=\"252\" cy=\"168\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"252\" y=\"173\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₃</text>\n  <circle cx=\"252\" cy=\"60\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"252\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₄</text>\n  <text x=\"14\" y=\"118\" font-size=\"11\" fill=\"#475569\">平行边×2</text>\n  <text x=\"100\" y=\"18\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">环</text>\n</svg>",
          "stem": "给定如上图所示的 4 阶有向图 $D = \\langle V, E\\rangle$，通过邻接矩阵求解下列问题：\n<ol>\n<li>$v_1$ 到 $v_4$ 长为 3 的通路共有多少条？$v_4$ 到 $v_1$ 长为 3 的通路有多少条？</li>\n<li>长为 4 的通路共有多少条？其中长为 4 的回路共有多少条？</li>\n<li>长度小于等于 4 的回路共有多少条？</li>\n<li>求出该图的可达矩阵 $P$；</li>\n<li>判断该图是否是强连通的、是否是单向连通的。</li>\n</ol>",
          "translation": [
            {
              "phrase": "4 阶有向图（含 1 环、1 对平行边）",
              "symbol": "$n=4,\\ m=7$",
              "meaning": "邻接矩阵为 $4\\times 4$，全元素和必为 7",
              "clue": "求可达矩阵需加到 $B_{n-1}=B_3$"
            },
            {
              "phrase": "$v_1\\to v_4$ 与 $v_4\\to v_1$ 长为 3 通路",
              "symbol": "$a_{14}^{(3)},\\ a_{41}^{(3)}$",
              "meaning": "查 $A^3$ 的第1行第4列与第4行第1列",
              "clue": "注意起点在行、终点在列"
            },
            {
              "phrase": "长 4 通路总数 / 回路总数",
              "symbol": "$\\sum a_{ij}^{(4)},\\ \\sum a_{ii}^{(4)}$",
              "meaning": "$A^4$ 全元素和 / 主对角线和",
              "clue": "主对角线共 4 个数"
            },
            {
              "phrase": "长度 $\\le 4$ 的回路总数",
              "symbol": "$\\sum_{l=1}^4 \\operatorname{tr}(A^l)$",
              "meaning": "$A^1,A^2,A^3,A^4$ 主对角线之和再相加",
              "clue": "千万别漏 $A^1$ 的自环！"
            },
            {
              "phrase": "可达矩阵 $P$ 与强/单向连通",
              "symbol": "$B_3 \\to P$",
              "meaning": "非零改 1 + 主对角线全改 1",
              "clue": "全 1 强连通；$p_{ij}+p_{ji}\\ge 1$ 单向连通"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：看图逐行写出邻接矩阵 $A$ 并用总边数验算",
              "why": "按 $v_1, v_2, v_3, v_4$ 顺序，逐行只看“从它指出的箭头”；写完立刻加总所有元素核对等于 7 条边！",
              "detail": "<ul>\n<li>$v_1$ 出发：自环 $1$、指向 $v_2$ 有 $2$ 条平行边、指向 $v_3$ 有 $1$ 条 $\\Rightarrow [1, 2, 1, 0]$；</li>\n<li>$v_2$ 出发：仅指向 $v_3$ 有 $1$ 条 $\\Rightarrow [0, 0, 1, 0]$；</li>\n<li>$v_3$ 出发：仅指向 $v_4$ 有 $1$ 条 $\\Rightarrow [0, 0, 0, 1]$；</li>\n<li>$v_4$ 出发：仅指向 $v_3$ 有 $1$ 条 $\\Rightarrow [0, 0, 1, 0]$。</li>\n</ul>\n$$A = \\begin{bmatrix} 1 & 2 & 1 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}\\qquad (\\text{验算总和 } 4+1+1+1 = 7 = m\\ \\checkmark)$$"
            },
            {
              "title": "第 2 步：零跳步逐行算出 $A^2, A^3, A^4$（行线性组合法）",
              "why": "记住 A 的第 1~4 行分别记为 $r_1=[1,2,1,0],\\ r_2=[0,0,1,0],\\ r_3=[0,0,0,1],\\ r_4=[0,0,1,0]$。每乘一次 $A$，就是按左矩阵每行的系数去加 $r_1,r_2,r_3,r_4$！",
              "detail": "<strong>① 算 $A^2 = A\\cdot A$：</strong>\n<ul>\n<li>第 1 行：$1\\cdot r_1 + 2\\cdot r_2 + 1\\cdot r_3 = [1,2,1,0]+[0,0,2,0]+[0,0,0,1] = [1, 2, 3, 1]$；</li>\n<li>第 2 行：$r_3 = [0,0,0,1]$；第 3 行：$r_4 = [0,0,1,0]$；第 4 行：$r_3 = [0,0,0,1]$。</li>\n</ul>\n<strong>② 算 $A^3 = A^2\\cdot A$：</strong>\n<ul>\n<li>第 1 行：$1\\cdot r_1 + 2\\cdot r_2 + 3\\cdot r_3 + 1\\cdot r_4 = [1,2,1,0]+[0,0,2,0]+[0,0,0,3]+[0,0,1,0] = [1, 2, 4, 3]$；</li>\n<li>第 2 行：$r_4 = [0,0,1,0]$；第 3 行：$r_3 = [0,0,0,1]$；第 4 行：$r_4 = [0,0,1,0]$。</li>\n</ul>\n<strong>③ 算 $A^4 = A^3\\cdot A$：</strong>\n<ul>\n<li>第 1 行：$1\\cdot r_1 + 2\\cdot r_2 + 4\\cdot r_3 + 3\\cdot r_4 = [1,2,1,0]+[0,0,2,0]+[0,0,0,4]+[0,0,3,0] = [1, 2, 6, 4]$；</li>\n<li>第 2 行：$r_3 = [0,0,0,1]$；第 3 行：$r_4 = [0,0,1,0]$；第 4 行：$r_3 = [0,0,0,1]$。</li>\n</ul>\n$$A^2 = \\begin{bmatrix} 1 & 2 & 3 & 1 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix},\\quad A^3 = \\begin{bmatrix} 1 & 2 & 4 & 3 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix},\\quad A^4 = \\begin{bmatrix} 1 & 2 & 6 & 4 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}$$"
            },
            {
              "title": "第 3 步：逐格读取第 (1)(2)(3) 问的精确数值",
              "why": "直接把每个加数都写出来，避免口算加错。",
              "detail": "<ul>\n<li><strong>(1)</strong> 查 $A^3$：$a_{14}^{(3)} = \\mathbf{3}$，$a_{41}^{(3)} = \\mathbf{0}$。</li>\n<li><strong>(2)</strong> 查 $A^4$：总通路 $= (1+2+6+4) + 1 + 1 + 1 = 13 + 3 = \\mathbf{16}$ 条；主对角线和 $= 1 + 0 + 1 + 1 = \\mathbf{3}$ 条回路。</li>\n<li><strong>(3)</strong> 长度 $\\le 4$ 的回路总数：\n$$\\operatorname{tr}(A)+\\operatorname{tr}(A^2)+\\operatorname{tr}(A^3)+\\operatorname{tr}(A^4) = (1+0+0+0)+(1+0+1+1)+(1+0+0+0)+(1+0+1+1) = 1+3+1+3 = \\mathbf{8}\\text{ 条}$$</li>\n</ul>"
            },
            {
              "title": "第 4 步：算 $B_3$ 改写可达矩阵 $P$ 并判定强/单向连通",
              "why": "4 阶图算到 $B_3 = A+A^2+A^3$；注意 $B_3$ 的 $(2,2)$ 是 0，但 $P$ 的 $p_{22}$ 必须强制改为 1！",
              "detail": "$$B_3 = A+A^2+A^3 = \\begin{bmatrix} 3 & 6 & 8 & 4 \\\\ 0 & 0 & 2 & 1 \\\\ 0 & 0 & 1 & 2 \\\\ 0 & 0 & 2 & 1 \\end{bmatrix} \\Longrightarrow P = \\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 0 & 1 & 1 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$$\n<ul>\n<li>因 $P$ 中含 0（如 $p_{21}=0$），故<strong>不是强连通图</strong>；</li>\n<li>对任意 $i\\neq j$，上三角全为 1，必有 $p_{ij}=1$ 或 $p_{ji}=1$，故<strong>是单向连通图</strong>！</li>\n</ul>"
            }
          ],
          "examAnswer": "解：写出邻接矩阵 $A$ 并依次计算 $A^2, A^3, A^4$：\n$$A=\\begin{bmatrix}1&2&1&0\\\\0&0&1&0\\\\0&0&0&1\\\\0&0&1&0\\end{bmatrix},\\ A^2=\\begin{bmatrix}1&2&3&1\\\\0&0&0&1\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix},\\ A^3=\\begin{bmatrix}1&2&4&3\\\\0&0&1&0\\\\0&0&0&1\\\\0&0&1&0\\end{bmatrix},\\ A^4=\\begin{bmatrix}1&2&6&4\\\\0&0&0&1\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}$$\n(1) 由 $a_{14}^{(3)}=3,\\ a_{41}^{(3)}=0$，$v_1$ 到 $v_4$ 长为 3 的通路有 3 条，$v_4$ 到 $v_1$ 长为 3 的通路有 0 条；<br>\n(2) $A^4$ 全体元素之和为 $16$，主对角线之和为 $3$，故长为 4 的通路共 16 条，其中回路 3 条；<br>\n(3) 长度 $\\le 4$ 的回路共有 $\\sum_{l=1}^4\\sum_{i=1}^4 a_{ii}^{(l)} = 1+3+1+3 = 8$ 条；<br>\n(4) $B_3 = A+A^2+A^3 = \\begin{bmatrix}3&6&8&4\\\\0&0&2&1\\\\0&0&1&2\\\\0&0&2&1\\end{bmatrix}$，非零元素及主对角线改为 1 得可达矩阵 $P=\\begin{bmatrix}1&1&1&1\\\\0&1&1&1\\\\0&0&1&1\\\\0&0&1&1\\end{bmatrix}$；<br>\n(5) 因 $P$ 不全为 1，故不是强连通的；但对任意 $i\\neq j$ 均有 $p_{ij}=1$ 或 $p_{ji}=1$，故是单向连通的。",
          "rubric": [
            "正确写出邻接矩阵 $A$ 并准确算出 $A^2, A^3, A^4$（4分，建议得分点；2013A 原卷每小问 2 分）",
            "正确读出 (1)(2)(3) 各问数值：3 与 0、16 与 3、8（3分）",
            "正确求出 $B_3$ 与主对角线全为 1 的可达矩阵 $P$（2分）",
            "正确判定非强连通、单向连通并简述依据（1分）"
          ],
          "pitfalls": [
            "求 $P$ 时极易忘记把 $p_{22}=0$ 改成 $1$！",
            "第 (3) 问最容易忘记加 $A^1$ 的主对角线（自环 1 条）而错算成 7 条。"
          ]
        },
        {
          "id": "T3-TR2",
          "title": "训练 2（进阶 · 课件原例）：含入度为 0 顶点的 4 阶有向图",
          "source": "原题：[S10] 封卫兵课件《第6章.3》P12 例题（补充可达矩阵与连通性判定）",
          "answerOrigin": "资料答案（连通性部分为自行补充，全部经 Python 核验）",
          "target": "强化“全 0 列（入度为 0 顶点）”结构特征对各次幂和可达矩阵的影响，零跳步完成矩阵乘法与连通分类。",
          "svg": "<svg viewBox=\"0 0 320 210\" class=\"graph-svg\" aria-label=\"课件6.3 P12有向图\">\n  <defs>\n    <marker id=\"arr2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e3a5f\"/>\n    </marker>\n  </defs>\n  <path d=\"M 78 52 C 44 10, 126 10, 92 52\" fill=\"none\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr2)\"/>\n  <line x1=\"101\" y1=\"60\" x2=\"219\" y2=\"60\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr2)\"/>\n  <line x1=\"237\" y1=\"76\" x2=\"237\" y2=\"150\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr2)\"/>\n  <line x1=\"224\" y1=\"158\" x2=\"98\" y2=\"70\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr2)\"/>\n  <line x1=\"85\" y1=\"152\" x2=\"85\" y2=\"78\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr2)\"/>\n  <path d=\"M 101 162 C 145 144, 177 144, 221 162\" fill=\"none\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr2)\"/>\n  <path d=\"M 101 174 C 145 192, 177 192, 221 174\" fill=\"none\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr2)\"/>\n  <circle cx=\"85\" cy=\"60\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"85\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₁</text>\n  <circle cx=\"237\" cy=\"60\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"237\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₂</text>\n  <circle cx=\"237\" cy=\"168\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"237\" y=\"173\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₃</text>\n  <circle cx=\"85\" cy=\"168\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"85\" y=\"173\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₄</text>\n  <text x=\"161\" y=\"201\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">平行边×2 (v₄→v₃)</text>\n</svg>",
          "stem": "对如上图所示的 4 阶有向图 $D$，写出邻接矩阵 $A$ 并求：\n<ol>\n<li>$v_1$ 到 $v_2$、$v_1$ 到 $v_3$ 长度为 3 的通路各有多少条？$v_1$ 到自身长度为 3 的回路有多少条？</li>\n<li>$D$ 中长度为 3 的通路共有多少条？其中回路有多少条？</li>\n<li>求 $D$ 的可达矩阵 $P$，并判断 $D$ 是强连通、单向连通还是弱连通。</li>\n</ol>",
          "translation": [
            {
              "phrase": "4 阶有向图（$v_1$ 有环，$v_4\\to v_3$ 双边）",
              "symbol": "$n=4,\\ m=7$",
              "meaning": "无边指向 $v_4 \\Rightarrow$ 第 4 列全为 0",
              "clue": "所有 $A^k$ 第 4 列必全为 0"
            },
            {
              "phrase": "$v_1\\to v_2,\\ v_1\\to v_3,\\ v_1\\to v_1$ 长 3",
              "symbol": "$a_{12}^{(3)},\\ a_{13}^{(3)},\\ a_{11}^{(3)}$",
              "meaning": "查 $A^3$ 第 1 行对应格",
              "clue": "只需算到 $A^3$"
            },
            {
              "phrase": "可达矩阵 $P$ 与连通分类",
              "symbol": "$B_3 = A+A^2+A^3 \\to P$",
              "meaning": "非零改 1，主对角线全改 1",
              "clue": "特别注意 $p_{44}$ 要改成 1！"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：写出邻接矩阵 $A$ 并检查边数",
              "why": "逐行写出出边，注意 $v_4\\to v_3$ 填 2。",
              "detail": "$r_1=[1,1,0,0]$，$r_2=[0,0,1,0]$，$r_3=[1,0,0,0]$，$r_4=[1,0,2,0]$。<br>\n$$A = \\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 1 & 0 & 2 & 0 \\end{bmatrix}\\qquad (\\text{元素和 } 2+1+1+3 = 7 = m\\ \\checkmark)$$"
            },
            {
              "title": "第 2 步：逐行算出 $A^2$ 和 $A^3$",
              "why": "用行线性组合法写清每行来源，零跳步计算：",
              "detail": "<strong>① $A^2 = A\\cdot A$：</strong><br>\n• 第 1 行 $= r_1+r_2 = [1,1,1,0]$；第 2 行 $= r_3 = [1,0,0,0]$；<br>\n• 第 3 行 $= r_1 = [1,1,0,0]$；第 4 行 $= r_1+2r_3 = [1,1,0,0]+[2,0,0,0] = [3,1,0,0]$。<br>\n<strong>② $A^3 = A^2\\cdot A$：</strong><br>\n• 第 1 行 $= r_1+r_2+r_3 = [2,1,1,0]$；第 2 行 $= r_1 = [1,1,0,0]$；<br>\n• 第 3 行 $= r_1+r_2 = [1,1,1,0]$；第 4 行 $= 3r_1+r_2 = [3,3,0,0]+[0,0,1,0] = [3,3,1,0]$。<br>\n$$A^2 = \\begin{bmatrix} 1 & 1 & 1 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 1 & 1 & 0 & 0 \\\\ 3 & 1 & 0 & 0 \\end{bmatrix},\\quad A^3 = \\begin{bmatrix} 2 & 1 & 1 & 0 \\\\ 1 & 1 & 0 & 0 \\\\ 1 & 1 & 1 & 0 \\\\ 3 & 3 & 1 & 0 \\end{bmatrix}$$"
            },
            {
              "title": "第 3 步：读出 (1)(2) 全部 5 个数值",
              "why": "直接读 $A^3$ 对应格、全表和与对角线和。",
              "detail": "<ul>\n<li><strong>(1)</strong> $a_{12}^{(3)} = \\mathbf{1}$，$a_{13}^{(3)} = \\mathbf{1}$，$a_{11}^{(3)} = \\mathbf{2}$。</li>\n<li><strong>(2)</strong> 总通路 $= (2+1+1)+(1+1)+(1+1+1)+(3+3+1) = 4+2+3+7 = \\mathbf{16}$ 条；<br>\n回路数 $= 2+1+1+0 = \\mathbf{4}$ 条。</li>\n</ul>"
            },
            {
              "title": "第 4 步：算 $B_3$ 得 $P$ 并完成连通性分类",
              "why": "加完 $B_3$ 后，右下角 $b_{44}^{(3)}=0$，写 $P$ 时务必把 $p_{44}$ 改成 1！",
              "detail": "$$B_3 = A+A^2+A^3 = \\begin{bmatrix} 4 & 3 & 2 & 0 \\\\ 2 & 1 & 1 & 0 \\\\ 3 & 2 & 1 & 0 \\\\ 7 & 4 & 3 & 0 \\end{bmatrix} \\Longrightarrow P = \\begin{bmatrix} 1 & 1 & 1 & 0 \\\\ 1 & 1 & 1 & 0 \\\\ 1 & 1 & 1 & 0 \\\\ 1 & 1 & 1 & 1 \\end{bmatrix}$$\n第 4 列含 0 $\\Rightarrow$ <strong>非强连通</strong>；但第 4 行全为 1 且前 3 点互相可达，故对任意 $i\\neq j$ 至少一方向为 1 $\\Rightarrow$ <strong>单向连通</strong>（从而也弱连通）。"
            },
            {
              "title": "迁移练习 · 五点链的截断位置",
              "why": "自拟，以下为自行推导。给 1→2→3→4→5。只看前三次幂能判定 1 到不了 5 吗？加边 3→1 后怎样核对长三回路？",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>原链从 1 走一至四步依次只到 2、3、4、5，因此前三次幂的 (1,5) 都是 0，第四次才是 1。删去绕圈段不影响可达性，五点最多查四步，另计原地可达。加边后 1231、2312、3123 各贡献一次，4、5 不能返回，三次幂对角线为 1、1、1、0、0，合计 3。</details>"
            }
          ],
          "examAnswer": "解：写出邻接矩阵并计算幂次：\n$$A=\\begin{bmatrix}1&1&0&0\\\\0&0&1&0\\\\1&0&0&0\\\\1&0&2&0\\end{bmatrix},\\ A^2=\\begin{bmatrix}1&1&1&0\\\\1&0&0&0\\\\1&1&0&0\\\\3&1&0&0\\end{bmatrix},\\ A^3=\\begin{bmatrix}2&1&1&0\\\\1&1&0&0\\\\1&1&1&0\\\\3&3&1&0\\end{bmatrix}$$\n(1) $v_1\\to v_2$ 长为 3 的通路有 1 条，$v_1\\to v_3$ 有 1 条，$v_1$ 到自身长为 3 的回路有 2 条；<br>\n(2) $D$ 中长为 3 的通路共有 $4+2+3+7=16$ 条，其中回路有 $2+1+1+0=4$ 条；<br>\n(3) $B_3 = A+A^2+A^3 = \\begin{bmatrix}4&3&2&0\\\\2&1&1&0\\\\3&2&1&0\\\\7&4&3&0\\end{bmatrix}$，故可达矩阵 $P=\\begin{bmatrix}1&1&1&0\\\\1&1&1&0\\\\1&1&1&0\\\\1&1&1&1\\end{bmatrix}$。因 $P$ 不全为 1，故不是强连通图；因 $\\forall i\\neq j$ 有 $p_{ij}=1$ 或 $p_{ji}=1$，故为单向连通图（亦为弱连通图）。",
          "rubric": [
            "正确写出 $A$ 及 $A^2, A^3$（5分，建议得分点）",
            "正确答出 (1)(2) 的 5 个数值：1, 1, 2, 16, 4（2分）",
            "正确求出 $B_3$ 与可达矩阵 $P$（含 $p_{44}=1$）并准确判为非强连通、单向连通（3分）"
          ],
          "pitfalls": [
            "千万不要因为 $v_4$ 入度为 0 就把 $p_{44}$ 误写成 0！"
          ]
        },
        {
          "id": "T3-TR3",
          "title": "训练 3（变体 · 无向图 + 通路列举 + 全 1 可达矩阵）：教材例 6.11（修正版）",
          "source": "原题：[S10] 课件《第6章.3》P7 例题 & [S07] 教材 P149 例 6.11（采用课件已修正的 4 条版本）",
          "answerOrigin": "资料答案（已核验；修正教材 P149 正文将 $a_{12}^{(3)}=4$ 误印成 3 的笔误）",
          "target": "掌握无向简单图对称相邻矩阵算法、学会按第 2 步分支不重不漏地罗列全部通路与回路，并理解全 1 可达矩阵。",
          "svg": "<svg viewBox=\"0 0 300 185\" class=\"graph-svg\" aria-label=\"例6.11无向图\">\n  <line x1=\"85\" y1=\"45\" x2=\"85\" y2=\"145\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"85\" y1=\"45\" x2=\"215\" y2=\"45\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"85\" y1=\"145\" x2=\"215\" y2=\"45\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"85\" y1=\"145\" x2=\"215\" y2=\"145\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <circle cx=\"85\" cy=\"45\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"85\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₁</text>\n  <circle cx=\"85\" cy=\"145\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"85\" y=\"150\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₂</text>\n  <circle cx=\"215\" cy=\"145\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"215\" y=\"150\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₃</text>\n  <circle cx=\"215\" cy=\"45\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"215\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₄</text>\n</svg>",
          "stem": "写出如上图所示 4 阶无向简单图 $G$ 的相邻矩阵 $A$，计算 $A^2, A^3$，并求：\n<ol>\n<li>$v_1$ 到 $v_2$ 长度为 3 的通路有多少条？请具体列举；</li>\n<li>$v_1$ 到自身长度为 3 的回路有多少条？请具体列举；</li>\n<li>写出 $G$ 的可达矩阵 $P$，并说明连通性。</li>\n</ol>",
          "translation": [
            {
              "phrase": "4 阶无向简单图（4 条边）",
              "symbol": "$A^T = A$",
              "meaning": "每条无向边在 $(i,j)$ 和 $(j,i)$ 各填 1",
              "clue": "各行和 = 顶点度数 $2,3,1,2$"
            },
            {
              "phrase": "具体列举长为 3 的通路/回路",
              "symbol": "$a_{12}^{(3)},\\ a_{11}^{(3)}$",
              "meaning": "允许重复走边（如折返 $v_1v_2v_1v_2$）",
              "clue": "先由 $A^3$ 确定条数，再按第 2 步穷举"
            },
            {
              "phrase": "可达矩阵 $P$",
              "symbol": "$B_3 \\to P$",
              "meaning": "连通无向图任意两点互通",
              "clue": "$P$ 必为全 1 矩阵"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：写出对称相邻矩阵 $A$ 并核对度数",
              "why": "4 条无向边 $(v_1,v_2),(v_1,v_4),(v_2,v_3),(v_2,v_4)$，对称填 1，每行和刚好等于各点度数。",
              "detail": "$$A = \\begin{bmatrix} 0 & 1 & 0 & 1 \\\\ 1 & 0 & 1 & 1 \\\\ 0 & 1 & 0 & 0 \\\\ 1 & 1 & 0 & 0 \\end{bmatrix}\\qquad (\\text{行和 } 2, 3, 1, 2 = \\text{各点度数}\\ \\checkmark)$$"
            },
            {
              "title": "第 2 步：利用对称性逐行算出 $A^2$ 和 $A^3$",
              "why": "对称矩阵的任意次幂仍是对称矩阵！且无向简单图 $A^2$ 主对角线必等于各点度数 $2,3,1,2$，天然自带验算！",
              "detail": "<strong>① $A^2 = A\\cdot A$：</strong><br>\n• 第 1 行 $= r_2+r_4 = [2,1,1,1]$；第 2 行 $= r_1+r_3+r_4 = [1,3,0,1]$；<br>\n• 第 3 行 $= r_2 = [1,0,1,1]$；第 4 行 $= r_1+r_2 = [1,1,1,2]$。<br>\n<strong>② $A^3 = A^2\\cdot A$：</strong><br>\n• 第 1 行 $= 2r_1+r_2+r_3+r_4 = [0,2,0,2]+[1,0,1,1]+[0,1,0,0]+[1,1,0,0] = [2,4,1,3]$；<br>\n• 第 2 行 $= r_1+3r_2+r_4 = [4,2,3,4]$；第 3 行 $= r_1+r_3+r_4 = [1,3,0,1]$；第 4 行 $= r_1+r_2+r_3+2r_4 = [3,4,1,2]$。\n$$A^2 = \\begin{bmatrix} 2 & 1 & 1 & 1 \\\\ 1 & 3 & 0 & 1 \\\\ 1 & 0 & 1 & 1 \\\\ 1 & 1 & 1 & 2 \\end{bmatrix},\\quad A^3 = \\begin{bmatrix} 2 & 4 & 1 & 3 \\\\ 4 & 2 & 3 & 4 \\\\ 1 & 3 & 0 & 1 \\\\ 3 & 4 & 1 & 2 \\end{bmatrix}$$"
            },
            {
              "title": "第 3 步：按条数一一列举全部通路与回路，并写出全 1 可达矩阵 $P$",
              "why": "已知 $a_{12}^{(3)}=4,\\ a_{11}^{(3)}=2$，按第 1 步从 $v_1$ 出发去 $v_2$ 或 $v_4$ 分类枚举，保证 1 条不少：",
              "detail": "<ul>\n<li><strong>(1) $v_1\\to v_2$ 长 3 通路（4 条）</strong>：<br>\n• 第 1 步去 $v_2$，第 2 步去 $v_2$ 的三个邻居之一再折回 $v_2$：$v_1v_2v_1v_2,\\ v_1v_2v_3v_2,\\ v_1v_2v_4v_2$（3 条）；<br>\n• 第 1 步去 $v_4$，第 2 步必须去 $v_1$ 再到 $v_2$：$v_1v_4v_1v_2$（1 条）。合计 <strong>4 条</strong>！</li>\n<li><strong>(2) $v_1\\to v_1$ 长 3 回路（2 条）</strong>：沿三角形正反绕圈：$v_1v_2v_4v_1,\\ v_1v_4v_2v_1$。</li>\n<li><strong>(3) 可达矩阵</strong>：$B_3 = A+A^2+A^3$ 所有元素均 $>0$，故 $P$ 为 <strong>4 阶全 1 矩阵</strong>，说明 $G$ 是连通图。</li>\n</ul>"
            }
          ],
          "examAnswer": "解：相邻矩阵及幂次为：\n$$A=\\begin{bmatrix}0&1&0&1\\\\1&0&1&1\\\\0&1&0&0\\\\1&1&0&0\\end{bmatrix},\\ A^2=\\begin{bmatrix}2&1&1&1\\\\1&3&0&1\\\\1&0&1&1\\\\1&1&1&2\\end{bmatrix},\\ A^3=\\begin{bmatrix}2&4&1&3\\\\4&2&3&4\\\\1&3&0&1\\\\3&4&1&2\\end{bmatrix}$$\n(1) 由 $a_{12}^{(3)}=4$，$v_1$ 到 $v_2$ 长为 3 的通路共有 4 条：$v_1v_2v_1v_2,\\ v_1v_2v_3v_2,\\ v_1v_2v_4v_2,\\ v_1v_4v_1v_2$；<br>\n(2) 由 $a_{11}^{(3)}=2$，$v_1$ 到自身长为 3 的回路共有 2 条：$v_1v_2v_4v_1,\\ v_1v_4v_2v_1$；<br>\n(3) 因 $B_3 = A+A^2+A^3$ 元素全正，故可达矩阵 $P$ 为 4 阶全 1 矩阵，$G$ 为连通无向图。",
          "rubric": [
            "正确写出对称相邻矩阵 $A$ 及 $A^2, A^3$（5分，建议得分点）",
            "正确读出 4 条与 2 条并完整列举（3分）",
            "正确写出全 1 可达矩阵 $P$ 并说明连通性（2分）"
          ],
          "pitfalls": [
            "列举无向图通路时，切勿漏掉允许重复走边的折返通路（如 $v_1v_2v_4v_2$）！"
          ]
        }
      ],
      "test": [
        {
          "id": "T3-TE1",
          "title": "测试 1（5 阶真题改编）：5 阶有向图通路数与强连通判定",
          "source": "改编自：[S04] 上海大学 2006–2007 秋《离散数学(二)》A 卷 题三（统一按教材定义意义口径并补充第(3)问）",
          "answerOrigin": "资料矩阵已核验，按现行教材定理 6.6 口径给出定义意义回路数并经 Python 验证",
          "svg": "<svg viewBox=\"0 0 360 195\" class=\"graph-svg\" aria-label=\"2006A题三五阶有向图\">\n  <defs>\n    <marker id=\"arr3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e3a5f\"/>\n    </marker>\n  </defs>\n  <line x1=\"76\" y1=\"45\" x2=\"162\" y2=\"45\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr3)\"/>\n  <line x1=\"196\" y1=\"45\" x2=\"282\" y2=\"45\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr3)\"/>\n  <line x1=\"171\" y1=\"59\" x2=\"128\" y2=\"136\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr3)\"/>\n  <line x1=\"291\" y1=\"59\" x2=\"248\" y2=\"136\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr3)\"/>\n  <line x1=\"111\" y1=\"136\" x2=\"68\" y2=\"59\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr3)\"/>\n  <line x1=\"136\" y1=\"150\" x2=\"222\" y2=\"150\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr3)\"/>\n  <line x1=\"231\" y1=\"136\" x2=\"188\" y2=\"59\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr3)\"/>\n  <circle cx=\"60\" cy=\"45\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"60\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₁</text>\n  <circle cx=\"180\" cy=\"45\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"180\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₂</text>\n  <circle cx=\"300\" cy=\"45\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"300\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₃</text>\n  <circle cx=\"120\" cy=\"150\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"120\" y=\"155\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₄</text>\n  <circle cx=\"240\" cy=\"150\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"240\" y=\"155\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₅</text>\n</svg>",
          "stem": "对如上图所示 5 阶有向图 $D = \\langle V, E\\rangle$，通过邻接矩阵 $A$（按教材定理 6.6 定义意义下，区分起点）解答下列问题：\n<ol>\n<li>写出邻接矩阵 $A$，并求从 $v_4$ 到 $v_5$ 长度为 4 的通路有多少条？</li>\n<li>求 $D$ 中长度为 3 的通路总数与回路总数（按定义意义，即 $\\sum a_{ii}^{(3)}$）；</li>\n<li>求 $D$ 的可达矩阵 $P$，并判断 $D$ 是否强连通。</li>\n</ol>",
          "answer": "(1) $v_4\\to v_5$ 长为 4 的通路有 4 条；(2) 长为 3 的通路共 15 条，定义意义下回路共 9 条（对应 3 个不同有向三元圈）；(3) $P$ 为 5 阶全 1 矩阵，$D$ 是强连通图。",
          "steps": [
            "写邻接矩阵（7条边）：$$A=\\begin{bmatrix}0&1&0&0&0\\\\0&0&1&1&0\\\\0&0&0&0&1\\\\1&0&0&0&1\\\\0&1&0&0&0\\end{bmatrix}$$",
            "逐次计算幂次：$$A^2=\\begin{bmatrix}0&0&1&1&0\\\\1&0&0&0&2\\\\0&1&0&0&0\\\\0&2&0&0&0\\\\0&0&1&1&0\\end{bmatrix},\\quad A^3=\\begin{bmatrix}1&0&0&0&2\\\\0&3&0&0&0\\\\0&0&1&1&0\\\\0&0&2&2&0\\\\1&0&0&0&2\\end{bmatrix},\\quad A^4=\\begin{bmatrix}0&3&0&0&0\\\\0&0&3&3&0\\\\1&0&0&0&2\\\\2&0&0&0&4\\\\0&3&0&0&0\\end{bmatrix}$$",
            "(1) 由 $a_{45}^{(4)}=4$，从 $v_4$ 到 $v_5$ 长为 4 的通路有 4 条；(2) $A^3$ 全元素和 $=15$ 条通路，主对角线和 $=1+3+1+2+2=9$ 条定义意义回路。",
            "(3) 计算 $B_4 = A+A^2+A^3+A^4$，所有元素均大于 0，故可达矩阵 $P$ 为 5 阶全 1 矩阵，$D$ 是强连通图。"
          ],
          "rubric": [
            "正确写出 $A$ 及 $A^2, A^3, A^4$（5分，建议得分点）",
            "正确求出 $a_{45}^{(4)}=4$ 与长为 3 的通路数 15、回路数 9（3分）",
            "正确求得全 1 可达矩阵 $P$ 并判定为强连通（2分）"
          ],
          "pitfalls": [
            "5 阶图求可达矩阵需加到 $B_4 = A+A^2+A^3+A^4$（$n-1=4$），不能只加到 $A^3$！"
          ]
        },
        {
          "id": "T3-TE2",
          "title": "测试 2（5 阶真题改编）：5 阶有向图长为 3 通路/回路与可达矩阵",
          "source": "改编自：[S04] 上海大学 2007–2008 秋《离散数学(二)》A 卷 题八（统一按教材定义意义口径并补充可达性）",
          "answerOrigin": "资料矩阵已核验，按现行教材定理 6.6 口径核对并经 Python 验证",
          "svg": "<svg viewBox=\"0 0 360 195\" class=\"graph-svg\" aria-label=\"2007A题八五阶有向图\">\n  <defs>\n    <marker id=\"arr4\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e3a5f\"/>\n    </marker>\n  </defs>\n  <line x1=\"76\" y1=\"45\" x2=\"162\" y2=\"45\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr4)\"/>\n  <line x1=\"74\" y1=\"53\" x2=\"225\" y2=\"141\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr4)\"/>\n  <line x1=\"196\" y1=\"45\" x2=\"282\" y2=\"45\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr4)\"/>\n  <line x1=\"291\" y1=\"59\" x2=\"248\" y2=\"136\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr4)\"/>\n  <line x1=\"111\" y1=\"136\" x2=\"68\" y2=\"59\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr4)\"/>\n  <line x1=\"128\" y1=\"136\" x2=\"171\" y2=\"59\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr4)\"/>\n  <line x1=\"224\" y1=\"150\" x2=\"138\" y2=\"150\" stroke=\"#1e3a5f\" stroke-width=\"2\" marker-end=\"url(#arr4)\"/>\n  <circle cx=\"60\" cy=\"45\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"60\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₁</text>\n  <circle cx=\"180\" cy=\"45\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"180\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₂</text>\n  <circle cx=\"300\" cy=\"45\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"300\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₃</text>\n  <circle cx=\"120\" cy=\"150\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"120\" y=\"155\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₄</text>\n  <circle cx=\"240\" cy=\"150\" r=\"16\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"240\" y=\"155\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3a8a\">v₅</text>\n</svg>",
          "stem": "对如上图所示 5 阶有向图 $D = \\langle V, E\\rangle$，求解下列问题（按教材定理 6.6 定义意义下计数）：\n<ol>\n<li>写出邻接矩阵 $A$，并计算 $A^2, A^3$；</li>\n<li>求 $D$ 中长度为 3 的通路总数与回路总数，并写出构成长为 3 的回路所经过的顶点圈；</li>\n<li>判断 $D$ 是否是强连通图，并写出可达矩阵 $P$。</li>\n</ol>",
          "answer": "(1) 见解析；(2) 长为 3 的通路共 12 条，定义意义下回路共 3 条（均对应三元圈 $v_1\\to v_5\\to v_4\\to v_1$）；(3) $P$ 为 5 阶全 1 矩阵，$D$ 是强连通图。",
          "steps": [
            "写邻接矩阵（7条边）：$$A=\\begin{bmatrix}0&1&0&0&1\\\\0&0&1&0&0\\\\0&0&0&0&1\\\\1&1&0&0&0\\\\0&0&0&1&0\\end{bmatrix}$$",
            "计算幂次：$$A^2=\\begin{bmatrix}0&0&1&1&0\\\\0&0&0&0&1\\\\0&0&0&1&0\\\\0&1&1&0&1\\\\1&1&0&0&0\\end{bmatrix},\\quad A^3=\\begin{bmatrix}1&1&0&0&1\\\\0&0&0&1&0\\\\1&1&0&0&0\\\\0&0&1&1&1\\\\0&1&1&0&1\\end{bmatrix},\\quad A^4=\\begin{bmatrix}0&1&1&1&1\\\\1&1&0&0&0\\\\0&1&1&0&1\\\\1&1&0&1&1\\\\0&0&1&1&1\\end{bmatrix}$$",
            "(2) $A^3$ 全元素和 $= 12$ 条通路；主对角线和 $= 1+0+0+1+1 = 3$ 条定义意义回路（同属三元圈 $v_1\\to v_5\\to v_4\\to v_1$）。",
            "(3) $B_4 = A+A^2+A^3+A^4$ 元素全正（或观察存在经过所有顶点的回路 $v_1\\to v_2\\to v_3\\to v_5\\to v_4\\to v_1$），故 $P$ 为 5 阶全 1 矩阵，$D$ 为强连通图。"
          ],
          "rubric": [
            "正确写出 $A$（3分）及 $A^2, A^3$（3分）（参考原卷评分点）",
            "正确求得长为 3 的通路数 12、回路数 3 并写出三元圈（2分）",
            "正确写出全 1 可达矩阵 $P$ 并说明强连通（2分）"
          ],
          "pitfalls": [
            "存在经过全部顶点的有向回路（如 $v_1\\to v_2\\to v_3\\to v_5\\to v_4\\to v_1$）是检验强连通的超快方法！"
          ]
        }
      ]
    },
    {
      "id": "T4",
      "rank": 4,
      "zeroOrder": 5,
      "zeroStage": "第 2 阶段 · 函数大题（先学 T6 关系与函数基础再学本题）",
      "name": "给两个函数的复合，证明单射、满射或双射相关命题",
      "tags": [
        "黑板必考大题七",
        "右复合红线",
        "第5章 §5.2"
      ],
      "rankReason": "黑板明示必考大题“函数复合、单射、满射证明”；在全部 4 套《离散(一)》历年卷出现 4/4 次，但极易混淆右复合顺序，专项训练防崩盘收益极高。",
      "conceptLesson": {
        "intro": "<strong>先试一步</strong>　先用 f 把 1 和 2 都送到 a，再用 g 把 a 送到红色。第二步能让两个输入得到不同颜色吗？<details class=\"starter\"><summary>核对思路</summary>同一输入 a 经过函数 g 只能得到一个输出。不同输入总有不同输出叫单射，这里复合函数失去了单射性。本课程写 (f ∘ g)(x) = g(f(x))，先左后右。要证明第一步没有合并输入，可先设 f(x₁) = f(x₂)，再对两边同时用 g。</details>",
        "table": {
          "headers": [
            "性质（对 $h:X\\to Y$）",
            "数学定义（背死起手式）",
            "大白话比喻",
            "如何证“不是”该性质"
          ],
          "rows": [
            [
              "<strong>单射</strong>",
              "$\\forall x_1,x_2\\in X,\\ h(x_1)=h(x_2)\\Rightarrow x_1=x_2$",
              "一夫一妻：不同输入绝不撞车",
              "找一对 $x_1\\neq x_2$ 使 $h(x_1)=h(x_2)$"
            ],
            [
              "<strong>满射</strong>",
              "$\\forall y\\in Y,\\ \\exists x\\in X$ 使 $h(x)=y$",
              "靶子 $Y$ 上每个点都被打中",
              "反证法：假设满射，推出已知非满射的函数也满射，矛盾！"
            ],
            [
              "<strong>双射</strong>",
              "既是单射又是满射",
              "完美一一对应（此时才存在反函数）",
              "证不单或不满即可"
            ],
            [
              "<strong>前管单、后管满</strong>",
              "$f\\circ g$ 单 $\\Rightarrow f$ 单；$f\\circ g$ 满 $\\Rightarrow g$ 满",
              "第一关 $f$ 管不撞车；第二关 $g$ 管覆盖满",
              "若要反推 $f$ 满需加“$g$ 单”；反推 $g$ 单需加“$f$ 满”"
            ]
          ]
        },
        "visual": "<svg viewBox=\"0 0 420 130\" class=\"graph-svg\" style=\"max-width:440px\" aria-label=\"右复合三集合传送带示意图\">\n  <defs>\n    <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1d4ed8\"/>\n    </marker>\n    <marker id=\"arrG\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0f766e\"/>\n    </marker>\n  </defs>\n  <ellipse cx=\"65\" cy=\"65\" rx=\"42\" ry=\"44\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n  <ellipse cx=\"210\" cy=\"65\" rx=\"42\" ry=\"44\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/>\n  <ellipse cx=\"355\" cy=\"65\" rx=\"42\" ry=\"44\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"65\" y=\"15\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">集合 A</text>\n  <text x=\"210\" y=\"15\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f766e\">中间集合 B</text>\n  <text x=\"355\" y=\"15\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#b45309\">目标集合 C</text>\n  <text x=\"65\" y=\"70\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">x</text>\n  <text x=\"210\" y=\"70\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">y = f(x)</text>\n  <text x=\"355\" y=\"70\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">z = g(f(x))</text>\n  <line x1=\"108\" y1=\"65\" x2=\"165\" y2=\"65\" stroke=\"#1d4ed8\" stroke-width=\"2.2\" marker-end=\"url(#arrB)\"/>\n  <text x=\"137\" y=\"56\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">第1步 f</text>\n  <line x1=\"253\" y1=\"65\" x2=\"310\" y2=\"65\" stroke=\"#1d4ed8\" stroke-width=\"2.2\" marker-end=\"url(#arrB)\"/>\n  <text x=\"282\" y=\"56\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">第2步 g</text>\n  <path d=\"M 85 106 Q 210 132 335 106\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2\" stroke-dasharray=\"5,3\" marker-end=\"url(#arrG)\"/>\n  <text x=\"210\" y=\"126\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0f766e\">右复合 f∘g ：(f∘g)(x) = g(f(x))（先 f 后 g）</text>\n</svg>",
        "decisionTree": [
          "<strong>目标证“某函数是单射”</strong>：起手写“任取 $x_1,x_2\\in\\text{定义域}$，设像相等”，接着用已知单射<strong>逐层剥外壳</strong>（或把 $x_1,x_2$ 往右送进 $g$ / 用 $f$ 满射往左拉回）。",
          "<strong>目标证“某函数是满射”</strong>：起手写“任取 $z\\in\\text{目标集}$”，沿着传送带<strong>倒着找原像</strong>（必须交代中间元素落在哪个集合里！）。",
          "<strong>目标证“不是满射”</strong>：首选<strong>反证法</strong>（假设它是满射，三行推出矛盾）；<strong>目标否定逆命题</strong>：直接画 $|A|=1, |B|=2, |C|=1$ 的极小有限集反例！"
        ]
      },
      "warmups": [
        {
          "q": "设 $f:A\\to B,\\ g:B\\to C$，按本校离散数学的右复合约定，对 $x\\in A$，$(f\\circ g)(x)$ 等于 $g(f(x))$ 还是 $f(g(x))$？",
          "a": "等于 $\\mathbf{g(f(x))}$！因为 $x\\in A$ 只能先喂给 $f:A\\to B$，再把结果 $f(x)\\in B$ 喂给 $g:B\\to C$。"
        },
        {
          "q": "如果已知复合函数 $f\\circ g: A\\to C$ 是<strong>满射</strong>，但没给其他条件，能确定 $f$ 和 $g$ 里哪一个一定是满射？",
          "a": "记住口诀“前管单、后管满”：只能确定后面的 $\\mathbf{g}$ 一定是满射，$f$ 未必是满射！"
        },
        {
          "q": "要证明一个函数 $h: B\\to C$ 是满射，证明的第一句话应该从集合 $B$ 里任取元素，还是从集合 $C$ 里任取元素？",
          "a": "必须从目标集合 $\\mathbf{C}$ 里任取元素：“任取 $c\\in C$”，然后去 $B$ 里帮它找一个原像 $b\\in B$ 使得 $h(b)=c$！"
        }
      ],
      "signals": [
        "设 $f: A\\to B,\\ g: B\\to C$（或 $g: B\\to A$），证明关于 $f, g$ 与复合函数 $f\\circ g$ 的单射、满射或双射命题"
      ],
      "conditions": "全科红线：本校采用右复合 $(f\\circ g)(x)=g(f(x))$；写证明时每引出一个新字母必须写清所属集合（$\\in A / \\in B / \\in C$）。",
      "template": [
        "开篇写明 $f\\circ g: A\\to C$ 且 $\\forall x\\in A,\\ (f\\circ g)(x)=g(f(x))$。",
        "证单射：任取 $x_1, x_2$ 设像相等 $\\Rightarrow$ 推 $x_1=x_2$。",
        "证满射：任取目标集元素 $\\Rightarrow$ 构造/拉回定义域原像并验证。",
        "证非满射用反证法；否定命题用 $|A|=1,|B|=2,|C|=1$ 极小有限集反例。"
      ],
      "pitfalls": [
        "把 $(f\\circ g)(x)$ 错写成 $f(g(x))$ 是本类题头号死穴！",
        "反例构造必须确保 $f$ 和 $g$ 都是合法函数（定义域中每个点都必须有且仅有一个去处）。"
      ],
      "train": [
        {
          "id": "T4-TR1",
          "title": "训练 1（入门 · 正向传递母题）：复合保持满射性与单射性（定理 5.2）",
          "source": "原题：[S09] 封卫兵课件《第5章.1-2》P30–32 定理 5.2（亦同 2005A 题十右复合版）",
          "answerOrigin": "资料答案（已核验）",
          "target": "掌握单射“剥外壳”与满射“倒着找原像”的最标准证明骨架。",
          "stem": "设 $f: A \\to B,\\ g: B \\to C$ 是两个函数，证明：\n<ol>\n<li>如果 $f$ 和 $g$ 都是满射的，则 $f \\circ g: A \\to C$ 也是满射的；</li>\n<li>如果 $f$ 和 $g$ 都是单射的，则 $f \\circ g: A \\to C$ 也是单射的。</li>\n</ol>",
          "translation": [
            {
              "phrase": "两个函数 $f:A\\to B,\\ g:B\\to C$",
              "symbol": "$f\\circ g: A\\to C$",
              "meaning": "$\\forall x\\in A,\\ (f\\circ g)(x)=g(f(x))$",
              "clue": "传送带 $A\\xrightarrow{f}B\\xrightarrow{g}C$"
            },
            {
              "phrase": "(1) 已知 $f,g$ 满射，证 $f\\circ g$ 满射",
              "symbol": "$\\forall z\\in C,\\ \\exists x\\in A$",
              "meaning": "从 $C$ 倒退过 $g$ 到 $B$，再过 $f$ 到 $A$",
              "clue": "先用 $g$ 满射，再用 $f$ 满射"
            },
            {
              "phrase": "(2) 已知 $f,g$ 单射，证 $f\\circ g$ 单射",
              "symbol": "$g(f(x_1))=g(f(x_2))\\Rightarrow x_1=x_2$",
              "meaning": "从外向里依次剥掉 $g$ 和 $f$",
              "clue": "先用 $g$ 单射，再用 $f$ 单射"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：证明 (1) —— 从目标集 $C$ 倒着拉回两次",
              "why": "按满射模板起手写“任取 $z\\in C$”。$z$ 在 $C$ 里，只有 $g$ 能连到 $C$，所以先调用 $g$ 的满射性找 $y\\in B$，再调用 $f$ 的满射性找 $x\\in A$！",
              "detail": "任取 $z \\in C$。<br>\n① 因 $g: B\\to C$ 是满射，故存在 $y\\in B$ 使得 $g(y) = z$；<br>\n② 对该 $y\\in B$，因 $f: A\\to B$ 是满射，故存在 $x\\in A$ 使得 $f(x) = y$；<br>\n③ 代入复合定义：$(f\\circ g)(x) = g(f(x)) = g(y) = z$。<br>\n由 $z\\in C$ 的任意性，得证 $f\\circ g: A\\to C$ 是满射的。"
            },
            {
              "title": "第 2 步：证明 (2) —— 设像相等，从外向里剥洋葱",
              "why": "按单射模板起手写“任取 $x_1, x_2\\in A$，设 $(f\\circ g)(x_1)=(f\\circ g)(x_2)$”。最外层包着的是 $g$，先用 $g$ 单射脱掉 $g$，再用 $f$ 单射脱掉 $f$！",
              "detail": "任取 $x_1, x_2 \\in A$，设 $(f\\circ g)(x_1) = (f\\circ g)(x_2)$。<br>\n① 展开右复合定义：$g(f(x_1)) = g(f(x_2))$；<br>\n② 因 $f(x_1), f(x_2)\\in B$ 且 $g: B\\to C$ 是单射，故 $f(x_1) = f(x_2)$；<br>\n③ 因 $f: A\\to B$ 是单射，故 $x_1 = x_2$。<br>\n因此 $f\\circ g: A\\to C$ 是单射的。"
            }
          ],
          "examAnswer": "证明：由题意知 $f\\circ g: A\\to C$ 且 $\\forall x\\in A,\\ (f\\circ g)(x)=g(f(x))$。<br>\n(1) 任取 $z\\in C$。因 $g:B\\to C$ 是满射，存在 $y\\in B$ 使 $g(y)=z$；又因 $f:A\\to B$ 是满射，存在 $x\\in A$ 使 $f(x)=y$。于是 $(f\\circ g)(x)=g(f(x))=g(y)=z$。因 $z\\in C$ 任意，故 $f\\circ g$ 是满射。<br>\n(2) 任取 $x_1,x_2\\in A$，设 $(f\\circ g)(x_1)=(f\\circ g)(x_2)$，即 $g(f(x_1))=g(f(x_2))$。由 $g$ 是单射得 $f(x_1)=f(x_2)$；再由 $f$ 是单射得 $x_1=x_2$。故 $f\\circ g$ 是单射。",
          "rubric": [
            "(1) 从 $\\forall z\\in C$ 出发依次调用 $g$ 满射得 $y\\in B$（2分）与 $f$ 满射得 $x\\in A$（2分），写出 $(f\\circ g)(x)=g(f(x))=z$ 结题（1分）（建议得分点）",
            "(2) 设 $(f\\circ g)(x_1)=(f\\circ g)(x_2)$ 展开为 $g(f(x_1))=g(f(x_2))$（1分），依次用 $g$ 单射（2分）与 $f$ 单射（2分）推得 $x_1=x_2$"
          ],
          "pitfalls": [
            "两问都是先用 $g$、再用 $f$（切记 $g$ 是外层外壳，剥洋葱和倒推都必须从外层 $g$ 开始！）。"
          ]
        },
        {
          "id": "T4-TR2",
          "title": "训练 2（核心 · 反向半逆 + 有限集反例构造）：复习题 9 + 反例图解",
          "source": "原题+拓展：[S06]《关系函数复习题》题 9（增加第(3)问有限集反例构造以对齐测试集）",
          "answerOrigin": "前两问为资料答案（已核验），第(3)问反例为自行构造并核验",
          "target": "掌握“前管单、后管满”的反向推导，以及用极小有限集 + 箭图构造反例的通用套路。",
          "stem": "设 $f: A \\to B,\\ g: B \\to C$ 是两个函数：\n<ol>\n<li>证明：若 $f \\circ g$ 是单射，则 $f$ 是单射；</li>\n<li>证明：若 $f \\circ g$ 是满射，则 $g$ 是满射；</li>\n<li>请举出一个有限集合的具体反例，说明即使 $f \\circ g$ 是双射，$f$ 也未必是满射、$g$ 也未必是单射。</li>\n</ol>",
          "translation": [
            {
              "phrase": "(1) 已知 $f\\circ g$ 单射，证 $f$ 单射",
              "symbol": "$f(a_1)=f(a_2)\\Rightarrow a_1=a_2$",
              "meaning": "把等式两边套上 $g$ 变成 $f\\circ g$",
              "clue": "利用“$g$ 是函数”两边同作用 $g$"
            },
            {
              "phrase": "(2) 已知 $f\\circ g$ 满射，证 $g$ 满射",
              "symbol": "$\\forall c\\in C,\\ \\exists b\\in B,\\ g(b)=c$",
              "meaning": "先用 $f\\circ g$ 满射找到 $a\\in A$，再令 $b=f(a)$",
              "clue": "必须写清 $b=f(a)\\in B$"
            },
            {
              "phrase": "(3) 构造有限集反例",
              "symbol": "$|A|=1,\\ |B|=2,\\ |C|=1$",
              "meaning": "让 $B$ 多出一个多余点 $b$ 没被 $f$ 射中",
              "clue": "再让 $g$ 把 $a,b$ 全射向 $c$，一举两得！"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：证明 (1) —— 两边套外壳 $g$，借用 $f\\circ g$ 的单射性",
              "why": "要证 $f$ 单射，按模板设 $f(a_1)=f(a_2)$。因为已知条件在 $f\\circ g$ 身上，所以我们把等式两边同时送进 $g$！",
              "detail": "任取 $a_1, a_2 \\in A$，设 $f(a_1) = f(a_2)$。<br>\n① 因 $g: B\\to C$ 是函数（输入相等则输出必相等），两边同时作用 $g$ 得：$g(f(a_1)) = g(f(a_2))$；<br>\n② 即 $(f\\circ g)(a_1) = (f\\circ g)(a_2)$；<br>\n③ 因 $f\\circ g$ 是单射，故 $a_1 = a_2$。从而 $f$ 是单射的。"
            },
            {
              "title": "第 2 步：证明 (2) —— 先用 $f\\circ g$ 找 $a\\in A$，再打包成 $b=f(a)\\in B$",
              "why": "要证 $g: B\\to C$ 满射，任取 $c\\in C$，需要找一个 $b\\in B$ 使 $g(b)=c$。从 $f\\circ g$ 满射先拿 $a\\in A$，它的像 $f(a)$ 正好就在 $B$ 里！",
              "detail": "任取 $c \\in C$。<br>\n① 因 $f\\circ g: A\\to C$ 是满射，故存在 $a\\in A$ 使得 $(f\\circ g)(a) = c$，即 $g(f(a)) = c$；<br>\n② 因 $f: A\\to B$ 是函数，令 $b = f(a) \\in B$，则存在 $b\\in B$ 使得 $g(b) = c$。<br>\n由 $c\\in C$ 任意，故 $g$ 是满射的。"
            },
            {
              "title": "第 3 步：看图秒懂 (3) —— 构造“1 → 2 → 1”极小有限集反例",
              "why": "想让 $f$ 漏掉 $B$ 里的一个点（非满射），同时让 $g$ 把两个点撞成一点（非单射），但整体从 $A$ 到 $C$ 还是 1 对 1（双射）——最简规模就是 $|A|=1, |B|=2, |C|=1$！",
              "detail": "<svg viewBox=\"0 0 380 120\" class=\"graph-svg\" style=\"max-width:400px\" aria-label=\"有限集反例映射图\">\n  <defs>\n    <marker id=\"arrC\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#b91c1c\"/>\n    </marker>\n  </defs>\n  <rect x=\"20\" y=\"22\" width=\"70\" height=\"76\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/>\n  <rect x=\"155\" y=\"22\" width=\"70\" height=\"76\" rx=\"14\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"1.8\"/>\n  <rect x=\"290\" y=\"22\" width=\"70\" height=\"76\" rx=\"14\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n  <text x=\"55\" y=\"15\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e3a8a\">A={1}</text>\n  <text x=\"190\" y=\"15\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#0f766e\">B={a, b}</text>\n  <text x=\"325\" y=\"15\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">C={c}</text>\n  <circle cx=\"55\" cy=\"60\" r=\"10\" fill=\"#fff\" stroke=\"#1d4ed8\"/><text x=\"55\" y=\"64\" text-anchor=\"middle\" font-size=\"12\">1</text>\n  <circle cx=\"190\" cy=\"43\" r=\"10\" fill=\"#fff\" stroke=\"#0f766e\"/><text x=\"190\" y=\"47\" text-anchor=\"middle\" font-size=\"12\">a</text>\n  <circle cx=\"190\" cy=\"79\" r=\"10\" fill=\"#fee2e2\" stroke=\"#b91c1c\"/><text x=\"190\" y=\"83\" text-anchor=\"middle\" font-size=\"12\" fill=\"#991b1b\">b</text>\n  <circle cx=\"325\" cy=\"60\" r=\"10\" fill=\"#fff\" stroke=\"#d97706\"/><text x=\"325\" y=\"64\" text-anchor=\"middle\" font-size=\"12\">c</text>\n  <line x1=\"66\" y1=\"58\" x2=\"177\" y2=\"44\" stroke=\"#b91c1c\" stroke-width=\"2\" marker-end=\"url(#arrC)\"/>\n  <line x1=\"201\" y1=\"45\" x2=\"312\" y2=\"58\" stroke=\"#b91c1c\" stroke-width=\"2\" marker-end=\"url(#arrC)\"/>\n  <line x1=\"201\" y1=\"77\" x2=\"312\" y2=\"62\" stroke=\"#b91c1c\" stroke-width=\"2\" marker-end=\"url(#arrC)\"/>\n  <text x=\"122\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">f (漏掉b,非满)</text>\n  <text x=\"258\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">g (a,b撞车,非单)</text>\n  <text x=\"190\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">复合 f∘g：1↦c（双射！），但 f 非满射、g 非单射</text>\n</svg><br>取 $A=\\{1\\},\\ B=\\{a, b\\},\\ C=\\{c\\}$，定义 $f(1)=a$，$g(a)=g(b)=c$：<br>\n• 检验 $f\\circ g$: $(f\\circ g)(1)=g(f(1))=g(a)=c$，是 $A\\to C$ 的<strong>双射</strong>；<br>\n• 检验 $f$: $b\\in B$ 无原像，故 $f$ <strong>不是满射</strong>；<br>\n• 检验 $g$: $a\\neq b$ 但 $g(a)=g(b)=c$，故 $g$ <strong>不是单射</strong>。"
            },
            {
              "title": "迁移练习 · 补全中间集合",
              "why": "自拟，以下为自行推导。给 A → B → C，依次用 f、g。若整链双射，分别加“g 不撞值”和“f 覆盖 B”，证明另一段也双射。各从哪个集合取元素？",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>本题前两步已得 f 单、g 满。① 加 g 单。任取 b∈B，先算 g(b)∈C，由整链满取 a 使 g(f(a))=g(b)。因 g 单，消去 g 得 f(a)=b，故 f 也满。② 改加 f 满。设 g(u)=g(v)，u,v∈B。分别取 a,d∈A 使 f(a)=u、f(d)=v。代入得 g(f(a))=g(f(d))，由整链单得 a=d，故 u=v，g 也单。整链若是恒等映射，每个元素恰有自身一个原像，也可这样分析。</details>"
            }
          ],
          "examAnswer": "解：(1) 任取 $a_1,a_2\\in A$，若 $f(a_1)=f(a_2)$，因 $g$ 为函数，故 $g(f(a_1))=g(f(a_2))$，即 $(f\\circ g)(a_1)=(f\\circ g)(a_2)$。由 $f\\circ g$ 单射得 $a_1=a_2$，故 $f$ 是单射。<br>\n(2) 任取 $c\\in C$，因 $f\\circ g$ 满射，存在 $a\\in A$ 使 $(f\\circ g)(a)=g(f(a))=c$。令 $b=f(a)\\in B$，则 $g(b)=c$，故 $g$ 是满射。<br>\n(3) 反例：取 $A=\\{1\\},\\ B=\\{a,b\\},\\ C=\\{c\\}$，$f=\\{\\langle 1,a\\rangle\\},\\ g=\\{\\langle a,c\\rangle,\\langle b,c\\rangle\\}$。此时 $f\\circ g=\\{\\langle 1,c\\rangle\\}$ 为双射，但 $b\\notin\\operatorname{ran}f$（$f$ 非满射），且 $g(a)=g(b)=c$（$g$ 非单射）。",
          "rubric": [
            "(1) 设 $f(a_1)=f(a_2)$，合理利用函数性作用 $g$ 并由 $f\\circ g$ 单射推 $a_1=a_2$（3分，建议得分点）",
            "(2) 从 $\\forall c\\in C$ 出发由 $f\\circ g$ 满射得 $a\\in A$，令 $b=f(a)\\in B$ 证 $g$ 满射（3分）",
            "(3) 给出合法有限集反例并逐项验证 $f\\circ g$ 双射、$f$ 非满、$g$ 非单（4分）"
          ],
          "pitfalls": [
            "反例中千万别忘了给 $b\\in B$ 也定义 $g(b)$ 的值——否则 $g$ 连函数都不是！"
          ]
        },
        {
          "id": "T4-TR3",
          "title": "训练 3（真题 · 否定传递与反证法）：2020A 题十官方原题",
          "source": "原题：[S02] 上海大学 2020–2021 冬《离散数学(一)》A 卷 题十（10分，含官方评分点）",
          "answerOrigin": "资料答案（已核验）",
          "target": "熟练掌握“存在撞车对 $a_1\\neq a_2$”证非单射，以及“反证法假设满射导矛盾”证非满射的官方满分写法。",
          "stem": "设 $f: A \\to B,\\ g: B \\to C$ 为任意两个函数，证明：\n<ol>\n<li>如果 $f$ 不是单射的，则 $f \\circ g$ 也不是单射的；</li>\n<li>如果 $g$ 不是满射的，则 $f \\circ g$ 也不是满射的。</li>\n</ol>",
          "translation": [
            {
              "phrase": "$f$ 不是单射",
              "symbol": "$\\exists a_1,a_2\\in A,\\ a_1\\neq a_2 \\land f(a_1)=f(a_2)$",
              "meaning": "存在两个不同输入撞车",
              "clue": "直接对等式两边套 $g$"
            },
            {
              "phrase": "$g$ 不是满射，证 $f\\circ g$ 非满射",
              "symbol": "反证：设 $f\\circ g$ 满射",
              "meaning": "推出 $g$ 满射，与已知矛盾",
              "clue": "完全复用训练 2(2) 的推导！"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：证明 (1) —— 拿出撞车对 $(a_1, a_2)$ 直接套 $g$",
              "why": "第一关 $f$ 就把两个不同的人合并成了同一个值，再过第二关 $g$ 当然还是同一个值！",
              "detail": "由已知有 $f\\circ g: A\\to C$。<br>\n① 因 $f$ 不是单射的，故存在 $a_1, a_2 \\in A$ 且 $a_1 \\neq a_2$，使得 $f(a_1) = f(a_2)$；（官方 2 分）<br>\n② 因 $g$ 是函数，两边同时作用 $g$ 得 $g(f(a_1)) = g(f(a_2))$，（官方 1 分）<br>\n③ 即 $(f\\circ g)(a_1) = (f\\circ g)(a_2)$；（官方 1 分）<br>\n④ 因 $a_1\\neq a_2$，故 $f\\circ g$ 不是单射的。（官方 1 分）"
            },
            {
              "title": "第 2 步：证明 (2) —— 用反证法四行撞墙得矛盾",
              "why": "证“不是满射”最稳的就是反证法：假设 $f\\circ g$ 是满射，推出 $g$ 也是满射，直接与已知矛盾！",
              "detail": "假设 $f\\circ g: A\\to C$ 是满射的。<br>\n① 则对任意 $c\\in C$，存在 $a\\in A$ 使 $(f\\circ g)(a) = c$，（官方 2 分）<br>\n② 展开右复合定义，即 $g(f(a)) = c$；（官方 1 分）<br>\n③ 因 $f: A\\to B$ 是函数，令 $b = f(a) \\in B$，则 $g(b) = c$；（官方 1 分）<br>\n④ 从而 $g$ 是满射的，与已知“$g$ 不是满射”矛盾！故 $f\\circ g$ 不是满射的。（官方 1 分）"
            }
          ],
          "examAnswer": "证明：(1) 由已知有 $f\\circ g: A\\to C$。因 $f$ 不是单射的，存在 $a_1,a_2\\in A$ 且 $a_1\\neq a_2$，使得 $f(a_1)=f(a_2)$。从而 $g(f(a_1))=g(f(a_2))$，即 $(f\\circ g)(a_1)=(f\\circ g)(a_2)$。因此 $f\\circ g$ 不是单射的。<br>\n(2) 反证法：假设 $f\\circ g$ 是满射的，则对任意 $c\\in C$，存在 $a\\in A$ 使 $(f\\circ g)(a)=c$，即 $g(f(a))=c$。令 $b=f(a)\\in B$，则 $g(b)=c$，从而 $g$ 是满射的，与已知矛盾。故 $f\\circ g$ 不是满射的。",
          "rubric": [
            "(1) 写出 $\\exists a_1\\neq a_2$ 使 $f(a_1)=f(a_2)$（2分），推出 $g(f(a_1))=g(f(a_2))$（1分），写成 $(f\\circ g)(a_1)=(f\\circ g)(a_2)$（1分）并下结论（1分）（官方标准共 5 分）",
            "(2) 反证假设写出 $\\forall c\\in C, \\exists a\\in A, (f\\circ g)(a)=c$（2分），展开 $g(f(a))=c$（1分），令 $b=f(a)\\in B$ 得 $g(b)=c$（1分），导出矛盾（1分）（官方标准共 5 分）"
          ],
          "pitfalls": [
            "切勿漏写“令 $b = f(a) \\in B$”，必须显式交代找到的原像属于 $B$。"
          ]
        }
      ],
      "test": [
        {
          "id": "T4-TE1",
          "title": "测试 1（真题 & 课件研讨原题）：复合加强条件的单满射证明",
          "source": "原题：[S03] 上海大学 2012–2013 秋《离散数学(一)》A 卷 题四(3) & [S09] 课件《第5章.1-2》P39 研讨题（10分）",
          "answerOrigin": "资料答案（已逐行核验）",
          "stem": "设 $f: A \\to B,\\ g: B \\to C$ 是两个函数，证明：\n<ol>\n<li>若 $f \\circ g$ 是满射且 $g$ 是单射，则 $f$ 是满射；</li>\n<li>若 $f \\circ g$ 是单射且 $f$ 是满射，则 $g$ 是单射。</li>\n</ol>",
          "answer": "(1) 任取 $y\\in B$，记 $z=g(y)\\in C$；由 $f\\circ g$ 满射得 $\\exists x\\in A$ 使 $g(f(x))=z=g(y)$；再由 $g$ 单射得 $f(x)=y$，故 $f$ 满射。(2) 任取 $y_1,y_2\\in B$ 使 $g(y_1)=g(y_2)$；由 $f$ 满射得 $\\exists x_1,x_2\\in A$ 使 $f(x_1)=y_1,\\ f(x_2)=y_2$，于是 $(f\\circ g)(x_1)=(f\\circ g)(x_2)$；由 $f\\circ g$ 单射得 $x_1=x_2$，故 $y_1=f(x_1)=f(x_2)=y_2$，从而 $g$ 单射。",
          "steps": [
            "证明(1)：任取 $y \\in B$，令 $z = g(y) \\in C$。因 $f\\circ g: A\\to C$ 满射，存在 $x\\in A$ 使 $(f\\circ g)(x) = z$，即 $g(f(x)) = g(y)$。因 $g$ 单射，得 $f(x) = y$。故 $f$ 是满射。",
            "证明(2)：任取 $y_1, y_2 \\in B$，设 $g(y_1) = g(y_2)$。因 $f: A\\to B$ 满射，存在 $x_1, x_2 \\in A$ 使 $f(x_1) = y_1,\\ f(x_2) = y_2$。从而 $(f\\circ g)(x_1) = g(f(x_1)) = g(y_1) = g(y_2) = g(f(x_2)) = (f\\circ g)(x_2)$。因 $f\\circ g$ 单射，得 $x_1 = x_2$，故 $y_1 = f(x_1) = f(x_2) = y_2$，因此 $g$ 是单射。"
          ],
          "rubric": [
            "(1) 从 $\\forall y\\in B$ 出发，取 $z=g(y)$ 并用 $f\\circ g$ 满射得 $g(f(x))=g(y)$（3分），用 $g$ 单射推 $f(x)=y$（2分）（官方标准共 5 分）",
            "(2) 从 $g(y_1)=g(y_2)$ 出发，用 $f$ 满射拉回 $x_1, x_2$（2分），用 $f\\circ g$ 单射得 $x_1=x_2$ 并推 $y_1=y_2$（3分）（官方标准共 5 分）"
          ],
          "pitfalls": [
            "切勿混淆 $f$ 与 $g$ 顺序：本题 $(f\\circ g)(x)=g(f(x))$！"
          ]
        },
        {
          "id": "T4-TE2",
          "title": "测试 2（真题改编 + 反例构造）：复合为恒等函数的性质",
          "source": "改编自：[S03] 上海大学 2006–2007 春《离散数学(一)》A 卷 题一（改写为本校右复合记法并增加反例问）",
          "answerOrigin": "资料证明已按右复合改写核验，反例为自行构造并核验",
          "stem": "设函数 $f: A \\to B,\\ g: B \\to A$，且复合函数 $f \\circ g = I_A$（即 $\\forall x\\in A,\\ (f\\circ g)(x) = g(f(x)) = x$）。\n<ol>\n<li>试用定义证明：$f$ 是单射的，且 $g$ 是满射的；</li>\n<li>请举出一个有限集合的具体反例，说明满足 $f\\circ g = I_A$ 时，$f$ 未必是满射、$g$ 未必是单射。</li>\n</ol>",
          "answer": "(1) 若 $f(x_1)=f(x_2)$，两边作用 $g$ 得 $x_1=g(f(x_1))=g(f(x_2))=x_2$，故 $f$ 单射；对 $\\forall x\\in A$，取 $y=f(x)\\in B$，则 $g(y)=g(f(x))=x$，故 $g$ 满射。(2) 反例：$A=\\{1\\},\\ B=\\{a,b\\}$，$f(1)=a,\\ g(a)=g(b)=1$，有 $f\\circ g=I_A$，但 $f$ 非满射、$g$ 非单射。",
          "steps": [
            "(1) 证 $f$ 单射：任取 $x_1, x_2 \\in A$，若 $f(x_1) = f(x_2)$，两边作用 $g$ 得 $g(f(x_1)) = g(f(x_2))$，由 $f\\circ g = I_A$ 即 $x_1 = x_2$，故 $f$ 单射。",
            "证 $g$ 满射：任取 $x \\in A$，令 $y = f(x) \\in B$，则 $g(y) = g(f(x)) = (f\\circ g)(x) = x$，故 $g$ 满射。",
            "(2) 取 $A=\\{1\\},\\ B=\\{a, b\\}$，$f(1)=a,\\ g(a)=g(b)=1$。验证 $(f\\circ g)(1)=g(f(1))=g(a)=1=I_A(1)$，但 $b\\notin\\operatorname{ran}f$（$f$ 非满射），且 $g(a)=g(b)=1$（$g$ 非单射）。"
          ],
          "rubric": [
            "(1) 用定义完整证明 $f$ 单射（3分）与 $g$ 满射（3分）（建议得分点）",
            "(2) 给出合法有限集反例，并验证 $f\\circ g=I_A$ 且 $f$ 非满、$g$ 非单（4分）"
          ],
          "pitfalls": [
            "注意反例里 $g$ 的陪域和 $f$ 的定义域都是同一个集合 $A$！"
          ]
        }
      ]
    },
    {
      "id": "T5",
      "rank": 5,
      "zeroOrder": 9,
      "zeroStage": "第 4 阶段 · 群论大题（先学 T9 代数与群基础再学本题）",
      "name": "给群 G 与子集 H={...}，用判定定理一或定理二证明 H ≤ G",
      "tags": [
        "黑板必考大题八",
        "定理一/定理二",
        "第14章 §14.3.2"
      ],
      "rankReason": "黑板明示必考大题且板书“子群证明题：定理一、定理二，H ≤ G，H = { ... }”；在全部 4 套《离散(二)》历年卷出现 4/4 次，三步模板极其固定。",
      "conceptLesson": {
        "intro": "<strong>先试一步</strong>　整数在加法下构成群。任取两个偶数相减，还会是偶数吗？<details class=\"starter\"><summary>核对思路</summary>写 x = 2m、y = 2n，其中 m、n 为整数。x − y = 2(m − n)，括号里仍为整数，所以结果是偶数。0 = 2×0 也说明集合非空。加法中 y 的逆元是 −y，因为两者相加为 0。换成一般群运算 *，减法对应 x * y⁻¹。</details>",
        "table": {
          "headers": [
            "判定工具",
            "必须验证的条件（全部满足 $\\iff H\\le G$）",
            "乘法群写法",
            "加法群写法（如 $\\langle\\mathbb{Z},+\\rangle,\\ \\langle M_2(\\mathbb{R}),+\\rangle$）"
          ],
          "rows": [
            [
              "<strong>前置必检（2分！）</strong>",
              "证明 $H$ 是 $G$ 的<strong>非空</strong>子集",
              "证 $e \\in H$",
              "证 $0 \\in H$ 或零矩阵 $O \\in H$"
            ],
            [
              "<strong>判定定理一（定理 14.7）</strong>",
              "① 运算封闭；② 逆元封闭",
              "$\\forall a,b\\in H\\Rightarrow ab\\in H$ 且 $a^{-1}\\in H$",
              "$\\forall a,b\\in H\\Rightarrow a+b\\in H$ 且 $-a\\in H$"
            ],
            [
              "<strong>判定定理二（定理 14.8）</strong>",
              "一步合并验证",
              "$\\forall a,b\\in H\\Rightarrow ab^{-1}\\in H$",
              "$\\forall a,b\\in H\\Rightarrow a - b \\in H$"
            ],
            [
              "<strong>从子群定义证明</strong>",
              "题目明说“从定义证明”时，逐条证 4 公理",
              "① 单位元 $e\\in H$；② 逆元；③ 封闭；④ 结合律由 $G$ 继承",
              "同左（结合律直接由 $H\\subseteq G$ 继承）"
            ]
          ]
        },
        "visual": "<div class=\"ascii-box\">【群论证明三大前置工具箱（先背再进题）】\n1. 倒序求逆：在任意群里 (xy)⁻¹ = y⁻¹x⁻¹，(x⁻¹)⁻¹ = x（穿袜再穿鞋，脱时先脱鞋！）\n2. 交换群特权：只有题干明说“交换群/阿贝尔群”时，才允许用 xy = yx 和 (ab)ⁿ = aⁿbⁿ！\n3. 群同态三免：若 f: G₁→G₂ 是群同态，则 ① f(ab)=f(a)f(b)；② f(e₁)=e₂；③ f(b⁻¹)=(f(b))⁻¹！</div>",
        "decisionTree": [
          "<strong>第 1 行永远写非空</strong>：先把单位元 $e$（或 $0$、零矩阵 $O$、$f(e_1)$）代入 $H$ 的入场条件验证 $e\\in H$，立拿 2 分！",
          "<strong>选定理一还是定理二？</strong> ① 像“群中心 $ax=xa$”这种需要两边夹击证逆元的，用<strong>定理一</strong>拆成两小步最不容易算晕；② 像“对称矩阵、$n\\mathbb{Z}$、同态像/核、交换群幂次”这种能直接拼在一起算的，用<strong>定理二</strong>（$ab^{-1}$ 或 $A-B$）三行结束！",
          "<strong>若题干明写“从子群定义证明判定定理一/二”</strong>：绝对不能循环引用该定理本身，必须按“单位元 → 逆元 → 封闭性 → 结合律继承”四条逐项证完！"
        ]
      },
      "warmups": [
        {
          "q": "证明 $H\\le G$ 时，如果上来直接写“任取 $a, b\\in H$，证得 $ab^{-1}\\in H$，故 $H\\le G$”，一定会漏掉哪一步被扣 2 分？",
          "a": "漏掉了<strong>证明 $H$ 非空（$H\\neq\\varnothing$）</strong>！必须先证单位元 $e\\in H$（因为空集也平凡满足“任取 $a,b\\in\\varnothing$”，但空集绝不是子群！）。"
        },
        {
          "q": "设群 $G = \\langle \\mathbb{Z}, +\\rangle$（整数加法群），用子群判定定理二证明 $3\\mathbb{Z} \\le G$ 时，“$ab^{-1}\\in H$”应该写成什么算式？",
          "a": "加法群里运算是 $+$、逆元是 $-b$，所以应该写成 $\\mathbf{a - b \\in 3\\mathbb{Z}}$（即 $3k_1 - 3k_2 = 3(k_1-k_2) \\in 3\\mathbb{Z}$）！"
        },
        {
          "q": "在非交换群 $G$ 中，$(ab)^{-1}$ 等于 $a^{-1}b^{-1}$ 还是 $b^{-1}a^{-1}$？",
          "a": "等于 $\\mathbf{b^{-1}a^{-1}}$（必须倒序！验算：$(ab)(b^{-1}a^{-1}) = a(bb^{-1})a^{-1} = aea^{-1} = aa^{-1} = e$）。"
        }
      ],
      "signals": [
        "设 $\\langle G, *\\rangle$（或加法群）是群，给出子集 $H = \\{ x\\in G \\mid \\text{条件} \\}$，要求证 $H\\le G$，或从定义证明判定定理"
      ],
      "conditions": "定理一与定理二的前提都是 $H$ 为 $G$ 的<strong>非空</strong>子集；务必看清群的运算符号是乘法还是加法，以及题干是否给出“交换群”条件。",
      "template": [
        "第 1 步（2分）：明确 $H\\subseteq G$ 并验证单位元 $e\\in H$（加法群验 $0$ 或 $O$），得出 $H\\neq\\varnothing$。",
        "第 2 步（6–7分）：任取 $a,b\\in H$，用定理一分证 $ab\\in H$ 与 $a^{-1}\\in H$，或用定理二一步证 $ab^{-1}\\in H$（加法群证 $a-b\\in H$）。",
        "第 3 步（1分）：明确引用“子群判定定理一（或定理二）”得证 $H\\le G$。"
      ],
      "pitfalls": [
        "漏证非空直接扣 2 分！",
        "加法群错写成 $ab^{-1}$；一般群未经授权随意交换 $xy=yx$；从定义证定理时忘了写“结合律由 $H\\subseteq G$ 继承”。"
      ],
      "train": [
        {
          "id": "T5-TR1",
          "title": "训练 1（核心真题 · 定理一/定理二/定义法全打通）：群的中心 $C \\le G$",
          "source": "原题：[S04] 2013–2014 春 A 卷 题十 & 2006–2007 秋 A 卷 题二 & [S10] 课件《第14章.3.2》P44–45（10分）",
          "answerOrigin": "资料答案（已核验）",
          "target": "掌握最经典子群证明（群中心）：先证 $e\\in C$ 非空，再用定理一“两头夹击法”稳证 $a^{-1}\\in C$，并顺带演练“从定义证 4 公理”。",
          "stem": "设 $G$ 为群，集合 $C = \\{ a \\mid a \\in G \\land \\forall x \\in G\\ (ax = xa) \\}$（称为群 $G$ 的中心）。\n<br>证明：$C$ 是 $G$ 的子群（即 $C \\le G$）。",
          "translation": [
            {
              "phrase": "入场券 $a\\in C$",
              "symbol": "$\\forall x\\in G,\\ ax = xa$",
              "meaning": "$a$ 能和 $G$ 里任意元素 $x$ 换位",
              "clue": "想证某元素 $u\\in C$，只需证 $\\forall x\\in G,\\ ux=xu$"
            },
            {
              "phrase": "非空验证",
              "symbol": "$e\\in C$",
              "meaning": "验证 $ex = x = xe$",
              "clue": "稳拿官方 2 分"
            },
            {
              "phrase": "一般群（非交换群！）",
              "symbol": "$G$ 未必交换",
              "meaning": "不能随便换位，只能用 $a,b\\in C$ 换位",
              "clue": "证 $a^{-1}\\in C$ 对 $ax=xa$ 两端同乘 $a^{-1}$ 最稳"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：拿稳前 2 分 —— 证明 $C$ 是 $G$ 的非空子集",
              "why": "单位元 $e$ 天然满足 $ex = x = xe$，直接拿它验非空！",
              "detail": "由定义显然 $C \\subseteq G$。设 $e$ 为群 $G$ 的单位元，对任意 $x\\in G$，有 $ex = x = xe$，故 $e\\in C$，因此 $C$ 是 $G$ 的非空子集。（官方给分：2分）"
            },
            {
              "title": "第 2 步：用【判定定理一】证封闭性 $ab\\in C$（让 $x$ 逐层穿墙）",
              "why": "已知 $a\\in C$ 且 $b\\in C$，要证 $(ab)x = x(ab)$，只需用结合律让 $x$ 先穿过 $b$、再穿过 $a$！",
              "detail": "任取 $a, b \\in C$，则对任意 $x\\in G$ 有 $ax = xa$ 且 $bx = xb$。于是对任意 $x\\in G$：\n$$(ab)x = a(bx) \\xlongequal{b\\in C} a(xb) = (ax)b \\xlongequal{a\\in C} (xa)b = x(ab)$$\n故 $ab \\in C$（封闭性成立）。"
            },
            {
              "title": "第 3 步：用【判定定理一】证逆元 $a^{-1}\\in C$（两头夹击神技！）",
              "why": "不要去硬背复杂的双重逆变换！把已知的 $ax = xa$ <strong>左边乘一个 $a^{-1}$、右边也乘一个 $a^{-1}$</strong>，中间 $a^{-1}a$ 和 $aa^{-1}$ 自动消成 $e$！",
              "detail": "任取 $a\\in C$，因 $a\\in G$，故 $a^{-1}\\in G$。对任意 $x\\in G$，由 $a\\in C$ 有 $ax = xa$。<br>\n等式两端同时左乘 $a^{-1}$、右乘 $a^{-1}$：\n$$a^{-1}(ax)a^{-1} = a^{-1}(xa)a^{-1}$$\n由结合律化简：\n$$(a^{-1}a)xa^{-1} = a^{-1}x(aa^{-1}) \\Longrightarrow exa^{-1} = a^{-1}xe \\Longrightarrow xa^{-1} = a^{-1}x$$\n故 $a^{-1}\\in C$！由<strong>子群判定定理一</strong>可知 $C \\le G$。"
            },
            {
              "title": "第 4 步：附赠“从子群定义 4 条公理直接证”的思路（为测试 3 铺路！）",
              "why": "如果考题额外要求“从子群的定义证明”（而不是调用判定定理），只需把上面 3 步加上一句话——<strong>结合律继承</strong>：",
              "detail": "① 单位元：$e\\in C$（第 1 步已证）；② 封闭性：$ab\\in C$（第 2 步已证）；③ 逆元：$a^{-1}\\in C$（第 3 步已证）；④ <strong>结合律</strong>：因 $C\\subseteq G$ 且群运算在 $G$ 上可结合，故在 $C$ 上必可结合。四条公理全满，故 $C\\le G$！（注意：判定定理一本身就是因为“非空+封闭+逆元 $\\Rightarrow \\exists a\\in H,\\ aa^{-1}=e\\in H$”才省掉了单位元与结合律！）"
            },
            {
              "title": "复核判定法为什么有效",
              "why": "若只允许由定义判子群，必须恢复单位元、逆元和乘法封闭。",
              "detail": "设非空集合 K 对 xy⁻¹ 封闭。取 t∈K，代入 x=y=t 得 e∈K。再代入 x=e、y=t 得 t⁻¹∈K。任取 a,b∈K，代入 x=a、y=b⁻¹，得到 a(b⁻¹)⁻¹=ab∈K。结合律由原群继承。"
            }
          ],
          "examAnswer": "证明：显然 $C\\subseteq G$。<br>\n(1) 设 $e$ 为群 $G$ 的单位元，对任意 $x\\in G$ 有 $ex=x=xe$，故 $e\\in C$，$C$ 是 $G$ 的非空子集。<br>\n(2) 任取 $a,b\\in C$，对任意 $x\\in G$ 有 $ax=xa,\\ bx=xb$，于是\n$$(ab)x = a(bx) = a(xb) = (ax)b = (xa)b = x(ab)$$\n故 $ab\\in C$。<br>\n(3) 任取 $a\\in C$，对任意 $x\\in G$，由 $ax=xa$ 两端同时左乘、右乘 $a^{-1}$ 得：\n$$a^{-1}(ax)a^{-1} = a^{-1}(xa)a^{-1} \\implies (a^{-1}a)xa^{-1} = a^{-1}x(aa^{-1}) \\implies xa^{-1} = a^{-1}x$$\n故 $a^{-1}\\in C$。<br>\n综上所述，根据子群判定定理一，得证 $C\\le G$。",
          "rubric": [
            "验证 $e\\in C$，明确指出 $C$ 是 $G$ 的非空子集（官方标准：2 分）",
            "正确证明封闭性 $(ab)x=x(ab)\\Rightarrow ab\\in C$（3分）与逆元封闭 $xa^{-1}=a^{-1}x\\Rightarrow a^{-1}\\in C$（4分）（若用判定定理二正确证得 $ab^{-1}\\in C$ 同样 7 分）",
            "明确引用子群判定定理一（或定理二）得出 $C\\le G$（1 分）"
          ],
          "pitfalls": [
            "切忌跳过 $e\\in C$ 非空验证；证 $a^{-1}\\in C$ 时，两头同乘 $a^{-1}$ 最不易出错。"
          ]
        },
        {
          "id": "T5-TR2",
          "title": "训练 2（加法群 + 交换群幂次双演练）：对称矩阵子群 & 交换群中平方为单位元的元素",
          "source": "原题+拓展：[S10] 课件《第14章.3.2》P81 对称矩阵原题（附加(2)交换群二阶子集以对齐交换群幂律）",
          "answerOrigin": "第(1)问为课件原答，第(2)问为自行推导参考答案（均已核验）",
          "target": "掌握加法群用判定定理二写 $A-B\\in H$ 的套路，并提前演练“交换群中 $(ab^{-1})^k=a^k(b^{-1})^k$”的核心变形！",
          "stem": "用子群判定定理二分别证明下列两个子群命题：\n<ol>\n<li>设群 $G = \\langle M_2(\\mathbb{R}), +\\rangle$（2 阶实矩阵加法群），令 $H_1 = \\{ A \\in M_2(\\mathbb{R}) \\mid A = A^T \\}$（对称矩阵集合），证明 $H_1 \\le G$；</li>\n<li>设 $G$ 是<strong>交换群</strong>（单位元为 $e$），令 $H_2 = \\{ x \\in G \\mid x^2 = e \\}$，证明 $H_2 \\le G$。</li>\n</ol>",
          "translation": [
            {
              "phrase": "(1) 矩阵加法群 $\\langle M_2(\\mathbb{R}), +\\rangle$",
              "symbol": "单位元 $O$，逆元 $-B$",
              "meaning": "定理二验证 $A + (-B) = A - B \\in H_1$",
              "clue": "利用 $(A-B)^T = A^T - B^T$"
            },
            {
              "phrase": "(2) 交换群 $G$ 与 $x^2 = e$",
              "symbol": "$e^2=e$；$(uv)^2=u^2 v^2$",
              "meaning": "交换群允许把平方分配到每个因子上",
              "clue": "验证 $(ab^{-1})^2 = a^2(b^{-1})^2 = e$"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：证明 (1) —— 加法群里用零矩阵 $O$ 证非空，再证 $A-B\\in H_1$",
              "why": "看到运算是 $+$ 立刻切换加法模式：单位元是 $O=\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}$，逆元是 $-B$！",
              "detail": "① <strong>非空</strong>：显然 $H_1\\subseteq M_2(\\mathbb{R})$；2 阶零矩阵 $O=\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}$ 满足 $O^T=O$，故 $O\\in H_1$，非空。<br>\n② <strong>判定定理二</strong>：任取 $A, B\\in H_1$，则 $A^T=A$ 且 $B^T=B$。在加法群中 $B$ 的逆元为 $-B$，计算 $A+(-B)=A-B$ 的转置：\n$$(A - B)^T = A^T - B^T = A - B$$\n因此 $A - B \\in H_1$。由子群判定定理二得 $H_1 \\le G$。"
            },
            {
              "title": "第 2 步：证明 (2) —— 显式调用“交换群条件”完成 $(ab^{-1})^2 = e$",
              "why": "在一般非交换群里 $(ab^{-1})^2 = ab^{-1}ab^{-1}$ 根本拆不开！正因为题干给了<strong>交换群</strong>，才满足 $(ab^{-1})^2 = a^2(b^{-1})^2$！",
              "detail": "① <strong>非空</strong>：显然 $H_2\\subseteq G$；因 $e^2 = e$，故 $e\\in H_2$，$H_2$ 非空。<br>\n② <strong>判定定理二</strong>：任取 $a, b\\in H_2$，则 $a^2 = e$ 且 $b^2 = e$。因为 $G$ 是<strong>交换群</strong>，有：\n$$(ab^{-1})^2 = a^2 (b^{-1})^2 = a^2 (b^2)^{-1} = e \\cdot e^{-1} = e \\cdot e = e$$\n故 $ab^{-1}\\in H_2$！由子群判定定理二得 $H_2 \\le G$。"
            },
            {
              "title": "换个条件，求平方的像集",
              "why": "原题检查 x²=e，现在改成问哪些元素能写成平方，须给出平方根作为见证。",
              "detail": "在交换群中令 K={a² | a∈G}。e=e²∈K。任取 x=a²、y=b²，则 xy⁻¹=aa b⁻¹b⁻¹=a b⁻¹a b⁻¹=(ab⁻¹)²。中间换序用到了交换律，ab⁻¹∈G 就是所需的根，故 K 为子群。"
            },
            {
              "title": "迁移练习 · 指数变号",
              "why": "自拟，以下为自行推导。交换群中改取负三次幂，能否仍用底数构造见证？指数为零呢？",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>令 x=a⁻³、y=b⁻³，单位元 e=e⁻³ 在集合内。xy⁻¹=a⁻³b³=(a⁻¹b)³=(ab⁻¹)⁻³，合并三份因子用了交换律。同样可将三份改为任意正整数份。指数为零时只有 e，ee⁻¹=e，仍封闭。</details>"
            }
          ],
          "examAnswer": "证明：<br>\n(1) 显然 $H_1\\subseteq M_2(\\mathbb{R})$。2 阶零矩阵 $O$ 满足 $O^T=O$，故 $O\\in H_1$，$H_1$ 非空。任取 $A,B\\in H_1$，有 $A^T=A,\\ B^T=B$，则 $(A-B)^T = A^T-B^T = A-B$，故 $A+(-B)=A-B\\in H_1$。由子群判定定理二得 $H_1\\le G$。<br>\n(2) 显然 $H_2\\subseteq G$。因 $e^2=e$，故 $e\\in H_2$，$H_2$ 非空。任取 $a,b\\in H_2$，有 $a^2=e,\\ b^2=e$。因 $G$ 为交换群，有 $(ab^{-1})^2 = a^2(b^{-1})^2 = a^2(b^2)^{-1} = e\\cdot e^{-1} = e$，故 $ab^{-1}\\in H_2$。由子群判定定理二得 $H_2\\le G$。",
          "rubric": [
            "(1) 验证 $O\\in H_1$ 非空（1分），正确用加法群逆元 $-B$ 证 $(A-B)^T=A-B$（3分），引用判定定理二（1分）（建议得分点）",
            "(2) 验证 $e\\in H_2$ 非空（1分），显式说明利用交换群性质推得 $(ab^{-1})^2=a^2(b^2)^{-1}=e$（3分），引用判定定理二（1分）"
          ],
          "pitfalls": [
            "第 (1) 问切勿错写成 $AB^{-1}$；第 (2) 问切勿漏写“因 $G$ 为交换群”这一关键依据！"
          ]
        },
        {
          "id": "T5-TR3",
          "title": "训练 3（群同态子群）：证明同态像 $f(H) \\le G_2$",
          "source": "原题：[S10] 封卫兵课件《第14章.3.2》P54 & P82 例题",
          "answerOrigin": "资料答案（已核验）",
          "target": "掌握群同态三大性质（$f(ab)=f(a)f(b),\\ f(e_1)=e_2,\\ f(b^{-1})=(f(b))^{-1}$）在子群证明中的衔接套路。",
          "stem": "设 $f$ 是群 $G_1$ 到群 $G_2$ 的同态映射，$H$ 是 $G_1$ 的子群（$H \\le G_1$）。\n<br>证明：同态像 $f(H) = \\{ f(h) \\mid h \\in H \\}$ 是 $G_2$ 的子群（即 $f(H) \\le G_2$）。",
          "translation": [
            {
              "phrase": "$H \\le G_1$",
              "symbol": "$e_1\\in H$；$a,b\\in H\\Rightarrow ab^{-1}\\in H$",
              "meaning": "$H$ 自身已满足子群判定定理二",
              "clue": "拉回 $H$ 里就能直接用 $ab^{-1}\\in H$"
            },
            {
              "phrase": "$x, y \\in f(H)$",
              "symbol": "$\\exists a,b\\in H,\\ f(a)=x,\\ f(b)=y$",
              "meaning": "每个像元素背后都有 $H$ 里的原身",
              "clue": "先拉回原身，用同态拼成一个 $f(\\dots)$"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：由 $e_1\\in H$ 推出 $f(H)$ 非空",
              "why": "$H$ 是 $G_1$ 的子群，故必含单位元 $e_1$，送进 $f$ 就得到 $f(e_1)\\in f(H)$！",
              "detail": "显然 $f(H)\\subseteq G_2$。因为 $H\\le G_1$，所以 $e_1\\in H$，从而 $f(e_1)\\in f(H)$（即 $e_2\\in f(H)$），因此 $f(H)$ 是 $G_2$ 的非空子集。"
            },
            {
              "title": "第 2 步：拉回原身 $a, b\\in H$，用同态性质把 $xy^{-1}$ 揉成 $f(ab^{-1})$",
              "why": "想证 $xy^{-1}\\in f(H)$，只需把它写成 $f(\\text{某个 } H \\text{ 中元素})$！",
              "detail": "任取 $x, y\\in f(H)$，由像的定义，存在 $a, b\\in H$ 使得 $f(a)=x,\\ f(b)=y$。<br>\n由群同态性质（$f(b)^{-1}=f(b^{-1})$ 与 $f(a)f(b^{-1})=f(ab^{-1})$）：\n$$xy^{-1} = f(a)(f(b))^{-1} = f(a)f(b^{-1}) = f(ab^{-1})$$\n因 $H\\le G_1$ 且 $a, b\\in H$，由子群判定定理二知 $ab^{-1}\\in H$，所以 $f(ab^{-1})\\in f(H)$，即 $xy^{-1}\\in f(H)$。<br>\n根据<strong>子群判定定理二</strong>，得证 $f(H) \\le G_2$。"
            },
            {
              "title": "迁移练习 · 固定点集",
              "why": "自拟，以下为自行推导。同态 h 把群映到自身。若 h(x)=x、h(y)=y，怎样验证固定点集对 xy⁻¹ 封闭？",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>h(e)=h(e)h(e)，左消去 h(e) 得 h(e)=e，故集合非空。h(y)h(y⁻¹)=h(e)=e，所以 h(y⁻¹)=h(y)⁻¹。于是 h(xy⁻¹)=h(x)h(y)⁻¹=xy⁻¹，按判定定理二即为子群。若等号两侧都有映射，就分别展开两侧再比较。</details>"
            }
          ],
          "examAnswer": "证明：显然 $f(H)\\subseteq G_2$。因为 $H\\le G_1$，所以 $G_1$ 的单位元 $e_1\\in H$，故 $f(e_1)\\in f(H)$，$f(H)$ 是 $G_2$ 的非空子集。<br>\n任取 $x, y\\in f(H)$，则存在 $a, b\\in H$ 使得 $f(a)=x,\\ f(b)=y$。由群同态性质知 $(f(b))^{-1}=f(b^{-1})$，于是：\n$$xy^{-1} = f(a)(f(b))^{-1} = f(a)f(b^{-1}) = f(ab^{-1})$$\n又因为 $H\\le G_1$ 且 $a, b\\in H$，所以 $ab^{-1}\\in H$，从而 $xy^{-1}=f(ab^{-1})\\in f(H)$。<br>\n由子群判定定理二可知，$f(H)\\le G_2$。",
          "rubric": [
            "由 $H\\le G_1$ 得 $e_1\\in H$ 证得 $f(H)$ 非空（2分，建议得分点）",
            "由 $x,y\\in f(H)$ 引出原像 $a,b\\in H$（2分）",
            "正确运用同态性质完成 $xy^{-1}=f(ab^{-1})$（4分），结合 $ab^{-1}\\in H$ 并引用判定定理二结题（2分）"
          ],
          "pitfalls": [
            "不要把 $f(b)^{-1}$ 未经说明直接跳过写成 $f(b^{-1})$，建议明确注明“由群同态性质 $(f(b))^{-1}=f(b^{-1})$”。"
          ]
        }
      ],
      "test": [
        {
          "id": "T5-TE1",
          "title": "测试 1（课件研讨题原题）：两个自同态的相等子集 $H=\\{x\\mid f(x)=g(x)\\}$",
          "source": "原题：[S10] 封卫兵课件《第14章.3.2》P88 研讨题 1",
          "answerOrigin": "自行推导参考答案（已核验）",
          "stem": "设 $\\langle G, \\circ\\rangle$ 是群，$f$ 和 $g$ 是 $G$ 上的两个自同态（即 $G$ 到 $G$ 的群同态），令\n$$H = \\{ x \\mid x \\in G \\land f(x) = g(x) \\}$$\n证明：$H$ 是 $G$ 的子群（即 $H \\le G$）。",
          "answer": "因 $f,g$ 为自同态，有 $f(e)=e=g(e)\\Rightarrow e\\in H$（非空）；任取 $a,b\\in H$，有 $f(a)=g(a),\\ f(b)=g(b)$，于是 $f(ab^{-1})=f(a)f(b)^{-1}=g(a)g(b)^{-1}=g(ab^{-1})$，故 $ab^{-1}\\in H$；由子群判定定理二得 $H\\le G$。",
          "steps": [
            "非空性：显然 $H \\subseteq G$。设 $e$ 为 $G$ 的单位元，由群同态性质有 $f(e) = e = g(e)$，从而 $e \\in H$，$H$ 非空。",
            "验证判定定理二：任取 $a, b \\in H$，则 $f(a) = g(a)$ 且 $f(b) = g(b)$。",
            "由群同态保持运算及逆元性质：$$f(a \\circ b^{-1}) = f(a) \\circ (f(b))^{-1} = g(a) \\circ (g(b))^{-1} = g(a \\circ b^{-1})$$",
            "因此 $a \\circ b^{-1} \\in H$。根据子群判定定理二，得证 $H \\le G$。"
          ],
          "rubric": [
            "利用 $f(e)=e=g(e)$ 证明 $e\\in H$（$H$ 非空）（2分，建议得分点）",
            "任取 $a,b\\in H$，规范利用同态性质证明 $f(ab^{-1})=g(ab^{-1})$（6分）",
            "引用子群判定定理二（或定理一）得出 $H\\le G$（2分）"
          ],
          "pitfalls": [
            "切勿漏证 $e\\in H$。"
          ]
        },
        {
          "id": "T5-TE2",
          "title": "测试 2（课件研讨题原题）：交换群的 $n$ 次幂子集 $G_n=\\{a^n\\mid a\\in G\\}$",
          "source": "原题：[S10] 封卫兵课件《第14章.3.2》P88 研讨题 2",
          "answerOrigin": "自行推导参考答案（已核验）",
          "stem": "设 $\\langle G, \\circ\\rangle$ 是交换群（阿贝尔群），$n$ 是任意给定的整数，令\n$$G_n = \\{ x \\mid \\exists a \\in G\\ (x = a^n) \\} = \\{ a^n \\mid a \\in G \\}$$\n证明：$G_n$ 是 $G$ 的子群（即 $G_n \\le G$）。",
          "answer": "因 $e = e^n \\in G_n$，故 $G_n$ 非空；任取 $x,y\\in G_n$，设 $x=a^n,\\ y=b^n\\ (a,b\\in G)$，因 $G$ 为交换群，有 $xy^{-1}=a^n(b^n)^{-1}=a^n(b^{-1})^n=(ab^{-1})^n$，又 $ab^{-1}\\in G$，故 $xy^{-1}\\in G_n$，由子群判定定理二得 $G_n\\le G$。",
          "steps": [
            "非空性：显然 $G_n \\subseteq G$。设 $e$ 为 $G$ 的单位元，因 $e = e^n \\in G_n$，故 $G_n$ 非空。",
            "验证判定定理二：任取 $x, y \\in G_n$，则存在 $a, b \\in G$ 使 $x = a^n,\\ y = b^n$。",
            "因 $G$ 是<strong>交换群</strong>，有 $(uv)^n = u^n v^n$，且 $(b^n)^{-1} = (b^{-1})^n$，所以：$$xy^{-1} = a^n (b^n)^{-1} = a^n (b^{-1})^n = (ab^{-1})^n$$",
            "因 $a, b \\in G$，故 $ab^{-1} \\in G$，从而 $xy^{-1} = (ab^{-1})^n \\in G_n$。由子群判定定理二得证 $G_n \\le G$。"
          ],
          "rubric": [
            "由 $e=e^n\\in G_n$ 证明 $G_n$ 非空（2分，建议得分点）",
            "由 $x,y\\in G_n$ 写出 $x=a^n, y=b^n$ 并显式利用交换群性质推得 $xy^{-1}=(ab^{-1})^n$（6分）",
            "指出 $ab^{-1}\\in G$ 并引用判定定理二得 $G_n\\le G$（2分）"
          ],
          "pitfalls": [
            "必须显式交代“因为 $G$ 是交换群，所以 $a^n(b^{-1})^n=(ab^{-1})^n$”！"
          ]
        },
        {
          "id": "T5-TE3",
          "title": "测试 3（真题原题）：从子群定义证明子群判定定理二",
          "source": "原题：[S04] 上海大学 2007–2008 秋《离散数学(二)》A 卷 题六 & [S10] 课件《第14章.3.2》P42（10分）",
          "answerOrigin": "资料答案（已核验）",
          "stem": "设 $\\langle G, *\\rangle$ 是群，$H \\subseteq G$ 且 $H \\neq \\varnothing$。试从子群的定义证明：\n<br>若对任意 $a, b \\in H$，都有 $a * b^{-1} \\in H$，则 $\\langle H, *\\rangle$ 是 $\\langle G, *\\rangle$ 的子群。",
          "answer": "按子群定义逐一验证四条：① 单位元 $e\\in H$：因 $H\\neq\\varnothing$ 取 $x\\in H$，有 $x*x^{-1}=e\\in H$；② 逆元：对 $\\forall a\\in H$，因 $e,a\\in H$ 有 $e*a^{-1}=a^{-1}\\in H$；③ 封闭性：对 $\\forall a,b\\in H$，因 $b^{-1}\\in H$ 有 $a*(b^{-1})^{-1}=a*b\\in H$；④ 结合律：因 $H\\subseteq G$ 且 $*$ 在 $G$ 上可结合，故 $*$ 在 $H$ 上可结合。从而 $\\langle H,*\\rangle \\le \\langle G,*\\rangle$。",
          "steps": [
            "① <strong>单位元</strong>：因 $H\\neq\\varnothing$，取 $x\\in H$，由已知得 $x*x^{-1}=e\\in H$，且对 $\\forall a\\in H\\subseteq G$ 有 $e*a=a*e=a$，故 $e$ 是 $\\langle H,*\\rangle$ 的单位元。",
            "② <strong>逆元</strong>：对任意 $a\\in H$，因 $e, a\\in H$，由已知得 $e*a^{-1}=a^{-1}\\in H$，故每个元素在 $H$ 中有逆元。",
            "③ <strong>封闭性</strong>：对任意 $a, b\\in H$，由②知 $b^{-1}\\in H$，再由已知得 $a*(b^{-1})^{-1} = a*b \\in H$，故封闭。",
            "④ <strong>结合律</strong>：因 $H\\subseteq G$ 且 $*$ 在 $G$ 上可结合，故 $*$ 在 $H$ 上可结合。综上 $\\langle H,*\\rangle$ 是群，即 $H\\le G$。"
          ],
          "rubric": [
            "利用 $H\\neq\\varnothing$ 取 $x\\in H$ 推出 $x*x^{-1}=e\\in H$（2.5分，建议得分点）",
            "由 $e,a\\in H$ 推出 $e*a^{-1}=a^{-1}\\in H$（2.5分）",
            "由 $a,b^{-1}\\in H$ 推出 $a*(b^{-1})^{-1}=a*b\\in H$ 证封闭性（2.5分）",
            "说明结合律由 $H\\subseteq G$ 继承并综合四条得证（2.5分）"
          ],
          "pitfalls": [
            "证明顺序绝不能乱：先出 $e$ → 再出 $a^{-1}$ → 最后出 $a*b$，且别漏写结合律继承！"
          ]
        }
      ]
    },
    {
      "id": "T6",
      "rank": 6,
      "zeroOrder": 4,
      "zeroStage": "第 2 阶段 · 集合关系与函数地基（先学本题，再攻大题 T4）",
      "name": "给集合、二元关系或具体函数，判性质并求商集、复合、反函数与偏序特殊元",
      "tags": [
        "客观题 50分核心",
        "第1, 4, 5章",
        "选/判/填"
      ],
      "rankReason": "客观题合计 50 分（15 空占 30 分）；本板块在 2020A、2012A 客观题中占比最高，涵盖关系性质、商集、右复合值域、反函数与偏序哈斯图等必考得分点。",
      "conceptLesson": {
        "intro": "<strong>先试一步</strong>　在集合 {1,2,3} 上只画 1 → 2 和 2 → 3。能否说图里有 1 → 3？<details class=\"starter\"><summary>核对思路</summary>不能。关系是已列出的有序对的集合，此处只有 (1,2) 和 (2,3)。传递性要求每条两步路线都有对应的直接箭头。此处缺 (1,3)，所以不传递。补上后再检查有没有新出现的两步路线。</details>",
        "table": {
          "headers": [
            "性质 / 关系类型",
            "通俗白话判定（看箭头/矩阵）",
            "严格数学定义",
            "高频误区提醒"
          ],
          "rows": [
            [
              "自反性",
              "<strong>每个点</strong>都有自环（主对角线全 1）",
              "$\\forall x\\in A,\\ \\langle x,x\\rangle\\in R$",
              "少一个自环就不是自反"
            ],
            [
              "反自反性",
              "<strong>所有点</strong>都没有自环（主对角线全 0）",
              "$\\forall x\\in A,\\ \\langle x,x\\rangle\\notin R$",
              "有 1 也有 0 则既不自反也不反自反"
            ],
            [
              "对称性",
              "有 $x\\to y$ 必有回箭 $y\\to x$（矩阵对称）",
              "$\\langle x,y\\rangle\\in R \\Rightarrow \\langle y,x\\rangle\\in R$",
              "只看不同点之间的双向边"
            ],
            [
              "反对称性",
              "<strong>禁止不同两点的双向边</strong>",
              "$\\langle x,y\\rangle\\in R \\land \\langle y,x\\rangle\\in R \\Rightarrow x=y$",
              "允许有自环，也允许完全没双向边！对称与反对称可共存！"
            ],
            [
              "传递性",
              "能连走两步 $x\\to y\\to z$ 必有一箭直达 $x\\to z$",
              "$\\langle x,y\\rangle,\\langle y,z\\rangle\\in R \\Rightarrow \\langle x,z\\rangle\\in R$",
              "$R_1\\cap R_2, R^{-1}$ 保传递；$R_1\\cup R_2$ 未必保传递"
            ],
            [
              "等价关系 / 偏序关系 / 函数",
              "等价=自反+对称+传递；偏序=自反+反对称+传递；函数=左全覆且单值",
              "等价划分出商集 $A/R$；偏序画哈斯图（去自环、去传递边、小下大上）",
              "哈斯图表示覆盖关系 $T$，其自反传递闭包 $rt(T)=R$ 可唯一还原原关系！"
            ]
          ]
        },
        "visual": "<div class=\"ascii-box\">【两条必背铁律：右复合接龙 + 哈斯图八元找法】\n\n1) 本校统一右复合（先左后右！）：\n   • 关系合成 S ∘ R ：从【左边 S】取 <x, y> ──接龙──> 去【右边 R】找 <y, z> ──输出──> <x, z>\n   • 函数复合 (f ∘ g)(x) = g(f(x)) ：先把 x 喂给【左边 f】，结果再喂给【右边 g】！\n\n2) 哈斯图子集 B ⊆ A 的 8 种特殊元（“四元在 B 内找，四界在 A 内找”）：\n   ┌────────────────────────────────────────────────────────────┐\n   │ 在【子集 B 内部】找：                                       │\n   │   • 极大元：B 中上方再无 B 中元素的点（可多个）             │\n   │   • 极小元：B 中下方再无 B 中元素的点（可多个）             │\n   │   • 最大元：唯一，且压在 B 中所有元素之上（可不存在）       │\n   │   • 最小元：唯一，且垫在 B 中所有元素之下（可不存在）       │\n   │ 在【全集 A 范围】找：                                       │\n   │   • 上界：A 中满足 ≥ B 里所有元素的点（B 自身元素也可当上界）│\n   │   • 上确界（最小上界）：所有上界里的最小元                  │\n   │   • 下界：A 中满足 ≤ B 里所有元素的点                       │\n   │   • 下确界（最大下界）：所有下界里的最大元                  │\n   └────────────────────────────────────────────────────────────┘</div>",
        "decisionTree": [
          "<strong>判关系性质/是非题</strong>：先列 3–4 个具体有序对，再用 2–3 元素小反例逐项排除；牢记“非对称 $\\neq$ 反对称”。",
          "<strong>算 $S\\circ R$ 或 $g^{-1}\\circ f(x)$</strong>：动笔前先大喊一声<strong>“先左后右”</strong>，再按顺序接龙或代入。",
          "<strong>求偏序特殊元</strong>：先画出“小下大上”的哈斯图（整除关系即约数在下、倍数在上），圈出子集 $B$，严格区分 $B$ 内与 $A$ 内。"
        ]
      },
      "warmups": [
        {
          "q": "集合 $A=\\{1,2\\}$ 上的关系 $R=\\{\\langle 1,1\\rangle\\}$ 是否同时满足对称性和反对称性？",
          "a": "<strong>是！</strong>因为没有不同两点之间的箭头：对称性条件满足，反对称性（禁止不同两点双向边）也满足。注意它不是自反的（缺 $\\langle 2,2\\rangle$）。"
        },
        {
          "q": "若 $S=\\{\\langle 1,2\\rangle\\},\\ R=\\{\\langle 2,3\\rangle\\}$，按本校右复合约定，$S\\circ R$ 等于什么？$R\\circ S$ 又等于什么？",
          "a": "$S\\circ R$ 先看左边 $S$（$1\\to 2$）再接右边 $R$（$2\\to 3$），故 $S\\circ R = \\mathbf{\\{\\langle 1,3\\rangle\\}}$；而 $R\\circ S$ 先看 $R$（$2\\to 3$），$S$ 里没有 $3$ 开头的，故 $R\\circ S = \\mathbf{\\varnothing}$！"
        },
        {
          "q": "商集 $A/R$ 写成 $\\{1,4,7\\},\\{2,5,8\\},\\{3,6\\}$ 对不对？",
          "a": "<strong>不对！</strong>商集是“等价类的集合”，最外面必须套一层总大括号，写作 $\\mathbf{\\{\\{1,4,7\\},\\{2,5,8\\},\\{3,6\\}\\}}$。"
        }
      ],
      "signals": [
        "不定项选择：给集合 $R=\\{\\langle x,y\\rangle\\mid\\dots\\}$ 或特定关系判五种关系性质/归属",
        "判断是非：关系运算（并/交/逆）是否保传递、对称与反对称辨析、复合函数反函数条件",
        "填空计算：求 $\\operatorname{ran}(S\\circ R)$、模 $m$ 商集 $A/R$、$g^{-1}\\circ f(x)$ 或偏序集极大/极小/确界"
      ],
      "conditions": "牢记<strong>右复合原则</strong>（$S\\circ R$ 与 $g^{-1}\\circ f$ 均是先左后右）；反对称只禁止不同元素的双向边，允许自环也允许无双向边；哈斯图严格区分“$B$ 内四元”与“$A$ 内四界”。",
      "template": [
        "判 5 种关系性质：列出具体有序对或 2–3 元反例，逐项检验自反、反自反、对称、反对称、传递。",
        "算关系合成 $S\\circ R$：从左边 $S$ 找 $\\langle x,y\\rangle$ 接右边 $R$ 的 $\\langle y,z\\rangle$ 得 $\\langle x,z\\rangle$；$\\operatorname{ran}$ 取全部第二元素。",
        "写模 $m$ 商集 $A/R$：按余数分堆，用双层大括号包裹。",
        "算 $g^{-1}\\circ f(x)$：先求 $g^{-1}(x)$，再按右复合代入 $f(g^{-1}(x))$。",
        "求偏序特殊元：画哈斯图，$B$ 内找极大/极小/最大/最小，$A$ 内找上/下界与确界。"
      ],
      "pitfalls": [
        "$R_1, R_2$ 传递时，$R_1\\cap R_2$ 与 $R^{-1}$ 必传递，但 $R_1\\cup R_2$ <strong>未必传递</strong>！",
        "算 $g^{-1}\\circ f(x)$ 极易错算成高数左复合 $g^{-1}(f(x))$——按本校定义应是 $f(g^{-1}(x))$！",
        "子集 $B$ 自身的元素也可以充当 $B$ 的上界或下界（因为偏序满足自反性 $x\\preceq x$），千万别把 $B$ 里的端点漏掉！"
      ],
      "train": [
        {
          "id": "T6-TR1",
          "title": "训练 1（入门 · 不定项选择）：判别自然数集上 $y=x+1$ 的关系性质",
          "source": "原题：[S02] 上海大学 2020–2021 冬《离散数学(一)》A 卷 一.2（2分）",
          "answerOrigin": "资料答案（已核验）",
          "target": "掌握把抽象集合关系转成具体箭头链，逐项检验反自反、对称、反对称、传递四性质，避免漏选反对称性。",
          "stem": "【不定项选择】设 $R$ 是自然数集合 $\\mathbb{N}$ 上的关系，且 $R = \\{ \\langle x, y\\rangle \\mid x, y \\in \\mathbb{N},\\ y = x + 1 \\}$，则下列性质中 $R$ 具有哪些性质？（　　）\n<br>A. 反自反性　　B. 对称性　　C. 反对称性　　D. 传递性",
          "translation": [
            {
              "phrase": "集合 $\\mathbb{N}$",
              "symbol": "$\\{0,1,2,3,\\dots\\}$",
              "meaning": "自然数集（含 0）",
              "clue": "可代 0, 1, 2 检验"
            },
            {
              "phrase": "$R=\\{\\langle x,y\\rangle\\mid y=x+1\\}$",
              "symbol": "$0\\to 1\\to 2\\to 3\\to\\dots$",
              "meaning": "后项比前项大 1 的单向递增链",
              "clue": "具体有序对：$\\langle 0,1\\rangle,\\langle 1,2\\rangle,\\langle 2,3\\rangle,\\dots$"
            },
            {
              "phrase": "不定项选择",
              "symbol": "可能选 1–4 个",
              "meaning": "必须逐项检验 ABCD",
              "clue": "最易漏选 C（反对称性）"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：把抽象定义展开成具体有序对清单",
              "why": "零基础面对集合描述法最容易发懵，写出前 4 个有序对，所有箭头方向一目了然。",
              "detail": "将 $x=0,1,2,3$ 代入 $y=x+1$，得：\n$$R = \\{\\langle 0,1\\rangle,\\ \\langle 1,2\\rangle,\\ \\langle 2,3\\rangle,\\ \\langle 3,4\\rangle,\\ \\dots\\}$$\n有向图是一条无限单向链：$0 \\to 1 \\to 2 \\to 3 \\to \\dots$。"
            },
            {
              "title": "第 2 步：逐项填写 A/B/C/D 四性质核验表",
              "why": "逐条按定义代算，给出明确“成立证明”或“具体反例”，绝不凭感觉猜。",
              "detail": "<table class=\"mini-table\">\n<thead><tr><th>选项与性质</th><th>检验算式 / 反例</th><th>结论</th></tr></thead>\n<tbody>\n<tr class=\"hl-ok\"><td><strong>A. 反自反性</strong></td><td>若 $\\langle x,x\\rangle\\in R$ 则 $x=x+1 \\Rightarrow 0=1$（矛盾），故 $\\forall x\\in\\mathbb{N},\\ \\langle x,x\\rangle\\notin R$</td><td><strong>成立（选 A）</strong></td></tr>\n<tr><td><strong>B. 对称性</strong></td><td>$\\langle 0,1\\rangle\\in R$（因 $1=0+1$），但 $\\langle 1,0\\rangle\\notin R$（因 $0\\neq 1+1$）</td><td>不成立（排 B）</td></tr>\n<tr class=\"hl-ok\"><td><strong>C. 反对称性</strong></td><td>假设 $\\langle x,y\\rangle\\in R$ 且 $\\langle y,x\\rangle\\in R$，则 $y=x+1$ 且 $x=y+1$，相加得 $0=2$（不可能！）。蕴含式前件恒假，故反对称成立</td><td><strong>成立（选 C）</strong></td></tr>\n<tr><td><strong>D. 传递性</strong></td><td>$\\langle 0,1\\rangle\\in R$ 且 $\\langle 1,2\\rangle\\in R$，但 $\\langle 0,2\\rangle\\notin R$（因 $2\\neq 0+1$）</td><td>不成立（排 D）</td></tr>\n</tbody></table>"
            },
            {
              "title": "扩展到传递闭包",
              "why": "在 {1,2,3} 上限制原关系。用 Warshall 算法补齐所有可经中间点到达的有序对，行表示起点，列表示终点，1 表示有边。",
              "detail": "<pre>起始        允许经 2 后\n0 1 0       0 1 1\n0 0 1       0 0 1\n0 0 0       0 0 0</pre>依次允许经过 1、2、3。1 无入边，不更新。因 (1,2) 与 (2,3) 均为 1，把 (1,3) 置 1。3 无出边，不更新。右表即最小的包含原关系的传递关系。"
            },
            {
              "title": "迁移练习 · 关系的多重身份",
              "why": "自拟，以下为自行推导。集合 {甲,乙} 上只给 (甲,甲)。补入 (乙,乙) 前后，核对四种性质和每个输入的输出数。",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>原来乙没有自环也没有输出，故不自反且不是全域函数。补后两点都有自环。反向仍是原环，故对称；不同点之间无双向边，故反对称；接两步仍是原环，故传递。自反、对称、传递组成等价关系，自反、反对称、传递组成偏序。每个输入唯一输出，故也是函数。</details>"
            }
          ],
          "examAnswer": "答：<strong>AC</strong>。<br>\n（理由：对任意 $x\\in\\mathbb{N}$ 有 $x\\neq x+1$，故反自反；不可能同时满足 $y=x+1$ 与 $x=y+1$，故反对称；$\\langle 0,1\\rangle\\in R$ 而 $\\langle 1,0\\rangle\\notin R$，故不对称；$\\langle 0,1\\rangle,\\langle 1,2\\rangle\\in R$ 而 $\\langle 0,2\\rangle\\notin R$，故不传递。）",
          "rubric": [
            "正确判出反自反性（$\\forall x,\\ x\\neq x+1$）选 A（建议核验点，占 1 分基础判定）",
            "正确判出反对称性（无不同元素的双向边，前件恒假）选 C 且排除 B、D，选全 AC 得满分 2 分（官方不定项标准）"
          ],
          "pitfalls": [
            "90% 的失分是只选 A 漏选 C——误以为“反对称必须有自环”。牢记：空关系、$x<y$、$y=x+1$ 全部是反对称的！"
          ]
        },
        {
          "id": "T6-TR2",
          "title": "训练 2（进阶 · 判断是非 3 连）：对称与反对称、传递并集与复合满射逆命题",
          "source": "原题：[S03] 上海大学 2012–2013 秋《离散数学(一)》A 卷 二.3, 二.4, 二.5（各2分）",
          "answerOrigin": "资料答案（已核验）",
          "target": "掌握用 2–3 元素极小反例秒杀关系与函数是非题，厘清对称/反对称非互补、并集不保传递以及复合满射“前管单、后管满”的方向。",
          "stem": "【判断是非】判断下列 3 个命题的真假（对打 √，错打 ×）：\n<ol>\n<li>非空集合 $A$ 上的关系 $R$ 如果不是对称的，一定是反对称的。</li>\n<li>$R_1$ 和 $R_2$ 分别是非空集合 $A$ 上的关系，若 $R_1$ 和 $R_2$ 是传递的，则 $R_1 \\cup R_2$ 也是传递的。</li>\n<li>若 $f: A \\to B,\\ g: B \\to C$ 都是满射的，则 $f \\circ g$ 是满射；反之亦然。</li>\n</ol>",
          "translation": [
            {
              "phrase": "命题(1)：非对称 ⇒ 必反对称？",
              "symbol": "$\\neg\\text{对称}\\stackrel{?}{\\Rightarrow}\\text{反对称}$",
              "meaning": "找“既不对称又不反对称”的反例",
              "clue": "放 1 对双向边 + 1 条单向边"
            },
            {
              "phrase": "命题(2)：传递的并集必传递？",
              "symbol": "$R_1,R_2\\text{传递}\\stackrel{?}{\\Rightarrow}R_1\\cup R_2\\text{传递}$",
              "meaning": "拼出两步链但缺直达边",
              "clue": "令 $R_1=\\{\\langle 1,2\\rangle\\},\\ R_2=\\{\\langle 2,3\\rangle\\}$"
            },
            {
              "phrase": "命题(3)：反之亦然",
              "symbol": "$f\\circ g\\text{满射}\\stackrel{?}{\\Rightarrow}f,g\\text{均满射}$",
              "meaning": "检查后半句逆命题是否成立",
              "clue": "套用口诀：右复合 $f\\circ g$ 满射只保证右边 $g$ 满射"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：构造 3 元素反例击破命题 (1)",
              "why": "对称和反对称既可以同时成立（如 $\\{\\langle 1,1\\rangle\\}$），也可以同时不成立！只要同时塞进一对双向边和一条单向边，两者全部破坏。",
              "detail": "取 $A=\\{1,2,3\\}$，$R = \\{\\langle 1,2\\rangle, \\langle 2,1\\rangle, \\langle 2,3\\rangle\\}$：\n<ul>\n<li>有 $\\langle 2,3\\rangle\\in R$ 但 $\\langle 3,2\\rangle\\notin R \\Longrightarrow$ <strong>不是对称的</strong>；</li>\n<li>同时有 $\\langle 1,2\\rangle\\in R$ 与 $\\langle 2,1\\rangle\\in R$ 且 $1\\neq 2 \\Longrightarrow$ <strong>也不是反对称的</strong>！</li>\n</ul>\n因此“非对称必反对称”为假，<strong>(1) 判 ×</strong>。"
            },
            {
              "title": "第 2 步：构造单边拼接反例击破命题 (2)（顺记保传递运算）",
              "why": "单个关系只有一条边时，根本凑不出两步路，所以各自平凡传递；但并起来以后凑出了 $1\\to 2\\to 3$，却缺 $\\langle 1,3\\rangle$。",
              "detail": "取 $A=\\{1,2,3\\}$，$R_1 = \\{\\langle 1,2\\rangle\\}$（传递），$R_2 = \\{\\langle 2,3\\rangle\\}$（传递）。<br>\n并集 $R_1\\cup R_2 = \\{\\langle 1,2\\rangle, \\langle 2,3\\rangle\\}$ 中有 $1\\to 2$ 与 $2\\to 3$，但 $\\langle 1,3\\rangle\\notin R_1\\cup R_2$，<strong>不传递</strong>！故 <strong>(2) 判 ×</strong>。<br>\n<small>对比牢记：交集 $R_1\\cap R_2$ 与逆关系 $R^{-1}$ <strong>一定保持传递性</strong>（若 $\\langle x,y\\rangle,\\langle y,z\\rangle\\in R^{-1}$，则 $\\langle z,y\\rangle,\\langle y,x\\rangle\\in R \\Rightarrow \\langle z,x\\rangle\\in R \\Rightarrow \\langle x,z\\rangle\\in R^{-1}$）。</small>"
            },
            {
              "title": "第 3 步：拆解“反之亦然”，用极小函数反例击破命题 (3)",
              "why": "前半句“$f,g$ 满射 $\\Rightarrow f\\circ g$ 满射”为真；但“反之亦然”要求逆命题“$f\\circ g$ 满射 $\\Rightarrow f,g$ 都满射”也成立——我们在 $B$ 中多放一个没人映射到的点即可反驳 $f$ 满射。",
              "detail": "取 $A=\\{1\\},\\ B=\\{a,b\\},\\ C=\\{c\\}$，定义 $f(1)=a$，$g(a)=c,\\ g(b)=c$：\n<ul>\n<li>复合 $(f\\circ g)(1) = g(f(1)) = g(a) = c$，覆盖了 $C=\\{c\\}$，故 $f\\circ g$ 是<strong>满射</strong>（甚至是双射）；</li>\n<li>但 $B$ 中元素 $b$ 没有原像，故 $f$ <strong>不是满射</strong>（且 $g(a)=g(b)$ 故 $g$ 不是单射）！</li>\n</ul>\n因此逆命题不成立，<strong>(3) 判 ×</strong>。"
            },
            {
              "title": "迁移练习 · 反向箭头",
              "why": "自拟，以下为自行推导。传递关系中已有 a→b→c。全部反向后，从 c 到 a 的直达边从哪来？若两次映射合起来可逆，中间能否有多余元素？",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>原关系必有 a→c，反向即 c→a。因 a,b,c 任意，反向两步仍能接通。另看 {0}→{甲,乙}→{1}，0 只到甲，甲乙都到 1。整链 0→1 可逆，首段漏乙、末段合并两点。</details>"
            }
          ],
          "examAnswer": "答：(1) ×；(2) ×；(3) ×。",
          "rubric": [
            "(1) 判 ×（2分，官方标准；核心依据：对称与反对称非互补，可构造兼含双向边与单向边的反例）",
            "(2) 判 ×（2分，官方标准；核心依据：传递关系对并集不封闭，反例 $R_1=\\{\\langle 1,2\\rangle\\}, R_2=\\{\\langle 2,3\\rangle\\}$）",
            "(3) 判 ×（2分，官方标准；核心依据：逆命题“$f\\circ g$ 满射 $\\Rightarrow f$ 满射”不成立）"
          ],
          "pitfalls": [
            "判断题只要出现“反之亦然”、“一定”、“必”，立刻拆开前半句和后半句分别验，90% 的坑藏在后半句！"
          ]
        },
        {
          "id": "T6-TR3",
          "title": "训练 3（综合 · 填空计算 4 连）：右复合值域、模 3 商集、反函数右复合与整除哈斯图八元",
          "source": "原题+拓展：[S02] 2020–2021A 三.3, 三.4, 三.5（各2分） + 自拟整除偏序集哈斯图（对齐测试 3）",
          "answerOrigin": "前 3 题为资料答案，第 4 题经 Python 核验",
          "svg": "<svg viewBox=\"0 0 280 210\" class=\"graph-svg\" style=\"max-width:300px\" aria-label=\"整除偏序集{1,2,3,4,6,12}哈斯图\">\n  <line x1=\"140\" y1=\"30\" x2=\"90\" y2=\"85\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"140\" y1=\"30\" x2=\"190\" y2=\"85\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"90\" y1=\"85\" x2=\"90\" y2=\"140\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"190\" y1=\"85\" x2=\"90\" y2=\"140\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"190\" y1=\"85\" x2=\"190\" y2=\"140\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"90\" y1=\"140\" x2=\"140\" y2=\"185\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"190\" y1=\"140\" x2=\"140\" y2=\"185\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <circle cx=\"140\" cy=\"30\" r=\"15\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.2\"/>\n  <text x=\"140\" y=\"35\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#92400e\">12</text>\n  <circle cx=\"90\" cy=\"85\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"90\" y=\"90\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">4</text>\n  <circle cx=\"190\" cy=\"85\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"190\" y=\"90\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">6</text>\n  <circle cx=\"90\" cy=\"140\" r=\"15\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2.2\"/>\n  <text x=\"90\" y=\"145\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#115e59\">2</text>\n  <circle cx=\"190\" cy=\"140\" r=\"15\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2.2\"/>\n  <text x=\"190\" y=\"145\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#115e59\">3</text>\n  <circle cx=\"140\" cy=\"185\" r=\"15\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2.2\"/>\n  <text x=\"140\" y=\"190\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#334155\">1</text>\n  <text x=\"235\" y=\"34\" font-size=\"11\" fill=\"#64748b\">越大越靠上</text>\n  <text x=\"235\" y=\"189\" font-size=\"11\" fill=\"#64748b\">越小越靠下</text>\n</svg>",
          "target": "一次性打通本章全部 4 类填空计算：关系右复合值域、模 m 商集、反函数右复合以及看哈斯图读偏序 8 种特殊元。",
          "stem": "【填空计算】完成下列 4 题（第 4 题对应上方哈斯图）：\n<ol>\n<li>设 $R, S$ 是 $A=\\{a,b,c\\}$ 上的关系，$R=\\{\\langle a,b\\rangle,\\langle a,c\\rangle,\\langle b,c\\rangle\\}$，$S=\\{\\langle a,c\\rangle,\\langle b,a\\rangle\\}$，则 $\\operatorname{ran}(S \\circ R) =$ ______。</li>\n<li>令 $A=\\{1,2,\\dots,8\\}$，$A$ 上模 3 同余关系 $R=\\{\\langle x,y\\rangle \\mid x\\equiv y\\pmod 3\\}$，则商集 $A/R =$ ______。</li>\n<li>设函数 $f(x) = e^x - x^2,\\ g(x) = x - 2$，则 $(g^{-1}\\circ f)(x) =$ ______。</li>\n<li>如上方哈斯图所示的整除偏序集 $\\langle A, \\mid\\rangle$，其中 $A=\\{1,2,3,4,6,12\\}$：\n<br>① 子集 $B_1=\\{2,3\\}$ 的极大元为 ____，上界为 ____，上确界为 ____，下确界为 ____；\n<br>② 子集 $B_2=\\{4,6\\}$ 的极小元为 ____，最大元为 ____，下界为 ____，下确界为 ____。</li>\n</ol>",
          "translation": [
            {
              "phrase": "(1) $\\operatorname{ran}(S\\circ R)$",
              "symbol": "先左 $S$ 后右 $R$，取第二元",
              "meaning": "$\\langle x,y\\rangle\\in S$ 接 $\\langle y,z\\rangle\\in R$ 得 $\\langle x,z\\rangle$",
              "clue": "千万别先查 $R$ 后查 $S$"
            },
            {
              "phrase": "(2) 商集 $A/R$",
              "symbol": "$\\{[1],[2],[3]\\}$",
              "meaning": "按除以 3 余数分 3 堆，套双层大括号",
              "clue": "元素总数 $3+3+2=8$ 检查不漏数"
            },
            {
              "phrase": "(3) $(g^{-1}\\circ f)(x)$",
              "symbol": "$f(g^{-1}(x))$",
              "meaning": "先求 $g^{-1}(x)$，再代入 $f$",
              "clue": "右复合：左边先作用！"
            },
            {
              "phrase": "(4) 整除偏序集八元",
              "symbol": "$a\\mid b \\iff a$ 在 $b$ 下方有向上路",
              "meaning": "极大/极小/最大/最小看 $B$ 内；上/下界与确界看全集 $A$",
              "clue": "对照上方哈斯图数路径"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：接龙算 (1) —— 先从左关系 $S$ 出发对接右关系 $R$",
              "why": "把 $S$ 里每个有序对的尾巴去匹配 $R$ 里有序对的头，绝不会漏也不会搞反方向。",
              "detail": "$S = \\{\\langle a,c\\rangle,\\ \\langle b,a\\rangle\\}$，$R = \\{\\langle a,b\\rangle,\\ \\langle a,c\\rangle,\\ \\langle b,c\\rangle\\}$：\n<ul>\n<li>取 $S$ 中 $\\langle a, c\\rangle$：尾巴为 $c$，查 $R$ 中以 $c$ 开头的有序对 $\\to$ 无；</li>\n<li>取 $S$ 中 $\\langle b, a\\rangle$：尾巴为 $a$，查 $R$ 中以 $a$ 开头的有序对 $\\to$ 有 $\\langle a,b\\rangle$ 和 $\\langle a,c\\rangle$，接龙拼出 $\\langle b,b\\rangle$ 与 $\\langle b,c\\rangle$。</li>\n</ul>\n故 $S\\circ R = \\{\\langle b,b\\rangle,\\ \\langle b,c\\rangle\\}$，取所有第二元素得值域：\n$$\\operatorname{ran}(S\\circ R) = \\{b, c\\}$$"
            },
            {
              "title": "第 2 步：按余数分组写 (2) —— 双层大括号写出商集 $A/R$",
              "why": "把 $1,2,3,4,5,6,7,8$ 逐个除以 3 看余数，余数相同的放进同一个等价类。",
              "detail": "<ul>\n<li>余 1：$1, 4, 7 \\Rightarrow \\{1,4,7\\}$；</li>\n<li>余 2：$2, 5, 8 \\Rightarrow \\{2,5,8\\}$；</li>\n<li>余 0：$3, 6 \\Rightarrow \\{3,6\\}$。</li>\n</ul>\n验证 $3+3+2=8$ 无遗漏，最外层加总大括号得：\n$$A/R = \\{\\{1,4,7\\},\\ \\{2,5,8\\},\\ \\{3,6\\}\\}$$"
            },
            {
              "title": "第 3 步：拆两步算 (3) —— 先求反函数 $g^{-1}(x)$，再代入 $f$",
              "why": "右复合公式 $(g^{-1}\\circ f)(x) = f(g^{-1}(x))$：左边 $g^{-1}$ 先吃进 $x$，产出结果再喂给右边 $f$。",
              "detail": "① 求 $g^{-1}$：令 $y = g(x) = x - 2 \\Rightarrow x = y + 2$，故 $g^{-1}(x) = x + 2$。<br>\n② 右复合代入 $f(u) = e^u - u^2$：\n$$(g^{-1}\\circ f)(x) = f\\big(g^{-1}(x)\\big) = f(x + 2) = e^{x+2} - (x+2)^2$$"
            },
            {
              "title": "第 4 步：看哈斯图读 (4) —— 逐项对照“$B$ 内四元 vs $A$ 内四界”",
              "why": "在整除偏序集里，$x\\preceq y$ 就是“$x$ 整除 $y$”，图上表现为从 $x$ 沿折线能一直往上走到 $y$。",
              "detail": "<table class=\"mini-table\">\n<thead><tr><th>子集</th><th>$B$ 内位置关系</th><th>极大/极小/最大/最小（$B$ 内）</th><th>上界/上确界/下界/下确界（$A$ 内）</th></tr></thead>\n<tbody>\n<tr><td><strong>$B_1=\\{2,3\\}$</strong></td><td>$2$ 与 $3$ 互不整除（左右并列）</td><td>极大元：$2, 3$；极小元：$2, 3$；无最大/最小元</td><td>同时是 $2,3$ 倍数的数：<strong>上界 $6, 12$</strong>，其中最小者<strong>上确界 $=6$</strong>；同时整除 $2,3$ 的数：<strong>下界 $1$</strong>，<strong>下确界 $=1$</strong></td></tr>\n<tr><td><strong>$B_2=\\{4,6\\}$</strong></td><td>$4$ 与 $6$ 互不整除（左右并列）</td><td>极大元：$4, 6$；<strong>极小元：$4, 6$</strong>；<strong>最大元：无</strong>（$4,6$ 互不可比）</td><td>同时是 $4,6$ 倍数：上界 $12$，上确界 $=12$；同时整除 $4,6$：<strong>下界 $1, 2$</strong>，其中最大者<strong>下确界 $=2$</strong></td></tr>\n</tbody></table>"
            },
            {
              "title": "迁移练习 · 还原比较关系",
              "why": "自拟，以下为自行推导。整除集 {1,2,3,6} 只画 1→2、1→3、2→6、3→6。补哪些对？子集 {2,3} 的上界与极大元各在哪找？",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>补四个自身对和沿两条路得到的同一个 (1,6)。在全集找同时被 2、3 整除的数，仅 6，故上确界为 6。只看子集，2、3 不可比，均极大，无最小元。回看反函数，实数平方把 1、−1 都送到 1，不单射；即使再平移输出，两值仍相同。</details>"
            }
          ],
          "examAnswer": "答：<br>\n(1) $\\{b, c\\}$；<br>\n(2) $\\{\\{1,4,7\\},\\ \\{2,5,8\\},\\ \\{3,6\\}\\}$；<br>\n(3) $e^{x+2} - (x+2)^2$；<br>\n(4) ① 极大元：$2, 3$；上界：$6, 12$；上确界：$6$；下确界：$1$；② 极小元：$4, 6$；最大元：无；下界：$1, 2$；下确界：$2$。",
          "rubric": [
            "(1) 按右复合正确求出 $S\\circ R=\\{\\langle b,b\\rangle,\\langle b,c\\rangle\\}$ 并取第二元得 $\\{b,c\\}$（2分，官方标准）",
            "(2) 正确按模 3 分组且使用双层大括号写出 $\\{\\{1,4,7\\},\\{2,5,8\\},\\{3,6\\}\\}$（2分，官方标准；漏外层大括号扣分）",
            "(3) 正确求得 $g^{-1}(x)=x+2$ 并按右复合代入得 $e^{x+2}-(x+2)^2$（2分，官方标准）",
            "(4) 正确区分 $B$ 内四元与 $A$ 内四界，准确写出 $B_1, B_2$ 各特殊元（建议每小问 1 分，共 2 分）"
          ],
          "pitfalls": [
            "(1)(3) 两题连续考右复合，用错方向一次丢 4 分！",
            "(4) 易把 $B_2=\\{4,6\\}$ 的“最大元”错填成 $12$——$12\\notin B_2$！$12$ 是上界/上确界，不是最大元！"
          ]
        }
      ],
      "test": [
        {
          "id": "T6-TE1",
          "title": "测试 1（不定项选择）：恒等关系 $I_A$ 的全部归属",
          "source": "原题：[S02] 上海大学 2020–2021 冬《离散数学(一)》A 卷 一.4（2分）",
          "answerOrigin": "资料答案（已核验）",
          "objType": "multi",
          "options": [
            {
              "key": "A",
              "text": "等价关系"
            },
            {
              "key": "B",
              "text": "偏序关系"
            },
            {
              "key": "C",
              "text": "函数"
            },
            {
              "key": "D",
              "text": "都不是"
            }
          ],
          "stem": "【不定项选择】设集合 $A = \\{a, b, c\\}$，则集合 $A$ 上的恒等关系 $I_A$ 是（　　）。",
          "answer": "ABC",
          "steps": [
            "$I_A = \\{\\langle a,a\\rangle, \\langle b,b\\rangle, \\langle c,c\\rangle\\}$ 具有自反性、对称性、反对称性、传递性。",
            "自反 + 对称 + 传递 $\\Rightarrow$ 等价关系（选 A）；自反 + 反对称 + 传递 $\\Rightarrow$ 偏序关系（选 B）；",
            "对每个 $x\\in A$ 恰有唯一 $y=x$ 使 $\\langle x,y\\rangle\\in I_A \\Rightarrow$ 是 $A$ 到 $A$ 的恒等函数（选 C）。故全选 ABC。"
          ],
          "rubric": [
            "核验 $I_A$ 满足自反、对称、传递，判定为等价关系（选 A）",
            "核验 $I_A$ 无不同元素双向边故满足反对称，判定为偏序关系（选 B）",
            "核验 $I_A$ 定义域全覆盖且单值，判定为函数（选 C）；选全 ABC 得满分 2 分（官方标准）"
          ],
          "pitfalls": [
            "极易漏选 B（误以为对称和反对称互斥）或漏选 C（忘了函数是特殊的二元关系）。"
          ]
        },
        {
          "id": "T6-TE2",
          "title": "测试 2（判断是非 3 连）：逆关系传递性、哈斯图还原与反函数条件",
          "source": "原题：[S02] 上海大学 2020–2021 冬《离散数学(一)》A 卷 二.3, 二.4, 二.5（各2分）",
          "answerOrigin": "资料答案（已核验）",
          "objType": "tf-group",
          "subitems": [
            {
              "label": "(1)",
              "text": "设 $R$ 是非空集合 $A$ 上的传递关系，则 $R^{-1}$ 也是 $A$ 上的传递关系。",
              "ans": "T"
            },
            {
              "label": "(2)",
              "text": "从偏序关系 $R$ 的哈斯图可以写出 $R$ 的关系集合表达式。",
              "ans": "T"
            },
            {
              "label": "(3)",
              "text": "设 $f: A\\to B,\\ g: B\\to C$ 都是函数，若 $f\\circ g$ 有反函数，则 $f$ 和 $g$ 一定都是双射的。",
              "ans": "F"
            }
          ],
          "stem": "【判断是非】判断下列 3 个命题的真假：\n<ol>\n<li>设 $R$ 是非空集合 $A$ 上的传递关系，则 $R^{-1}$ 也是 $A$ 上的传递关系。</li>\n<li>从偏序关系 $R$ 的哈斯图可以写出 $R$ 的关系集合表达式。</li>\n<li>设 $f: A\\to B,\\ g: B\\to C$ 都是函数，若 $f\\circ g$ 有反函数，则 $f$ 和 $g$ 一定都是双射的。</li>\n</ol>",
          "answer": "(1) √；(2) √；(3) ×。",
          "steps": [
            "(1) √：若 $\\langle x,y\\rangle\\in R^{-1}$ 且 $\\langle y,z\\rangle\\in R^{-1}$，则 $\\langle z,y\\rangle\\in R$ 且 $\\langle y,x\\rangle\\in R$，由 $R$ 传递得 $\\langle z,x\\rangle\\in R$，故 $\\langle x,z\\rangle\\in R^{-1}$。",
            "(2) √：哈斯图表示覆盖关系 $T$，其自反传递闭包 $rt(T) = R$，故可唯一还原 $R$ 的关系集合表达式。",
            "(3) ×：$f\\circ g$ 有反函数 $\\iff f\\circ g$ 是双射 $\\Rightarrow$ 只保证 $f$ 单射、$g$ 满射，不保证 $f$ 满射或 $g$ 单射（如 $A=\\{1\\}, B=\\{a,b\\}, C=\\{1\\}$ 反例）。"
          ],
          "rubric": [
            "(1) 正确判 √（2分，官方标准；依据：$R^{-1}$ 保持传递性）",
            "(2) 正确判 √（2分，官方标准；依据：覆盖关系的自反传递闭包唯一还原偏序 $R$）",
            "(3) 正确判 ×（2分，官方标准；依据：$f\\circ g$ 双射仅推出 $f$ 单射、$g$ 满射）"
          ],
          "pitfalls": [
            "第 (3) 题先将“有反函数”译成“双射”，再套用“前单后满”定理立刻识破！"
          ]
        },
        {
          "id": "T6-TE3",
          "title": "测试 3（填空计算 3 连）：整除偏序集特殊元与具体函数复合反函数",
          "source": "改编自：[S06]《关系函数复习题》题 7 & 题 8",
          "answerOrigin": "资料答案（已核验）",
          "objType": "fill-group",
          "subitems": [
            {
              "label": "(1)",
              "text": "在偏序集 $\\langle A, \\mid\\rangle$ 中，$A=\\{2,3,4,6,9,12,18\\}$，子集 $B_1=\\{2,4\\}$ 的上界是 ____，上确界是 ____；",
              "ans": "4,12; 4"
            },
            {
              "label": "(2)",
              "text": "上题中子集 $B_2=\\{4,6,9\\}$ 的极大元是 ____，最小元是 ____；",
              "ans": "4,6,9; 无"
            },
            {
              "label": "(3)",
              "text": "设 $f,g:\\mathbb{R}\\to\\mathbb{R}$，$f(x)=x^2-2,\\ g(x)=x+4$，则 $(f\\circ g)(x)=$ ____，$g^{-1}(x)=$ ____。",
              "ans": "x^2+2; x-4"
            }
          ],
          "stem": "【填空计算】完成下列 3 题：\n<ol>\n<li>设偏序集 $\\langle A, \\mid\\rangle$（整除关系），$A=\\{2,3,4,6,9,12,18\\}$，求子集 $B_1=\\{2,4\\}$ 的上界和上确界；</li>\n<li>接上题，求子集 $B_2=\\{4,6,9\\}$ 的极大元和最小元；</li>\n<li>设实数函数 $f(x)=x^2-2,\\ g(x)=x+4$，求右复合 $(f\\circ g)(x)$，并指出 $f, g$ 谁有反函数并写出该反函数。</li>\n</ol>",
          "answer": "(1) 上界：$4, 12$；上确界：$4$。(2) 极大元：$4, 6, 9$；最小元：无。(3) $(f\\circ g)(x)=g(f(x))=x^2+2$；$f$ 非双射无反函数，$g$ 有反函数 $g^{-1}(x)=x-4$。",
          "steps": [
            "(1) $B_1=\\{2,4\\}$ 的上界是 $A$ 中能同时被 2 和 4 整除（即 4 的倍数）的数，有 $4, 12$（注意 $4$ 自身也是上界！）；上确界是上界集合 $\\{4,12\\}$ 的最小元，即 $4$。",
            "(2) $B_2=\\{4,6,9\\}$ 中任意两元素互不整除，每个元素在 $B_2$ 内上方无其他元素，故极大元为 $4,6,9$；因无元素能整除其余两者，故无最小元。",
            "(3) 按右复合 $(f\\circ g)(x) = g(f(x)) = (x^2-2)+4 = x^2+2$；$f(x)=x^2-2$ 既非单射（$f(1)=f(-1)$）也非满射，无反函数；$g(x)=x+4$ 是双射，$g^{-1}(x)=x-4$。"
          ],
          "rubric": [
            "(1) 找全上界 $4,12$（不漏元素 $4$ 自身）得 1 分，求得上确界 $4$ 得 1 分（建议得分点）",
            "(2) 写全极大元 $4,6,9$ 得 1 分，判出最小元“无”得 1 分（建议得分点）",
            "(3) 按右复合算得 $(f\\circ g)(x)=x^2+2$ 得 1 分，正确判定仅 $g$ 有反函数且 $g^{-1}(x)=x-4$ 得 1 分（建议得分点）"
          ],
          "pitfalls": [
            "子集 $B_1=\\{2,4\\}$ 中的元素 $4$ 自身也是 $B_1$ 的上界（因为 $2\\mid 4$ 且 $4\\mid 4$），切勿漏掉 $4$！"
          ]
        }
      ]
    },
    {
      "id": "T7",
      "rank": 7,
      "zeroOrder": 1,
      "zeroStage": "第 1 阶段 · 全科零基础总起点（最先学本题，打通 T1 / T2 逻辑地基）",
      "name": "给逻辑语句、命题公式或一阶公式与解释，判类型、求主范式项数及一阶符号化与求值",
      "tags": [
        "客观题 50分核心",
        "第2, 3章",
        "选/判/填",
        "零基础第1站"
      ],
      "rankReason": "2020A 客观题中逻辑板块占 7/15 小题（14分），且是所有逻辑大题（T1 主范式、T2 自然推理）的符号地基；重点防漏选“可满足式”、完备集误判与量词搭配错位。",
      "conceptLesson": {
        "intro": "<strong>先试一步</strong>　“下雨就带伞”何时被违反？<details class=\"starter\"><summary>核对思路</summary>能确定真假的陈述句叫命题。用 p 表示下雨，用 q 表示带伞。只有下雨（1）又没带伞（0）才违反承诺。未下雨时承诺自动成立。下表的 → 列就按此填。∧ 表示都真，∨ 表示至少一个真，¬ 表示取反，↔ 表示真值相同。↑ 是与非，即把 ∧ 的结果取反。↓ 是或非，即把 ∨ 的结果取反。</details>",
        "table": {
          "headers": [
            "核心概念",
            "准确判别标准 / 公式",
            "常考真题实例或特例",
            "零基础必防坑点"
          ],
          "rows": [
            [
              "什么是命题？",
              "① 必须是<strong>陈述句</strong>；② 真值<strong>客观唯一确定</strong>（1 或 0）",
              "“2是偶数”(真命题)；“外星有生物”(目前未知但真值唯一，仍是命题)",
              "祈使句/疑问句/感叹句/含自由未知数 $x+2=5$/悖论<strong>都不是命题</strong>"
            ],
            [
              "简单命题 vs 复合命题",
              "不能再拆出更小命题的是简单命题",
              "“北京与天津的距离很近”是<strong>简单命题</strong>（拆不成两句）",
              "看到“与/和”先试拆两句，不通顺就是简单命题！"
            ],
            [
              "公式三类归属",
              "全 1=重言式；全 0=矛盾式；至少一个 1=可满足式",
              "<strong>包含关系：重言式 $\\subset$ 可满足式</strong>",
              "不定项选择遇到重言式，必须同时勾选【重言式 + 可满足式】！"
            ],
            [
              "联结词完备集",
              "能拼出全部真值函数的联结词集合",
              "完备：$\\{\\neg,\\land,\\lor\\},\\{\\neg,\\land\\},\\{\\neg,\\lor\\},\\{\\neg,\\to\\},\\{\\uparrow\\},\\{\\downarrow\\}$",
              "缺否定 $\\neg$ 的 $\\{\\land,\\lor,\\to,\\leftrightarrow\\}$ <strong>不是</strong>完备集（全 1 输入仍输出 1，造不出恒 0）"
            ],
            [
              "$n$ 变元计数与主范式",
              "极小项最多 $2^n$ 个；不等值公式共 $2^{2^n}$ 个",
              "主析取范式 $\\Sigma$ 与主合取范式 $\\Pi$ 存在且唯一",
              "切勿把最多项数 $2^n$ 和公式总数 $2^{2^n}$ 填反！"
            ],
            [
              "一阶量词铁律与展开",
              "全称 $\\forall$ 配蕴含 $\\to$；存在 $\\exists$ 配合取 $\\land$；闭式在解释下成命题",
              "有限域 $D=\\{a,b\\}$：$\\forall x P(x)=P(a)\\land P(b)$，$\\exists x P(x)=P(a)\\lor P(b)$",
              "量词分配律：$\\forall$ 只分配 $\\land$，$\\exists$ 只分配 $\\lor$；交叉搭配均<strong>不成立</strong>！"
            ]
          ]
        },
        "visual": "<table class=\"mini-table\">\n<thead><tr><th>$p$</th><th>$q$</th><th>否定 $\\neg p$</th><th>合取 $p\\land q$（且）</th><th>析取 $p\\lor q$（或）</th><th>蕴含 $p\\to q$（若…则…）</th><th>等价 $p\\leftrightarrow q$</th></tr></thead>\n<tbody>\n<tr><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td><strong>1</strong>（前假恒真）</td><td><strong>1</strong>（同值）</td></tr>\n<tr><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td><strong>1</strong>（前假恒真）</td><td>0</td></tr>\n<tr><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td><strong>0（唯一假！）</strong></td><td>0</td></tr>\n<tr><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td><strong>1</strong>（同值）</td></tr>\n</tbody></table>",
        "decisionTree": [
          "<strong>判公式类型</strong>：先用 $A\\to B\\Leftrightarrow\\neg A\\lor B$ 化简或列 4 行真值表；若是重言式，立刻勾选<strong>重言式 + 可满足式</strong>。",
          "<strong>判完备集</strong>：看是否含 $\\neg$ 且能凑出 $\\land$ 或 $\\lor$（德摩根互换）；若全都是保 1 联结词（无 $\\neg$），直接判非完备集。",
          "<strong>一阶符号化 & 有限域求值</strong>：全总个体域记住“$\\forall$ 配 $\\to$、$\\exists$ 配 $\\land$”；有限域 $D=\\{a_1,a_2\\}$ 直接把 $\\forall$ 展开为 $\\land$、$\\exists$ 展开为 $\\lor$，再把自由变元取值代入算 0/1。"
        ]
      },
      "warmups": [
        {
          "q": "句子“$x + 1 = 5$”和“$2 + 1 = 5$”哪一个是命题？",
          "a": "“$2+1=5$”是<strong>假命题</strong>（真值唯一确定为 0，属于命题）；“$x+1=5$”含自由未知数 $x$，真值随 $x$ 变化，<strong>不是命题</strong>。"
        },
        {
          "q": "若公式 $A$ 是重言式，它是不是可满足式？",
          "a": "<strong>是！</strong>可满足式只要求“至少有一个赋值使公式为 1”（即不是矛盾式），重言式所有赋值都为 1，当然属于可满足式！"
        },
        {
          "q": "在个体域 $D=\\{1,2\\}$ 中，公式 $\\forall x P(x)$ 展开成不含量词的命题公式是什么？",
          "a": "$\\mathbf{P(1) \\land P(2)}$（全称“对所有”展开为合取 $\\land$；存在“至少一个” $\\exists x P(x)$ 展开为析取 $P(1)\\lor P(2)$）。"
        }
      ],
      "signals": [
        "不定项选择：判哪些句子是命题、判命题公式类型（重言式/矛盾式/可满足式）",
        "判断是非：联结词完备集、主范式唯一性、简单命题 vs 复合命题、闭式与量词分配律",
        "填空计算：一阶逻辑符号化、$n$ 变元极小项数、求二元公式 $\\Sigma/\\Pi$、有限域 $D$ 一阶公式求值"
      ],
      "conditions": "命题逻辑牢记<strong>重言式 $\\subset$ 可满足式</strong>；一阶符号化牢记<strong>$\\forall$ 配 $\\to$、$\\exists$ 配 $\\land$</strong>；量词分配律牢记<strong>$\\forall$ 配 $\\land$、$\\exists$ 配 $\\lor$</strong>。",
      "template": [
        "判命题：逐句查“是否陈述句 + 真值是否客观唯一确定”（排除祈使/疑问/自由未知数/悖论）。",
        "判公式类型：化简或列真值表，恒真必双选“重言式 + 可满足式”。",
        "判完备集：用德摩根律检验能否表达 $\\{\\neg,\\land,\\lor\\}$；若所有联结词都把全 1 输入映到 1，则非完备。",
        "有限域求值：$\\forall\\to\\land$、$\\exists\\to\\lor$ 逐项展开并代入自由变元，按联结词真值表算出 0/1。"
      ],
      "pitfalls": [
        "<strong>全卷头号漏选坑</strong>：不定项选择判重言式，漏选“可满足式”直接失分！",
        "“A 与 B 距离很近 / 是亲姐妹”中“与”表示关系，是简单命题，不是复合命题！",
        "一阶符号化误把 $\\forall x(F(x)\\to G(x))$ 写成 $\\forall x(F(x)\\land G(x))$（含义错成“宇宙万物都是 F 且都是 G”）。"
      ],
      "train": [
        {
          "id": "T7-TR1",
          "title": "训练 1（入门 · 不定项选择 2 连）：命题识别与命题公式类型防漏选",
          "source": "原题+经典编选：自拟命题识别（对齐测试 1） & [S02] 2020–2021A 一.3（2分）",
          "answerOrigin": "第 (2) 问为资料答案，第 (1) 问经定义核验",
          "target": "同时练会两大不定项高频题：四类非命题精准排雷，以及用等值演算识别重言式并双选“重言式+可满足式”。",
          "stem": "【不定项选择】完成下面两问（选出所有正确项）：\n<br><strong>(1)</strong> 下列语句中属于<strong>命题</strong>的是（　　）。\n<br>A. 请把教室门关上！　　B. $x + 3 = 8$。　　C. $3$ 是偶数。　　D. 明天中午 12 点上海会下雨。\n<br><br><strong>(2)</strong>（2020A 原题）命题公式 $(p \\land (p \\to q)) \\to q$ 的类型是（　　）。\n<br>A. 矛盾式　　B. 重言式　　C. 可满足式　　D. 不能确定",
          "translation": [
            {
              "phrase": "(1) 判命题两条件",
              "symbol": "陈述句 + 客观唯一真值",
              "meaning": "假命题和未来客观陈述都是命题",
              "clue": "祈使句和含自由未知数 $x$ 都排除"
            },
            {
              "phrase": "(2) $(p\\land(p\\to q))\\to q$",
              "symbol": "先消去 $\\to$ 化简",
              "meaning": "套用 $A\\to B\\Leftrightarrow\\neg A\\lor B$",
              "clue": "恒为 1 时注意不定项防漏选"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：逐句核验 (1) 四个选项是否满足“陈述句 + 唯一真值”",
              "why": "零基础最容易犯两个错：以为“假句子不是命题”，或以为“明天还没发生所以不是命题”。其实只要客观上非真即假，都是命题！",
              "detail": "<ul>\n<li><strong>A. “请把教室门关上！”</strong>：祈使句，无真假可言 $\\Rightarrow$ <strong>不是命题（排 A）</strong>；</li>\n<li><strong>B. “$x + 3 = 8$”</strong>：含自由未知数 $x$（$x=5$ 真、$x=1$ 假），真值不唯一 $\\Rightarrow$ <strong>不是命题（排 B）</strong>；</li>\n<li><strong>C. “$3$ 是偶数”</strong>：陈述句且真值确定为假（0），假命题也是命题 $\\Rightarrow$ <strong>是命题（选 C）</strong>；</li>\n<li><strong>D. “明天中午 12 点上海会下雨”</strong>：陈述句，届时客观上要么下雨要么不下，真值唯一确定 $\\Rightarrow$ <strong>是命题（选 D）</strong>。</li>\n</ul>\n故 (1) 选 <strong>CD</strong>。"
            },
            {
              "title": "第 2 步：对 (2) 逐步消去蕴含符号 $\\to$ 化简求真值",
              "why": "每次用一次 $A\\to B\\Leftrightarrow\\neg A\\lor B$ 和德摩根律，不跳步化到最简常量 1。",
              "detail": "$$\\begin{aligned}\n(p \\land (p \\to q)) \\to q &\\Leftrightarrow \\neg\\big(p \\land (\\neg p \\lor q)\\big) \\lor q && \\text{（消去两个 }\\to\\text{）}\\\\\n&\\Leftrightarrow \\neg\\big((p\\land\\neg p)\\lor(p\\land q)\\big) \\lor q && \\text{（分配律）}\\\\\n&\\Leftrightarrow \\neg\\big(0 \\lor (p\\land q)\\big) \\lor q && \\text{（矛盾律 }p\\land\\neg p\\Leftrightarrow 0\\text{）}\\\\\n&\\Leftrightarrow \\neg(p\\land q) \\lor q && \\text{（同一律）}\\\\\n&\\Leftrightarrow (\\neg p \\lor \\neg q) \\lor q && \\text{（德摩根律）}\\\\\n&\\Leftrightarrow \\neg p \\lor (\\neg q \\lor q) \\Leftrightarrow \\neg p \\lor 1 \\Leftrightarrow \\mathbf{1} && \\text{（排中律与零律）}\n\\end{aligned}$$"
            },
            {
              "title": "第 3 步：核对 (2) 选项归属——千万双选 BC！",
              "why": "公式恒为 1，故既是重言式（B），又满足“至少存在一个成真赋值”的可满足式定义（C）！",
              "detail": "公式恒为 $1 \\Longrightarrow$ 不是矛盾式（排 A），是重言式（<strong>选 B</strong>），也是可满足式（<strong>选 C</strong>）。<br>\n故 (2) 选 <strong>BC</strong>。"
            }
          ],
          "examAnswer": "答：(1) <strong>CD</strong>；(2) <strong>BC</strong>。",
          "rubric": [
            "(1) 正确排除祈使句 A 与含自由未知数 B，选全假命题 C 与客观陈述 D 得 2 分（建议得分点）",
            "(2) 通过等值演算或真值表判出恒为 1（重言式 B）得 1 分，同时不漏选可满足式 C、选全 BC 得满分 2 分（官方标准）"
          ],
          "pitfalls": [
            "第 (1) 问切勿漏选“假命题 C”或“未来客观陈述 D”；第 (2) 问切勿只选 B 漏选 C！"
          ]
        },
        {
          "id": "T7-TR2",
          "title": "训练 2（进阶 · 判断是非 4 连）：完备集、主范式唯一性、简单命题与量词分配律",
          "source": "原题+拓展：[S02] 2020–2021A 二.1, 二.2、[S03] 2012–2013A 二.1 & 教材量词分配律（对齐测试 2）",
          "answerOrigin": "前 3 题为资料答案，第 4 题按教材第 3 章定理核验",
          "target": "掌握德摩根法判完备集、主范式唯一性定理、假“与”简单命题识别，以及用整数奇偶反例识破错误量词分配律。",
          "stem": "【判断是非】判断下列 4 个命题的真假（对打 √，错打 ×）：\n<ol>\n<li>$\\{\\neg, \\land, \\lor\\}$ 是联结词完备集，但 $\\{\\neg, \\land\\}$ 不是。</li>\n<li>在命题逻辑中，任何公式都存在着唯一的与之等值的主析取范式和主合取范式。</li>\n<li>“北京与天津的距离很近”是复合命题。</li>\n<li>对任意一阶公式 $P(x), Q(x)$，恒有 $\\exists x(P(x)\\land Q(x)) \\Leftrightarrow \\exists x P(x) \\land \\exists x Q(x)$。</li>\n</ol>",
          "translation": [
            {
              "phrase": "(1) $\\{\\neg,\\land\\}$ 完备性",
              "symbol": "能否造出 $\\lor$？",
              "meaning": "试德摩根公式 $p\\lor q\\Leftrightarrow\\neg(\\neg p\\land\\neg q)$",
              "clue": "能造出即完备"
            },
            {
              "phrase": "(2) 主范式唯一性",
              "symbol": "定理 2.7",
              "meaning": "主析取/主合取范式在固定变项序下存在且唯一",
              "clue": "普通范式不唯一，主范式唯一"
            },
            {
              "phrase": "(3) “北京与天津…”",
              "symbol": "尝试拆成两句",
              "meaning": "拆不成两个独立命题即为简单命题",
              "clue": "“与”表示二元关系"
            },
            {
              "phrase": "(4) $\\exists$ 对 $\\land$ 分配？",
              "symbol": "$\\exists x(P\\land Q)\\stackrel{?}{\\Leftrightarrow}\\exists x P\\land\\exists x Q$",
              "meaning": "记忆口诀：$\\forall$配$\\land$、$\\exists$配$\\lor$",
              "clue": "交叉搭配找整数奇偶反例！"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：用德摩根消元检验 (1) —— $\\{\\neg,\\land\\}$ 也是完备集",
              "why": "已知 $\\{\\neg,\\land,\\lor\\}$ 是完备集，只要能仅用 $\\neg$ 和 $\\land$ 表达出 $\\lor$，就能表达所有命题公式。",
              "detail": "由德摩根律：\n$$p \\lor q \\Leftrightarrow \\neg(\\neg p \\land \\neg q)$$\n可见 $\\{\\neg,\\land\\}$ 可等价替代 $\\{\\neg,\\land,\\lor\\}$，因此 $\\{\\neg,\\land\\}$ <strong>也是联结词完备集</strong>！题干后半句错误，故 <strong>(1) 判 ×</strong>。"
            },
            {
              "title": "第 2 步：核对教材定理 2.7 判定 (2)",
              "why": "普通范式不唯一，但“主”范式对应真值表中唯一的 1 行集合与 0 行集合。",
              "detail": "教材定理 2.7（及 2020A 官方标准）明确：任何命题公式都存在与之等值的唯一主析取范式与主合取范式（矛盾式主析取范式记 $0$，重言式主合取范式记 $1$）。故 <strong>(2) 判 √</strong>。"
            },
            {
              "title": "第 3 步：试拆句检验 (3) —— 识破假“与”复合命题",
              "why": "如果“与”是合取联结词 $\\land$，拆开后的两半必须各自是完整命题。",
              "detail": "拆成“北京的距离很近”和“天津的距离很近”——语义不通！此处“与”表达的是“北京和天津之间”的关系，不可拆分，故为<strong>简单命题</strong>，不是复合命题。<strong>(3) 判 ×</strong>。"
            },
            {
              "title": "第 4 步：举整数奇偶反例击破 (4) —— 记住量词分配律铁律",
              "why": "左边要求<strong>同一个 $x$</strong> 同时满足 $P$ 和 $Q$；右边只要求“有某人满足 $P$”且“有某人（可以是别人！）满足 $Q$”。",
              "detail": "取个体域为整数集 $\\mathbb{Z}$，$P(x)$：$x$ 是奇数，$Q(x)$：$x$ 是偶数：\n<ul>\n<li>右边 $\\exists x P(x) \\land \\exists x Q(x)$：“存在奇数”且“存在偶数” $\\Rightarrow$ 真值为 <strong>1</strong>；</li>\n<li>左边 $\\exists x(P(x)\\land Q(x))$：“存在既是奇数又是偶数的整数” $\\Rightarrow$ 真值为 <strong>0</strong>！</li>\n</ul>\n左右真值不等，故 <strong>(4) 判 ×</strong>。（记住：$\\forall$ 只对 $\\land$ 分配，$\\exists$ 只对 $\\lor$ 分配！）"
            },
            {
              "title": "迁移练习 · 真值由谁决定",
              "why": "自拟，以下为自行推导。在域 {0,1} 中令 P(x) 表示 x=1。比较 P(z) 与 ∃z P(z)，还需要给谁赋值？",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>前式 z 自由，取 0 为假、取 1 为真。后式的 z 已由量词约束，枚举得 0∨1=1。没有自由出现的变元就称为闭式，解释给定后无需再补赋值。</details>"
            }
          ],
          "examAnswer": "答：(1) ×；(2) √；(3) ×；(4) ×。",
          "rubric": [
            "(1) 判 ×（2分，官方标准；依据：$p\\lor q\\Leftrightarrow\\neg(\\neg p\\land\\neg q)$ 故 $\\{\\neg,\\land\\}$ 也是完备集）",
            "(2) 判 √（2分，官方标准；依据：主范式存在且唯一性定理）",
            "(3) 判 ×（2分，官方标准；依据：“与”表关系而非合取，属简单命题）",
            "(4) 判 ×（2分，建议得分点；依据：$\\exists$ 对 $\\land$ 不满足分配律，可用奇偶数反例证伪）"
          ],
          "pitfalls": [
            "分清四组量词分配：$\\forall/\\land$（成立）、$\\exists/\\lor$（成立）；$\\forall/\\lor$（不成立）、$\\exists/\\land$（不成立）！"
          ]
        },
        {
          "id": "T7-TR3",
          "title": "训练 3（综合 · 填空计算 4 连）：一阶符号化、极小项数、真值表求主范式与有限域求值",
          "source": "原题+编选：[S02] 2020–2021A 三.1, 三.2、[S05] 逻辑复习题 2(1)(2) + 自拟真值表求主范式（对齐测试 3）",
          "answerOrigin": "第 (1)(2)(4) 题为资料答案，第 (3) 题经 Python 真值表核验",
          "target": "全覆盖测试 3 的全部填空计算技能：一阶否定句符号化、$2^n$ 计数、手画 4 行真值表读出 $\\Sigma/\\Pi$，以及含自由变元的有限域 $D$ 展开求值。",
          "stem": "【填空计算】完成下列 4 题：\n<ol>\n<li>设 $F(x)$：$x$ 是计算机，$G(x)$：$x$ 是智能工作，$P(x,y)$：$x$ 能做 $y$，则“并非所有智能工作都能由计算机来做”符号化为 ______。</li>\n<li>一个命题公式含有 $n$ 个命题变项，则它的主析取范式最多包含 ______ 项极小项。</li>\n<li>用真值表求公式 $A = (p\\to\\neg q)\\land(p\\lor q)$ 的主析取范式 $\\Sigma($____$)$ 与主合取范式 $\\Pi($____$)$。</li>\n<li>给定解释：$D=\\{2,3\\}$，$f(2)=3,\\ f(3)=2$；$F(2)=0,\\ F(3)=1$；$G(2)=1,\\ G(3)=0$；$H(2,2)=0,\\ H(2,3)=1,\\ H(3,2)=1,\\ H(3,3)=0$。求下列公式真值：\n<br>① $\\forall x(F(x)\\land G(x)) =$ ____；② $\\exists x(F(x)\\land H(x, f(x))) =$ ____；③ 当自由变元 $z=2$ 时，$\\forall x F(x) \\to H(z, 3) =$ ____。</li>\n</ol>",
          "translation": [
            {
              "phrase": "(1) 并非所有智能工作都能由计算机做",
              "symbol": "$\\neg(\\text{肯定句})$",
              "meaning": "先翻译肯定句，最外面加否定 $\\neg$",
              "clue": "全称量词配蕴含 $\\to$"
            },
            {
              "phrase": "(2) $n$ 变项最多极小项数",
              "symbol": "$2^n$",
              "meaning": "所有赋值全为 1（重言式）时的项数",
              "clue": "区别于不等值公式总数 $2^{2^n}$"
            },
            {
              "phrase": "(3) $(p\\to\\neg q)\\land(p\\lor q)$",
              "symbol": "4 行真值表（00,01,10,11）",
              "meaning": "真值为 1 的行入 $\\Sigma$，为 0 的行入 $\\Pi$",
              "clue": "行号 $0,1,2,3$ 对应位权 $2,1$"
            },
            {
              "phrase": "(4) 有限域 $D=\\{2,3\\}$ 求值",
              "symbol": "$\\forall\\to\\land,\\ \\exists\\to\\lor$",
              "meaning": "消去量词并代入 $z=2$ 查表算 0/1",
              "clue": "蕴含前件为 0 时整个蕴含式直接为 1"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：做 (1) —— 先写肯定句，再在最前面戴一顶否定帽 $\\neg$",
              "why": "遇到“并非所有…”不要硬往里推否定，先准确写出肯定陈述再取反，既稳又符合 2020A 官方口径。",
              "detail": "肯定句（按 2020A 官方标准答案口径：“对所有 $x,y$，若 $x$ 是计算机且 $y$ 是智能工作，则 $x$ 能做 $y$”）：\n$$\\forall x\\forall y\\big(F(x)\\land G(y)\\to P(x,y)\\big)$$\n最前面加上“并非” $\\neg$，得：\n$$\\neg\\forall x\\forall y\\big(F(x)\\land G(y)\\to P(x,y)\\big)$$\n<small>注：也可写为 $\\neg\\forall y\\big(G(y)\\to\\exists x(F(x)\\land P(x,y))\\big)$，前者为 2020A 官方标准答案。</small>"
            },
            {
              "title": "第 2 步：做 (2) —— 分清“极小项上限 $2^n$”与“公式总数 $2^{2^n}$”",
              "why": "$n$ 个变项每人有 0/1 两种选择，共 $2^n$ 种赋值（行），每行对应 1 个极小项。",
              "detail": "当公式为重言式时取满全部极小项，故最多包含 <strong>$2^n$</strong> 项极小项。"
            },
            {
              "title": "第 3 步：做 (3) —— 画出完整 4 行真值表，直接读出 $\\Sigma$ 与 $\\Pi$",
              "why": "2 变元只有 4 行（$00,01,10,11$），列表算清每一列绝不出错！",
              "detail": "<table class=\"mini-table\">\n<thead><tr><th>编号</th><th>$p\\ q$</th><th>$\\neg q$</th><th>$p\\to\\neg q$</th><th>$p\\lor q$</th><th>$A=(p\\to\\neg q)\\land(p\\lor q)$</th><th>归属</th></tr></thead>\n<tbody>\n<tr><td>0</td><td>0 0</td><td>1</td><td>1</td><td>0</td><td><strong>0</strong></td><td>入 $\\Pi$（$M_0$）</td></tr>\n<tr class=\"hl-ok\"><td><strong>1</strong></td><td><strong>0 1</strong></td><td>0</td><td>1</td><td>1</td><td><strong>1</strong></td><td><strong>入 $\\Sigma$（$m_1$）</strong></td></tr>\n<tr class=\"hl-ok\"><td><strong>2</strong></td><td><strong>1 0</strong></td><td>1</td><td>1</td><td>1</td><td><strong>1</strong></td><td><strong>入 $\\Sigma$（$m_2$）</strong></td></tr>\n<tr><td>3</td><td>1 1</td><td>0</td><td>0</td><td>1</td><td><strong>0</strong></td><td>入 $\\Pi$（$M_3$）</td></tr>\n</tbody></table>\n读表立得：主析取范式 $\\Sigma(1, 2)$，主合取范式 $\\Pi(0, 3)$（恰好是排斥或 $p\\oplus q$）。"
            },
            {
              "title": "第 4 步：做 (4) —— 在 $D=\\{2,3\\}$ 上展开量词并代入自由变元 $z=2$",
              "why": "遇到 $\\forall x$ 写成 $x=2$ 与 $x=3$ 的合取 $\\land$，遇到 $\\exists x$ 写成析取 $\\lor$，自由变元直接替换成给定值。",
              "detail": "<ul>\n<li>① $\\forall x(F(x)\\land G(x)) = (F(2)\\land G(2))\\land(F(3)\\land G(3)) = (0\\land 1)\\land(1\\land 0) = 0\\land 0 = \\mathbf{0}$；</li>\n<li>② $\\exists x(F(x)\\land H(x, f(x))) = (F(2)\\land H(2, f(2)))\\lor(F(3)\\land H(3, f(3)))$<br>\n$= (0\\land H(2,3))\\lor(1\\land H(3,2)) = (0\\land 1)\\lor(1\\land 1) = 0\\lor 1 = \\mathbf{1}$；</li>\n<li>③ 代入 $z=2$：前件 $\\forall x F(x) = F(2)\\land F(3) = 0\\land 1 = 0$，后件 $H(2,3) = 1$，故总真值 $= 0\\to 1 = \\mathbf{1}$。</li>\n</ul>"
            }
          ],
          "examAnswer": "答：<br>\n(1) $\\neg\\forall x\\forall y\\big(F(x)\\land G(y)\\to P(x,y)\\big)$；<br>\n(2) $2^n$；<br>\n(3) $\\Sigma(1, 2)$，$\\Pi(0, 3)$；<br>\n(4) ① $0$；② $1$；③ $1$。",
          "rubric": [
            "(1) 正确使用全称量词与蕴含配对并在最外层加否定 $\\neg$（2分，官方标准）",
            "(2) 准确写出 $2^n$（2分，官方标准）",
            "(3) 通过 4 行真值表正确求得 $\\Sigma(1,2)$ 与 $\\Pi(0,3)$（各 1 分，建议得分点）",
            "(4) 正确在 $D=\\{2,3\\}$ 上消去量词并代入自由变元 $z=2$，三空结果 $0, 1, 1$ 全部正确（每空 1 分，建议得分点）"
          ],
          "pitfalls": [
            "第 (3) 题写 $\\Pi$ 时下标仍按二进制原值（如 $00\\to 0,\\ 11\\to 3$），不要把 0 和 1 搞反！"
          ]
        }
      ],
      "test": [
        {
          "id": "T7-TE1",
          "title": "测试 1（不定项选择）：命题判定真题",
          "source": "原题：[S02] 上海大学 2020–2021 冬《离散数学(一)》A 卷 一.1（2分）",
          "answerOrigin": "资料答案（已核验）",
          "objType": "multi",
          "options": [
            {
              "key": "A",
              "text": "请系好安全带！"
            },
            {
              "key": "B",
              "text": "太阳系以外的星球上有生物。"
            },
            {
              "key": "C",
              "text": "$\\pi$ 是有理数。"
            },
            {
              "key": "D",
              "text": "本句话是假的。"
            }
          ],
          "stem": "【不定项选择】下列语句中的命题是（　　）。",
          "answer": "BC",
          "steps": [
            "A 是祈使句，无真假，不是命题；",
            "B 是陈述句且客观上真值唯一（目前未知真假仍为命题），选 B；",
            "C 是陈述句且真值确定为假（假命题也是命题），选 C；",
            "D 是说谎者悖论，既不能为真也不能为假，不是命题。故正确答案为 BC。"
          ],
          "rubric": [
            "正确排除祈使句 A 与悖论 D（建议核验点）",
            "正确识别客观真值唯一陈述句 B 与假命题 C，选全 BC 得满分 2 分（官方标准）"
          ],
          "pitfalls": [
            "切勿漏选“目前未知真假”的 B 或“假命题”C；悖论 D 绝不是命题！"
          ]
        },
        {
          "id": "T7-TE2",
          "title": "测试 2（判断是非 3 连）：闭式、完备集与量词分配律",
          "source": "原题+课件：[S03] 2012–2013A 二.2 & [S09] 课件《第2章.2-3》P19、《第3章》量词等值式",
          "answerOrigin": "资料答案与课件定理（已核验）",
          "objType": "tf-group",
          "subitems": [
            {
              "label": "(1)",
              "text": "一阶逻辑中的闭式在给定的解释下必变成命题。",
              "ans": "T"
            },
            {
              "label": "(2)",
              "text": "联结词集合 $\\{\\land, \\lor, \\to, \\leftrightarrow\\}$ 是联结词完备集。",
              "ans": "F"
            },
            {
              "label": "(3)",
              "text": "对任意一阶公式 $P(x), Q(x)$，恒有 $\\forall x(P(x)\\lor Q(x)) \\Leftrightarrow \\forall x P(x) \\lor \\forall x Q(x)$。",
              "ans": "F"
            }
          ],
          "stem": "【判断是非】判断下列 3 个命题的真假：\n<ol>\n<li>一阶逻辑中的闭式在给定的解释下必变成命题。</li>\n<li>联结词集合 $\\{\\land, \\lor, \\to, \\leftrightarrow\\}$ 是联结词完备集。</li>\n<li>对任意一阶公式 $P(x), Q(x)$，恒有 $\\forall x(P(x)\\lor Q(x)) \\Leftrightarrow \\forall x P(x) \\lor \\forall x Q(x)$。</li>\n</ol>",
          "answer": "(1) √；(2) ×；(3) ×。",
          "steps": [
            "(1) √：闭式不含自由变项，一旦给定解释即确定唯一真值，成为命题。",
            "(2) ×：缺少否定联结词 $\\neg$，当所有变项全取 1 时这四个联结词的任意组合恒取 1，无法表示 $\\neg p$ 或矛盾式。",
            "(3) ×：$\\forall$ 只对 $\\land$ 有分配律，对 $\\lor$ 无分配律（反例：每个整数非奇即偶为真，但“所有整数是奇数或所有整数是偶数”为假！）。"
          ],
          "rubric": [
            "(1) 判 √（2分，官方标准；依据：闭式无自由变元，给定解释即定真值）",
            "(2) 判 ×（2分，建议得分点；依据：缺 $\\neg$ 的保 1 联结词集无法表达矛盾式）",
            "(3) 判 ×（2分，建议得分点；依据：$\\forall$ 对 $\\lor$ 无分配律）"
          ],
          "pitfalls": [
            "牢记量词分配律：$\\forall$ 配 $\\land$、$\\exists$ 配 $\\lor$，交叉搭配绝对不成立！"
          ]
        },
        {
          "id": "T7-TE3",
          "title": "测试 3（填空计算 3 连）：一阶符号化、主范式编码与含自由变元解释求值",
          "source": "原题：[S05]《逻辑部分复习题》题 1(1), 题 3(1) & [S02] 2020–2021A 题四(2)",
          "answerOrigin": "资料答案（已核验）",
          "objType": "fill-group",
          "subitems": [
            {
              "label": "(1)",
              "text": "在全总个体域中，设 $M(x)$：$x$ 是人，$F(x)$：$x$ 犯错误，则“没有不犯错误的人”符号化为 ____；",
              "ans": "¬∃x(M(x)∧¬F(x))"
            },
            {
              "label": "(2)",
              "text": "命题公式 $(\\neg p\\lor\\neg q)\\to(p\\leftrightarrow\\neg q)$ 的主析取范式简记为 $\\Sigma($____$)$，主合取范式简记为 $\\Pi($____$)$；",
              "ans": "1,2,3; 0"
            },
            {
              "label": "(3)",
              "text": "设公式 $(\\exists x F(x)\\land\\forall y G(y))\\to\\exists x H(x,z)$，在解释 $D=\\{1,2\\},\\ F(1)=0,F(2)=1,\\ G(1)=0,G(2)=1,\\ H(1,2)=1,H(2,2)=0$ 且自由变元 $z=2$ 下的真值为 ____。",
              "ans": "1"
            }
          ],
          "stem": "【填空计算】完成下列 3 题：\n<ol>\n<li>在全总个体域中，设 $M(x)$：$x$ 是人，$F(x)$：$x$ 犯错误，符号化“没有不犯错误的人”；</li>\n<li>求公式 $(\\neg p \\lor \\neg q) \\to (p \\leftrightarrow \\neg q)$ 的主析取范式 $\\Sigma(\\dots)$ 与主合取范式 $\\Pi(\\dots)$；</li>\n<li>对公式 $(\\exists x F(x) \\land \\forall y G(y)) \\to \\exists x H(x, z)$，给定解释 $D=\\{1,2\\}$，$F(1)=0,F(2)=1$，$G(1)=0,G(2)=1$，$H(1,2)=1,H(2,2)=0$，自由变元赋值 $z=2$，求该公式的真值。</li>\n</ol>",
          "answer": "(1) $\\neg\\exists x(M(x)\\land\\neg F(x))$（等价于 $\\forall x(M(x)\\to F(x))$）；(2) $\\Sigma(1,2,3)$，$\\Pi(0)$；(3) $1$。",
          "steps": [
            "(1) “存在不犯错误的人”是 $\\exists x(M(x)\\land\\neg F(x))$，前面加否定即 $\\neg\\exists x(M(x)\\land\\neg F(x))$；由量词否定等值式也等价于 $\\forall x(M(x)\\to F(x))$。",
            "(2) 检验 $(p,q)$ 四行：$00$ 时 $1\\to(0\\leftrightarrow 1)=1\\to 0=0$；$01$ 时 $1\\to 1=1$；$10$ 时 $1\\to 1=1$；$11$ 时 $0\\to 0=1$。唯一成假行是 $00(0)$，故 $\\Pi(0)$、$\\Sigma(1,2,3)$。",
            "(3) 代入 $D=\\{1,2\\}$ 与 $z=2$：前件 $= (F(1)\\lor F(2))\\land(G(1)\\land G(2)) = (0\\lor 1)\\land(0\\land 1) = 1\\land 0 = 0$；后件 $= H(1,2)\\lor H(2,2) = 1\\lor 0 = 1$；总真值 $= 0\\to 1 = 1$。"
          ],
          "rubric": [
            "(1) 正确写出 $\\neg\\exists x(M(x)\\land\\neg F(x))$ 或等价式 $\\forall x(M(x)\\to F(x))$（2分，官方/复习题标准）",
            "(2) 正确算清 4 行真值并写出 $\\Sigma(1,2,3)$（1分）与 $\\Pi(0)$（1分）",
            "(3) 正确展开有限域并代入 $z=2$ 算出真值 $1$（2分，建议得分点）"
          ],
          "pitfalls": [
            "第 (2) 题 $11$ 行前件 $\\neg p\\lor\\neg q=0$，蕴含式前假恒真为 1，别错算成 0！"
          ]
        }
      ]
    },
    {
      "id": "T8",
      "rank": 8,
      "zeroOrder": 6,
      "zeroStage": "第 3 阶段 · 图论与树地基（先学本题，再攻大题 T3）",
      "name": "给图论参数、度数列或图结构，用握手定理、连通度、欧拉公式与树性质做计算及特殊图判定",
      "tags": [
        "客观题 50分核心",
        "第6章 + §7.1 树",
        "投影 7.1.2 最小生成树"
      ],
      "rankReason": "2013A 客观题图论占 6/10 题（12分），且黑板旁投影停在 7.1.2 最小生成树；握手定理、欧拉公式、面次和、连通度、树的边/叶公式与 Kruskal 算法为必考算点。",
      "conceptLesson": {
        "intro": "<strong>先试一步</strong>　用三条无向边 AB、BC、CA 连接三个点。每点接了几条边？三个数相加为什么超过边数？<details class=\"starter\"><summary>核对思路</summary>每点接两条边，这个数叫度。总度数是 2 + 2 + 2 = 6，因为 AB 在 A 和 B 各记了一次，另外两条边也一样。若有 m 条边，总度数恒为 2m，这叫握手定理。自环两端落在同一点，仍贡献 2。</details>",
        "table": {
          "headers": [
            "黄金公式 / 特殊图",
            "公式或充要判定条件",
            "使用前提 / 边界",
            "考场秒杀用法"
          ],
          "rows": [
            [
              "握手定理",
              "$\\sum_{i=1}^n d(v_i) = 2m$",
              "一切无向图恒成立（奇度点必为偶数个）",
              "给度数列秒求边数 $m$；联合树公式秒算树叶数"
            ],
            [
              "惠特尼不等式",
              "$\\kappa(G) \\le \\lambda(G) \\le \\delta(G)$",
              "$\\delta$ 为最小度；有割点 $\\kappa=1$，有桥 $\\lambda=1$",
              "无割点则 $\\kappa\\ge 2$；若同时 $\\delta=2$ 直接夹逼得 $(2,2,2)$"
            ],
            [
              "平面图欧拉公式与面次和",
              "$n - m + r = 2$；$\\sum_{i=1}^r \\deg(R_i) = 2m$",
              "要求平面图<strong>连通</strong>（$p$ 支时 $n-m+r=p+1$）",
              "知二求三；若各面次数均为 $k$，直接用 $kr = 2m$"
            ],
            [
              "连通平面图对偶图 $G^*$",
              "$n^* = r,\\quad m^* = m,\\quad r^* = n$",
              "原图 $G$ 必须连通",
              "口诀：面变点、点变面、边数不变！"
            ],
            [
              "无向树 $T$（$n$ 阶）",
              "连通无圈 $\\iff m = n - 1$；$n\\ge 2$ 至少有 2 片树叶",
              "树既是<strong>二部图</strong>又是<strong>平面图</strong>，绝非欧拉/哈密顿图",
              "求树叶 $x$：$\\sum d = 2(n-1)$；最小生成树必含 $n-1$ 条边"
            ],
            [
              "四大特殊图速判",
              "二部图 $\\iff$ 无奇圈；无向欧拉图 $\\iff$ 连通且无奇度点；有割点绝非哈密顿图；极大平面图($n\\ge 3$) $m=3n-6$ 且每面次数 3",
              "$n$ 阶零图 $N_n$（无边）是二部图；简单连通图 $n-1\\le m\\le \\frac{n(n-1)}{2}$",
              "欧拉图判别是双向充要！二部图允许偶圈，只禁奇圈！"
            ]
          ]
        },
        "visual": "<div class=\"ascii-box\">【投影重点 7.1.2：Kruskal 避圈法求最小生成树（4 步流水线）】\n\nStep 1：把所有边按权值【从小到大】排成清单（如 1, 2, 3, 4, 5, 6, 7）；\nStep 2：按顺序逐条拿起当前最轻的边 e：\n        ├── 如果加入 e 后【不会】和已选边围成闭合圈 ──► 选入！（画 ✓）\n        └── 如果加入 e 后【会】与已选边围成闭合圈   ──► 跳过！（画 ×）\nStep 3：只要选够【n - 1】条边，立刻停手（n 阶生成树必恰有 n - 1 条边）；\nStep 4：把选出的 n - 1 条边权相加，即得最小总权 W(T)！</div>",
        "decisionTree": [
          "<strong>给图求 $\\kappa,\\lambda,\\delta$</strong>：先数最小度 $\\delta$；再挨个试删 1 个点看断不断（断则 $\\kappa=1$，不断则 $\\kappa\\ge 2$），套 $\\kappa\\le\\lambda\\le\\delta$ 夹逼。",
          "<strong>给度数列 / 树叶 / 平面图面数</strong>：无条件先写 $\\sum d = 2m$，树配 $m=n-1$，平面图配 $n-m+r=2$ 与 $\\sum\\deg(R_i)=2m$。",
          "<strong>给带权无向图求 MST</strong>：先定边数 $n-1$，再画 Kruskal 边权排序表逐条判“是否成圈”，绝不漏跳圈边！"
        ]
      },
      "warmups": [
        {
          "q": "一个无向图能不能恰好有 3 个奇度顶点？",
          "a": "<strong>不能！</strong>由握手定理 $\\sum d(v_i)=2m$（必为偶数），任何图中奇度顶点的个数必须是<strong>偶数</strong>。"
        },
        {
          "q": "连通平面图有 6 个顶点、9 条边，它有多少个面（含外部无限面）？所有面的次数总和是多少？",
          "a": "由欧拉公式 $r = 2 - n + m = 2 - 6 + 9 = \\mathbf{5}$ 个面；由面次和定理 $\\sum\\deg(R_i) = 2m = 2\\times 9 = \\mathbf{18}$。"
        },
        {
          "q": "一个 7 阶带权连通无向图的最小生成树一定包含几条边？",
          "a": "一定包含 $n - 1 = 7 - 1 = \\mathbf{6}$ 条边。"
        }
      ],
      "signals": [
        "给无向图/度数列/顶点数与边数，求边数 $m$、面数 $r$、面次数、对偶图参数、树叶数或连通度 $\\kappa,\\lambda,\\delta$",
        "判断二部图、欧拉图、哈密顿图、极大平面图、无向树的性质与充要条件",
        "给小型带权连通图求最小生成树边数或最小总权 $W(T)$"
      ],
      "conditions": "四条公式考场直代：$\\sum d=2m$；$\\kappa\\le\\lambda\\le\\delta$；连通平面图 $n-m+r=2$、$\\sum\\deg(R_i)=2m$ 与对偶图 $n^*=r,m^*=m,r^*=n$；$n$ 阶无向树 $m=n-1$。",
      "template": [
        "求连通度：先数 $\\delta(G)$，再判有无割点/桥，利用 $\\kappa\\le\\lambda\\le\\delta$ 夹逼。",
        "求边数/面数/树叶：联立 $\\sum d=2m$、$m=n-1$（树）或 $n-m+r=2$、$\\sum\\deg(R_i)=2m$（连通平面图）。",
        "判特殊图：逐条核对二部图（无奇圈）、欧拉图（连通无奇度点，双向充要）、哈密顿图（无割点）、树（二部+平面+无回路）。",
        "求最小生成树：用 Kruskal 避圈法按权升序选满 $n-1$ 条无圈边并求和。"
      ],
      "pitfalls": [
        "“无向连通图无奇度点 $\\iff$ 欧拉图”是双向充要条件，逆命题成立！",
        "面次和公式右边是 $2m$（不要漏乘 2）；树叶方程右边是 $2(n-1)$（不要漏乘 2）！",
        "Kruskal 选边时每加一条边都要检查是否与已选边形成闭合圈（形成圈必须跳过！）"
      ],
      "train": [
        {
          "id": "T8-TR1",
          "title": "训练 1（入门 · 真题秒杀）：求无向图的连通度 $\\kappa(G), \\lambda(G), \\delta(G)$",
          "source": "原题：[S04] 上海大学 2013–2014 春《离散数学(二)》A 卷 一.1（2分）",
          "answerOrigin": "资料答案（已核验）",
          "svg": "<svg viewBox=\"0 0 280 150\" class=\"graph-svg\" aria-label=\"2013A一.1连通度无向图\">\n  <line x1=\"50\" y1=\"35\" x2=\"140\" y2=\"35\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"140\" y1=\"35\" x2=\"230\" y2=\"35\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"50\" y1=\"115\" x2=\"140\" y2=\"115\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"140\" y1=\"115\" x2=\"230\" y2=\"115\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"50\" y1=\"35\" x2=\"50\" y2=\"115\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"140\" y1=\"35\" x2=\"140\" y2=\"115\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"230\" y1=\"35\" x2=\"230\" y2=\"115\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <line x1=\"140\" y1=\"115\" x2=\"230\" y2=\"35\" stroke=\"#1e3a5f\" stroke-width=\"2.2\"/>\n  <circle cx=\"50\" cy=\"35\" r=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <circle cx=\"140\" cy=\"35\" r=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <circle cx=\"230\" cy=\"35\" r=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <circle cx=\"50\" cy=\"115\" r=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <circle cx=\"140\" cy=\"115\" r=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <circle cx=\"230\" cy=\"115\" r=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"50\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">v₁(度2)</text>\n  <text x=\"140\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">v₂(度3)</text>\n  <text x=\"230\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">v₃(度3)</text>\n  <text x=\"50\" y=\"138\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">v₄(度2)</text>\n  <text x=\"140\" y=\"138\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">v₅(度4)</text>\n  <text x=\"230\" y=\"138\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">v₆(度2)</text>\n</svg>",
          "target": "掌握“数最小度 $\\delta$ → 逐点查割点 → 惠特尼不等式夹逼”三步秒杀连通度题。",
          "stem": "【不定项选择】如上图所示的 6 阶无向图 $G$，它的点连通度 $\\kappa(G)$、边连通度 $\\lambda(G)$、最小度 $\\delta(G)$ 分别为（　　）。\n<br>A. $1, 2, 2$　　B. $1, 1, 2$　　C. $2, 1, 2$　　D. $2, 2, 2$",
          "translation": [
            {
              "phrase": "6 阶无向图 $G$",
              "symbol": "$v_1\\sim v_6$ 度数见图",
              "meaning": "依次为 $2,3,3,2,4,2$",
              "clue": "最小度 $\\delta(G)=\\min\\{2,3,3,2,4,2\\}=2$"
            },
            {
              "phrase": "求 $\\kappa(G),\\lambda(G),\\delta(G)$",
              "symbol": "$\\kappa\\le\\lambda\\le\\delta=2$",
              "meaning": "先用惠特尼不等式排雷，再查有无割点",
              "clue": "无割点 $\\Rightarrow\\kappa\\ge 2$，立刻夹逼全为 2"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：数出最小度 $\\delta(G)$ 并用惠特尼不等式排除非法项",
              "why": "按图上标注逐个读取顶点度数，先确定不等式上界 $\\delta(G)$。",
              "detail": "6 个顶点度数分别为 $d(v_1)=2,\\ d(v_2)=3,\\ d(v_3)=3,\\ d(v_4)=2,\\ d(v_5)=4,\\ d(v_6)=2$，故最小度 $\\delta(G) = \\mathbf{2}$。<br>\n由惠特尼不等式 $\\kappa(G)\\le\\lambda(G)\\le\\delta(G)=2$，选项 C 的 $(2,1,2)$ 满足 $\\kappa=2 > \\lambda=1$，<strong>直接排除 C</strong>。"
            },
            {
              "title": "第 2 步：逐点试删，判断是否存在割点（决定 $\\kappa=1$ 还是 $\\kappa\\ge 2$）",
              "why": "只要删掉任意 1 个点后剩余 5 个点仍然连通，就说明无割点，从而 $\\kappa(G)\\ge 2$。",
              "detail": "<ul>\n<li>删任意 2 度角点 $v_1, v_4, v_6$：其余 5 点显然仍构成连通图；</li>\n<li>删 $v_2$：左右仍通过下边路径 $v_1-v_4-v_5-v_6-v_3$ 连通；</li>\n<li>删 $v_5$：左右仍通过上边路径 $v_4-v_1-v_2-v_3-v_6$ 连通；</li>\n<li>删 $v_3$：其余 5 点通过 $v_1-v_2-v_5-v_6$ 及 $v_4$ 连通。</li>\n</ul>\n结论：图 $G$ <strong>没有割点</strong>，故 $\\kappa(G)\\ge 2$！"
            },
            {
              "title": "第 3 步：夹逼得出 $(\\kappa, \\lambda, \\delta) = (2, 2, 2)$",
              "why": "下界为 2，上界也为 2，中间的 $\\lambda(G)$ 自动锁定为 2，根本不用再单独找桥！",
              "detail": "$$2 \\le \\kappa(G) \\le \\lambda(G) \\le \\delta(G) = 2 \\Longrightarrow \\kappa(G)=2,\\ \\lambda(G)=2,\\ \\delta(G)=2$$\n故唯一正确选项为 <strong>D</strong>。"
            }
          ],
          "examAnswer": "答：<strong>D</strong>（$\\kappa(G)=2,\\ \\lambda(G)=2,\\ \\delta(G)=2$）。",
          "rubric": [
            "正确数出最小度 $\\delta(G)=2$ 并利用惠特尼不等式排除选项 C（建议核验点）",
            "逐点确认无割点推出 $\\kappa(G)\\ge 2$，夹逼得 $(2,2,2)$ 选 D 得满分 2 分（官方标准）"
          ],
          "pitfalls": [
            "切勿凭直觉把中间点 $v_2$ 或 $v_5$ 当成割点——它们上下并行互为备份，单独删掉一个图依然连通！"
          ]
        },
        {
          "id": "T8-TR2",
          "title": "训练 2（进阶 · 判断是非 3 连真题）：哈密顿图割点、欧拉图充要性与零图二部性",
          "source": "原题：[S04] 上海大学 2013–2014 春《离散数学(二)》A 卷 二.1, 二.2, 二.3（各2分）",
          "answerOrigin": "资料答案（已核验）",
          "target": "掌握哈密顿图必要条件、欧拉图双向充要条件及零图二部性定义特例三大高频判断考点。",
          "stem": "【判断是非】判断下列 3 个命题的真假（对打 √，错打 ×）：\n<ol>\n<li>有割点的连通图不可能是哈密顿图（汉密尔顿图）。</li>\n<li>若无向图 $G$ 是连通的且无奇度顶点，则 $G$ 为欧拉图，但逆命题不成立。</li>\n<li>$n$ 阶零图（含平凡图）都是二部图。</li>\n</ol>",
          "translation": [
            {
              "phrase": "(1) 有割点 ⇒ 非哈密顿图？",
              "symbol": "定理 6.12：$p(G-V_1)\\le |V_1|$",
              "meaning": "删 1 个割点裂成 $\\ge 2$ 块，违背必要条件",
              "clue": "直觉：经过独木桥回不来"
            },
            {
              "phrase": "(2) 欧拉图“逆命题不成立”？",
              "symbol": "欧拉图 $\\iff$ 连通且无奇度点",
              "meaning": "欧拉判别是双向充要条件",
              "clue": "盯紧后半句“但逆命题不成立”"
            },
            {
              "phrase": "(3) $n$ 阶零图是二部图？",
              "symbol": "二部图 $\\iff$ 无奇圈",
              "meaning": "零图 0 条边，无任何奇圈",
              "clue": "教材 P150 定义 6.19 原话特例"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：用哈密顿图必要条件判定 (1)",
              "why": "哈密顿回路必须把每个顶点恰好经过一次回到起点；若存在割点 $v$，删掉 $v$ 后图裂成至少 2 块，违背必要条件 $p(G-V_1)\\le |V_1|$。",
              "detail": "设 $v$ 为连通图 $G$ 的割点，取 $V_1=\\{v\\}$（$|V_1|=1$），则连通分支数 $p(G-V_1)\\ge 2 > 1 = |V_1|$，不满足哈密顿图必要条件，故 $G$ 绝不可能是哈密顿图！<strong>(1) 判 √</strong>。"
            },
            {
              "title": "第 2 步：检验欧拉图逆命题判定 (2)",
              "why": "欧拉回路每经过一个顶点都是一进一出（度数贡献 +2），因此欧拉图必然连通且每个顶点度数全为偶数。",
              "detail": "无向图 $G$ 是欧拉图 $\\Longleftrightarrow G$ 连通且无奇度顶点（双向充要条件，逆命题完全成立！）。题干声称“逆命题不成立”错误，故 <strong>(2) 判 ×</strong>。"
            },
            {
              "title": "第 3 步：用二部图充要条件与教材定义判定 (3)",
              "why": "二部图定义允许互补点集之一为空集；且按定理 6.7“无奇圈 $\\iff$ 二部图”，零图连边都没有，更不可能有奇圈。",
              "detail": "$n$ 阶零图 $N_n$（含 1 阶平凡图）有 $0$ 条边，不含任何奇长度回路，教材定义 6.19 明确规定其都是二部图。故 <strong>(3) 判 √</strong>。"
            },
            {
              "title": "迁移练习 · 沿树分层着色",
              "why": "自拟，以下为自行推导。从三叉星的中心开始，两种颜色交替。能推广到任意至少两个点的树吗？试用最长路径解释叶子数量。",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>中心一色、三叶另一色。树连通无圈，到根路径唯一，按距离奇偶着色，相邻点差一层。最长简单路径两端若另有邻点，要么能延长，要么形成圈，故两端都是叶，度为 1，不能有欧拉回路。每次删一叶一边直到单点，反向每次在邻点旁添一叶，不会交叉，添 n−1 次得到平面画法。连通简单图至少含这 n−1 条生成树边，至多每对不同顶点一条边，共 n(n−1)/2 条。</details>"
            }
          ],
          "examAnswer": "答：(1) √；(2) ×；(3) √。",
          "rubric": [
            "(1) 判 √（2分，官方标准；依据：有割点违背 $p(G-V_1)\\le|V_1|$）",
            "(2) 判 ×（2分，官方标准；依据：无向欧拉图与“连通且无奇度点”互为充要条件）",
            "(3) 判 √（2分，官方标准；依据：零图无边无奇圈，依教材定义属二部图）"
          ],
          "pitfalls": [
            "切勿把 $n$ 阶零图（特别是 1 阶平凡图）误判成“点不够两个所以不是二部图”——教材明确规定零图（含平凡图）全是二部图！"
          ]
        },
        {
          "id": "T8-TR3",
          "title": "训练 3（综合 · 填空计算 3 连）：欧拉公式/面次和/对偶图、树叶方程与 Kruskal 最小生成树",
          "source": "原题+拓展：[S04] 2013A 题五、[S10] 课件 §7.1 树叶典型题 + 自拟 5 阶带权图 Kruskal（对应投影 7.1.2 与测试 3）",
          "answerOrigin": "前 2 题为资料答案与课件题，第 3 题经 Python Kruskal 核验",
          "svg": "<svg viewBox=\"0 0 340 190\" class=\"graph-svg\" style=\"max-width:360px\" aria-label=\"5阶带权无向图Kruskal训练例题\">\n  <!-- A(60,45), B(175,45), C(115,140), D(245,140), E(295,65) -->\n  <!-- MST edges highlighted in teal? No, keep neutral in problem stem so student practices, show selection in table -->\n  <line x1=\"60\" y1=\"45\" x2=\"175\" y2=\"45\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"60\" y1=\"45\" x2=\"115\" y2=\"140\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"175\" y1=\"45\" x2=\"115\" y2=\"140\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"175\" y1=\"45\" x2=\"245\" y2=\"140\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"115\" y1=\"140\" x2=\"245\" y2=\"140\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"245\" y1=\"140\" x2=\"295\" y2=\"65\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"115\" y1=\"140\" x2=\"295\" y2=\"65\" stroke=\"#1e3a5f\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\"/>\n  <!-- weights -->\n  <rect x=\"110\" y=\"25\" width=\"16\" height=\"17\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"118\" y=\"38\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">3</text>\n  <rect x=\"68\" y=\"88\" width=\"16\" height=\"17\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"76\" y=\"101\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">1</text>\n  <rect x=\"136\" y=\"76\" width=\"16\" height=\"17\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"144\" y=\"89\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">2</text>\n  <rect x=\"206\" y=\"76\" width=\"16\" height=\"17\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"214\" y=\"89\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">4</text>\n  <rect x=\"172\" y=\"143\" width=\"16\" height=\"17\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"180\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">6</text>\n  <rect x=\"272\" y=\"98\" width=\"16\" height=\"17\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"280\" y=\"111\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">5</text>\n  <rect x=\"205\" y=\"101\" width=\"16\" height=\"17\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"213\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">7</text>\n  <!-- nodes -->\n  <circle cx=\"60\" cy=\"45\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"60\" y=\"50\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">A</text>\n  <circle cx=\"175\" cy=\"45\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"175\" y=\"50\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">B</text>\n  <circle cx=\"115\" cy=\"140\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"115\" y=\"145\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">C</text>\n  <circle cx=\"245\" cy=\"140\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"245\" y=\"145\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">D</text>\n  <circle cx=\"295\" cy=\"65\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"295\" y=\"70\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">E</text>\n  <text x=\"170\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">注：虚线为跨越边 (C,E) 权 7</text>\n</svg>",
          "target": "一次性练透图论与树全部高频计算：握手定理 + 欧拉公式 + 面次和 $\\sum\\deg(R_i)=2m$ + 对偶图 + 树叶一元一次方程 + Kruskal 避圈法（含主动跳过成圈边）。",
          "stem": "【填空计算】完成下列 3 题（第 3 题对应上方带权无向图）：\n<ol>\n<li>一个连通平面图 $G$ 的度数列为 $2, 3, 2, 4, 1, 2, 2$，则 $G$ 的边数 $m =$ ____，面数 $r =$ ____，所有面的次数总和 $\\sum\\deg(R_i) =$ ____，其对偶图 $G^*$ 的边数 $m^* =$ ____，面数 $r^* =$ ____。</li>\n<li>设无向树 $T$ 中有 2 个 4 度顶点、3 个 3 度顶点，其余顶点均为树叶（1 度顶点），则 $T$ 中共有 ____ 片树叶，共有 ____ 个顶点。</li>\n<li>如上方 5 阶带权连通无向图（顶点 $A,B,C,D,E$），用 Kruskal 算法求其最小生成树 $T$：包含 ____ 条边，最小总权 $W(T) =$ ____。</li>\n</ol>",
          "translation": [
            {
              "phrase": "(1) 连通平面图度数列 2,3,2,4,1,2,2",
              "symbol": "$n=7,\\ \\sum d=16$",
              "meaning": "依次套握手、欧拉、面次和、对偶四公式",
              "clue": "数清度数列长度即顶点数 $n$"
            },
            {
              "phrase": "(2) 树含 2 个 4 度、3 个 3 度与 $x$ 片树叶",
              "symbol": "$n=5+x,\\ m=n-1=4+x$",
              "meaning": "握手定理 $\\sum d = 2m$ 列一次方程",
              "clue": "右边千万别漏乘 2！"
            },
            {
              "phrase": "(3) 5 阶带权连通图求 MST",
              "symbol": "$n=5 \\Rightarrow$ 选 $4$ 条边",
              "meaning": "7 条边按权升序 1,2,3,4,5,6,7 逐条判成圈",
              "clue": "重点演练遇到成圈边 $(A,B)$ 权 3 时果断跳过！"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：做 (1) —— 四公式连招求 $m, r, \\sum\\deg(R_i), m^*, r^*$",
              "why": "已知度数列就能直接数出 $n$、求和得 $2m$，剩下的全由标准公式一步推完。",
              "detail": "<ol>\n<li><strong>数顶点数</strong>：度数列 $2,3,2,4,1,2,2$ 共 $7$ 个数 $\\Rightarrow n = 7$；</li>\n<li><strong>握手定理求边数</strong>：$\\sum d(v_i) = 2+3+2+4+1+2+2 = 16 = 2m \\Rightarrow m = \\mathbf{8}$；</li>\n<li><strong>欧拉公式求面数</strong>：$n - m + r = 2 \\Rightarrow r = 2 - 7 + 8 = \\mathbf{3}$；</li>\n<li><strong>面次和定理</strong>：$\\sum_{i=1}^r \\deg(R_i) = 2m = 2\\times 8 = \\mathbf{16}$（若遇“各面次数相等均为 $k$”的题目，即列 $r\\cdot k = 2m$ 解出 $k$！）；</li>\n<li><strong>对偶图参数</strong>：因 $G$ 连通，故 $m^* = m = \\mathbf{8}$，$r^* = n = \\mathbf{7}$（另 $n^* = r = 3$）。</li>\n</ol>"
            },
            {
              "title": "第 2 步：做 (2) —— 设树叶有 $x$ 片，列一元一次方程解出 $x$ 和 $n$",
              "why": "所有求树叶数题都用同一等式：已知各度数之和 $+ x\\cdot 1 = 2(\\text{总点数}-1)$。",
              "detail": "设树叶（1 度点）有 $x$ 片，则：\n<ul>\n<li>总顶点数 $n = 2 + 3 + x = 5 + x$；</li>\n<li>无向树边数 $m = n - 1 = 4 + x$；</li>\n<li>由握手定理 $\\sum d(v_i) = 2m$：\n$$2\\times 4 + 3\\times 3 + x\\times 1 = 2(4 + x) \\Longrightarrow 17 + x = 8 + 2x \\Longrightarrow x = \\mathbf{9}$$</li>\n</ul>\n总顶点数 $n = 5 + 9 = \\mathbf{14}$（验算：总度数 $17+9=26$，边数 $13$，$2m=26$ ✓）。"
            },
            {
              "title": "第 3 步：做 (3) —— 画 Kruskal 选边记录表，亲手跳过成圈边！",
              "why": "5 阶图的生成树必恰有 $5-1=4$ 条边。按权值升序逐条检验，一旦两端点已连通（成圈）立刻跳过！",
              "detail": "<table class=\"mini-table\">\n<thead><tr><th>轮次</th><th>考察边与权值</th><th>加入后是否与已选边成圈？</th><th>操作与已选边数</th></tr></thead>\n<tbody>\n<tr class=\"hl-ok\"><td>1</td><td>$(A, C)$ 权 <strong>1</strong></td><td>否（连通 $\\{A,C\\}$）</td><td><strong>选入 ✓</strong>（已选 1/4）</td></tr>\n<tr class=\"hl-ok\"><td>2</td><td>$(B, C)$ 权 <strong>2</strong></td><td>否（连通 $\\{A,B,C\\}$）</td><td><strong>选入 ✓</strong>（已选 2/4）</td></tr>\n<tr><td>3</td><td>$(A, B)$ 权 3</td><td><strong>是！与 $(A,C),(B,C)$ 围成三角形 $A-C-B-A$</strong></td><td><strong>跳过 ×</strong>（仍 2/4）</td></tr>\n<tr class=\"hl-ok\"><td>4</td><td>$(B, D)$ 权 <strong>4</strong></td><td>否（连通 $\\{A,B,C,D\\}$）</td><td><strong>选入 ✓</strong>（已选 3/4）</td></tr>\n<tr class=\"hl-ok\"><td>5</td><td>$(D, E)$ 权 <strong>5</strong></td><td>否（连通全部 5 点 $\\{A,B,C,D,E\\}$）</td><td><strong>选入 ✓</strong>（已选 4/4，停手！）</td></tr>\n<tr><td>6–7</td><td>$(C,D)$ 权 6，$(C,E)$ 权 7</td><td>已满 $n-1=4$ 条边，无需再看</td><td>结束</td></tr>\n</tbody></table>\n最小总权：$W(T) = 1 + 2 + 4 + 5 = \\mathbf{12}$！"
            },
            {
              "title": "若要求平面图还能否加边",
              "why": "对至少三个顶点的简单极大平面图，每个面都是三角形，否则可在面内补边。",
              "detail": "记点、边、面数为 n、m、r。每条边有两侧，故 3r=2m。代入 n−m+r=2 得 3n−3m+2m=6，即 m=3n−6。四边形只有 4 条边，面内和面外各补一条不同的对角线后共 6 条，正好达到 3×4−6。把外部也算作一个面，沿橙线从 B 到 D，就能避开内部的 AC。<svg viewBox=\"0 0 300 122\" style=\"display:block;width:300px;max-width:100%;margin:auto\" role=\"img\" aria-label=\"四边形 ABCD，内部连 AC，外部绕过 C 连 BD\"><g fill=\"none\" stroke-width=\"2\"><path d=\"M90 20H175V82H90Z\" stroke=\"#113d42\"/><path d=\"M90 20L175 82\" stroke=\"#087568\"/><path d=\"M175 20C253 20 205 141 90 82\" stroke=\"#b45309\"/></g><g font-size=\"13\" fill=\"#113d42\"><text x=\"74\" y=\"20\">A</text><text x=\"176\" y=\"15\">B</text><text x=\"177\" y=\"94\">C</text><text x=\"73\" y=\"89\">D</text><text x=\"98\" y=\"72\">内 AC</text><text x=\"218\" y=\"61\">外 BD</text></g></svg>"
            }
          ],
          "examAnswer": "答：<br>\n(1) $m=8,\\ r=3,\\ \\sum\\deg(R_i)=16,\\ m^*=8,\\ r^*=7$；<br>\n(2) $9$ 片树叶，$14$ 个顶点；<br>\n(3) $4$ 条边，最小总权 $W(T)=12$。",
          "rubric": [
            "(1) 正确求得 $m=8$（1分）、$r=3$（1分）、面次和 $16$（1分）及对偶参数 $m^*=8, r^*=7$（1分）",
            "(2) 正确列方程 $17+x=2(4+x)$ 解出树叶数 $9$（1分）及总顶点数 $14$（1分）",
            "(3) 正确写明生成树边数 $n-1=4$（1分），按 Kruskal 跳过成圈边 $(A,B)$ 选出权 $1,2,4,5$ 得 $W(T)=12$（1分）"
          ],
          "pitfalls": [
            "第 (3) 题若不检查成圈而盲目把最小 4 条权 $1+2+3+4=10$ 相加，就会把顶点 $E$ 孤立在外且选出三角形圈，必错！"
          ]
        }
      ],
      "test": [
        {
          "id": "T8-TE1",
          "title": "测试 1（不定项选择）：无向树与特殊图的关系",
          "source": "改编自：[S10] 课件《第7章.1》& [S11] 笔记《离散数学2.md》P725",
          "answerOrigin": "自行推导参考答案（依据教材与课件定理核验）",
          "objType": "multi",
          "options": [
            {
              "key": "A",
              "text": "$T$ 一定是二部图"
            },
            {
              "key": "B",
              "text": "$T$ 一定是平面图"
            },
            {
              "key": "C",
              "text": "$T$ 一定是欧拉图"
            },
            {
              "key": "D",
              "text": "$T$ 恰有 $n-1$ 条边且至少有 2 片树叶"
            }
          ],
          "stem": "【不定项选择】设 $T$ 是 $n\\ (n \\ge 3)$ 阶无向树，则下列结论中一定成立的是（　　）。",
          "answer": "ABD",
          "steps": [
            "A 对：无向树无回路，当然无奇圈，由定理 6.7 必是二部图；",
            "B 对：树无回路，不可能含同胚于 $K_5$ 或 $K_{3,3}$ 的子图，必是平面图；",
            "C 错：树无回路（且含 1 度奇度树叶），绝不可能是欧拉图；",
            "D 对：无向树必有 $m=n-1$ 条边，且对任何 $n\\ge 2$ 阶非平凡树至少有 2 片树叶。故全选 ABD。"
          ],
          "rubric": [
            "正确判出无向树无奇圈必为二部图（选 A）且无 $K_5/K_{3,3}$ 子图必为平面图（选 B）",
            "正确排除欧拉图（排 C）并确认 $m=n-1$ 且至少 2 片树叶（选 D）；选全 ABD 得满分 2 分（建议得分点）"
          ],
          "pitfalls": [
            "切勿漏选 A 或 B！记住“树=二部图+平面图，非欧拉+非哈密顿”！"
          ]
        },
        {
          "id": "T8-TE2",
          "title": "测试 2（判断是非 3 连）：连通图边数、极大平面图与二部图判别",
          "source": "改编自：[S04] 2013–2014A 一.3 & [S10] 课件《第6章.4》",
          "answerOrigin": "教材与课件定理（已核验）",
          "objType": "tf-group",
          "subitems": [
            {
              "label": "(1)",
              "text": "设 $n$ 阶无向简单连通图 $G$ 有 $m$ 条边，则必有 $n-1 \\le m \\le \\frac{n(n-1)}{2}$。",
              "ans": "T"
            },
            {
              "label": "(2)",
              "text": "$n\\ (n \\ge 3)$ 阶极大平面图必满足 $m = 3n - 6$，且每个面的次数均为 $3$。",
              "ans": "T"
            },
            {
              "label": "(3)",
              "text": "无向图 $G$ 是二部图当且仅当 $G$ 中不含偶数长度的回路。",
              "ans": "F"
            }
          ],
          "stem": "【判断是非】判断下列 3 个命题的真假：\n<ol>\n<li>设 $n$ 阶无向简单连通图 $G$ 有 $m$ 条边，则必有 $n-1 \\le m \\le \\frac{n(n-1)}{2}$。</li>\n<li>$n\\ (n \\ge 3)$ 阶极大平面图必满足 $m = 3n - 6$，且每个面的次数均为 $3$。</li>\n<li>无向图 $G$ 是二部图当且仅当 $G$ 中不含偶数长度的回路。</li>\n</ol>",
          "answer": "(1) √；(2) √；(3) ×。",
          "steps": [
            "(1) √：连通图最少有生成树的 $n-1$ 条边，简单图最多有完全图 $K_n$ 的 $\\frac{n(n-1)}{2}$ 条边。",
            "(2) √：$n\\ge 3$ 阶极大平面图每个面边界都是三角形（次数为 3），由 $3r=2m$ 联立 $n-m+r=2$ 消去 $r$ 即得 $m=3n-6$。",
            "(3) ×：二部图充要条件是<strong>不含奇数长度的回路</strong>（二部图可以含偶圈，如 $C_4$ 是二部图）。"
          ],
          "rubric": [
            "(1) 判 √（2分，建议得分点；依据：下界生成树 $n-1$，上界完全图 $\\frac{n(n-1)}{2}$）",
            "(2) 判 √（2分，建议得分点；依据：极大平面图每面 3 次且 $m=3n-6$）",
            "(3) 判 ×（2分，建议得分点；依据：二部图是不含奇圈而非不含偶圈）"
          ],
          "pitfalls": [
            "审题看清“奇”和“偶”一字之差！"
          ]
        },
        {
          "id": "T8-TE3",
          "title": "测试 3（填空计算 2 连）：平面图面次和 & 最小生成树总权（响应投影 7.1.2）",
          "source": "自拟计算题（对应 [S01] 投影 7.1.2 最小生成树与 [S10] 课件 §6.4.4、§7.1，经 Python 核验）",
          "answerOrigin": "自行推导参考答案（已通过 Kruskal 算法核验）",
          "svg": "<svg viewBox=\"0 0 320 185\" class=\"graph-svg\" aria-label=\"5阶带权无向图求最小生成树\">\n  <line x1=\"65\" y1=\"45\" x2=\"65\" y2=\"140\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"65\" y1=\"45\" x2=\"165\" y2=\"92\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"65\" y1=\"140\" x2=\"165\" y2=\"92\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"65\" y1=\"140\" x2=\"255\" y2=\"140\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"165\" y1=\"92\" x2=\"255\" y2=\"140\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"165\" y1=\"92\" x2=\"255\" y2=\"45\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <line x1=\"255\" y1=\"45\" x2=\"255\" y2=\"140\" stroke=\"#1e3a5f\" stroke-width=\"2\"/>\n  <rect x=\"44\" y=\"83\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"52\" y=\"96\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">4</text>\n  <rect x=\"110\" y=\"54\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"118\" y=\"67\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">2</text>\n  <rect x=\"110\" y=\"108\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"118\" y=\"121\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">5</text>\n  <rect x=\"157\" y=\"131\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"165\" y=\"144\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">1</text>\n  <rect x=\"206\" y=\"108\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"214\" y=\"121\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">6</text>\n  <rect x=\"206\" y=\"54\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"214\" y=\"67\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">3</text>\n  <rect x=\"260\" y=\"83\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#fff\"/>\n  <text x=\"268\" y=\"96\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">7</text>\n  <circle cx=\"65\" cy=\"45\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"65\" y=\"50\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">v₁</text>\n  <circle cx=\"65\" cy=\"140\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"65\" y=\"145\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">v₂</text>\n  <circle cx=\"165\" cy=\"92\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"165\" y=\"97\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">v₃</text>\n  <circle cx=\"255\" cy=\"140\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"255\" y=\"145\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">v₄</text>\n  <circle cx=\"255\" cy=\"45\" r=\"15\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>\n  <text x=\"255\" y=\"50\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">v₅</text>\n</svg>",
          "objType": "fill-group",
          "subitems": [
            {
              "label": "(1)",
              "text": "设连通平面图 $G$ 有 $8$ 个顶点、$12$ 条边，则 $G$ 有 ____ 个面；若 $G$ 的每个面次数相同，则每个面的次数为 ____；",
              "ans": "6; 4"
            },
            {
              "label": "(2)",
              "text": "如上图所示的 5 阶带权连通无向图，其最小生成树 $T$ 包含 ____ 条边，最小总权 $W(T) =$ ____。",
              "ans": "4; 10"
            }
          ],
          "stem": "【填空计算】完成下列 2 题：\n<ol>\n<li>设连通平面图 $G$ 有 $8$ 个顶点、$12$ 条边，则 $G$ 有 ____ 个面；若每个面次数相同，则每个面的次数为 ____；</li>\n<li>如上图所示的 5 阶带权连通无向图，其最小生成树 $T$ 包含 ____ 条边，最小总权 $W(T) =$ ____。</li>\n</ol>",
          "answer": "(1) $6$ 个面，面次数为 $4$；(2) $4$ 条边，最小总权 $W(T) = 10$。",
          "steps": [
            "(1) 由欧拉公式 $n-m+r=2 \\Rightarrow r = 2 - 8 + 12 = 6$ 个面；由面次和定理 $\\sum \\deg(R_i) = 2m = 24$，若 6 个面次数均为 $k$，则 $6k = 24 \\Rightarrow k = 4$（对应正方体图 $Q_3$）。",
            "(2) 5 阶图的生成树必含 $n-1 = 4$ 条边。用 Kruskal 按权升序选边：① $(v_2,v_4)$ 权 1；② $(v_1,v_3)$ 权 2；③ $(v_3,v_5)$ 权 3；④ $(v_1,v_2)$ 权 4（4 条边无圈且连通全部 5 顶点）。总权 $W(T) = 1+2+3+4 = 10$。"
          ],
          "rubric": [
            "(1) 用欧拉公式算出面数 $r=6$（1.5分），用面次和 $6k=2\\times 12$ 算出面次数 $k=4$（1.5分，建议得分点）",
            "(2) 写出最小生成树边数 $n-1=4$（1.5分），按 Kruskal 选边算得 $W(T)=10$（1.5分，建议得分点）"
          ],
          "pitfalls": [
            "面次和右边是 $2m=24$，千万别漏乘 2 算成 $12/6=2$！"
          ]
        }
      ]
    },
    {
      "id": "T9",
      "rank": 9,
      "zeroOrder": 8,
      "zeroStage": "第 4 阶段 · 代数与群论地基（先学本题，再攻大题 T5）",
      "name": "给代数系统、循环群或置换轮换，判结构并求特异元、阶、生成元及置换运算",
      "tags": [
        "客观题 50分核心",
        "第14章 代数系统与群",
        "选/判/填"
      ],
      "rankReason": "2013A 客观题代数占 4/10 题（8分），笔记明确指出置换乘法/求逆考填空、半群/独异点/群辨析与循环群生成元 $\\varphi(n)$ 高频；同时是 T5 子群大题的必学前置，须避开 2013A 原答案笔误。",
      "conceptLesson": {
        "intro": "<strong>先试一步</strong>　只允许 0、1、2 三个数。2 加 2 等于 4，怎样让运算结果仍留在这三个数中？<details class=\"starter\"><summary>核对思路</summary>相加后取除以 3 的余数，记为 ⊕。于是 2 ⊕ 2 = 1。结果总属于原集合，这叫封闭。0 与任意数运算都保持该数不变，所以 0 是单位元。2 ⊕ 1 = 1 ⊕ 2 = 0，所以 1 与 2 互为逆元。</details>",
        "table": {
          "headers": [
            "概念 / 阶梯层级",
            "必须满足的条件 / 计算公式",
            "典型标本与重要定理",
            "零基础必防坑点"
          ],
          "rows": [
            [
              "1. 代数系统 $\\langle S,*\\rangle$",
              "运算 $*$ 对集合 $S$ <strong>封闭</strong>（算完结果还在 $S$ 内）",
              "$\\langle\\mathbb{N}, -\\rangle$ 不封闭（$1-2\\notin\\mathbb{N}$），连代数系统都不是",
              "考结合律前先顺手扫一眼封闭性"
            ],
            [
              "2. 半群",
              "封闭 + <strong>结合律</strong> $(a*b)*c=a*(b*c)$",
              "$\\langle\\mathbb{N}, \\max\\rangle$、矩阵乘法",
              "否结合律直接代 $a=1,b=2,c=3$ 秒破"
            ],
            [
              "3. 独异点（含幺半群）",
              "半群 + 存在<strong>单位元 $e$</strong>（$e*x=x*e=x$）",
              "$\\langle\\mathbb{N},+\\rangle$（$e=0$）；$\\langle\\{1..10\\},\\min\\rangle$（$e=\\mathbf{10}$！）",
              "同时存在左右单位元 $e_l,e_r$ 时必有 $e_l=e_l*e_r=e_r$（唯一性定理！）"
            ],
            [
              "4. 群 / 交换群",
              "独异点 + <strong>每个元素有逆元</strong>（+$a*b=b*a$ 为交换群）",
              "$\\langle\\mathbb{Z}_n,\\oplus\\rangle$、Klein 四元群、$\\langle P(A),\\oplus\\rangle$；群消去律推得唯一幂等元是 $e$",
              "若 $|S|>1$ 且存在零元 $\\theta$（$\\theta*x=\\theta$），必非群！例：$\\mathbb{R}$ 上 $x*y=x+y-xy$ 有单位元 $0$、零元 $1$，分母 $1-x$ 在 $x=1$ 处为 0 无逆元！"
            ],
            [
              "循环群生成元与元素阶",
              "$\\langle\\mathbb{Z}_n,\\oplus\\rangle$：生成元为 $\\gcd(r,n)=1$，个数 $\\varphi(n)$；元素阶 $|a|=\\frac{n}{\\gcd(n,a)}$",
              "有限群 $|a|\\mid |G|$（拉格朗日推论）；无限循环群 $\\langle a\\rangle$ 恰有 $a,a^{-1}$ 两个生成元",
              "Klein 四元群是<strong>交换群</strong>但<strong>不是循环群</strong>！"
            ],
            [
              "置换求逆与右复合乘积",
              "轮换求逆直接<strong>倒写</strong>；不相交轮换可交换；乘法<strong>先左后右</strong> $(\\sigma\\tau)(x)=\\tau(\\sigma(x))$",
              "$(1\\,3\\,5)^{-1}=(1\\,5\\,3)$；乘积逐点追踪 $x\\xrightarrow{\\sigma}y\\xrightarrow{\\tau}z$",
              "本校统一右复合！写完检查像集是否恰为 $1\\sim n$ 的全排列（双射自检）"
            ]
          ]
        },
        "visual": "<table class=\"mini-table\">\n<thead><tr><th colspan=\"5\">必背标本：Klein 四元群 $K_4 = \\{e, a, b, c\\}$ 运算表（4 阶非循环交换群，每个元素自逆 $x^2=e$）</th></tr>\n<tr><th>$*$</th><th>$e$</th><th>$a$</th><th>$b$</th><th>$c$</th></tr></thead>\n<tbody>\n<tr><th>$e$</th><td>$e$</td><td>$a$</td><td>$b$</td><td>$c$</td></tr>\n<tr><th>$a$</th><td>$a$</td><td><strong>$e$</strong></td><td>$c$</td><td>$b$</td></tr>\n<tr><th>$b$</th><td>$b$</td><td>$c$</td><td><strong>$e$</strong></td><td>$a$</td></tr>\n<tr><th>$c$</th><td>$c$</td><td>$b$</td><td>$a$</td><td><strong>$e$</strong></td></tr>\n</tbody></table>",
        "decisionTree": [
          "<strong>判结合律 / 单位元 / 逆元</strong>：在 $\\mathbb{N}$ 上试 $1,2,3$；在 $\\mathbb{R}$ 上务必拿<strong>负数</strong>和<strong>使逆元分母为 0 的数（零元）</strong>试探！",
          "<strong>求 $\\langle\\mathbb{Z}_n,\\oplus\\rangle$ 生成元与阶</strong>：分解 $n$ 的素因子筛互素数得 $\\varphi(n)$，算阶直接代 $|a|=n/\\gcd(n,a)$。",
          "<strong>算置换 $\\sigma^{-1}$ 与 $\\sigma\\tau$</strong>：不相交轮换求逆各自倒写；算 $\\sigma\\tau$ 严禁跳步，把 $1\\sim n$ 逐个送进“先左 $\\sigma$ 后右 $\\tau$”传送带！"
        ]
      },
      "warmups": [
        {
          "q": "集合 $A=\\{1,2,\\dots,10\\}$ 上运算 $x*y=\\min(x,y)$，单位元和零元分别是谁？",
          "a": "$\\min(x, 10) = x$，故<strong>单位元是 $10$</strong>；$\\min(x, 1) = 1$，故<strong>零元是 $1$</strong>！（$\\max$ 则刚好反过来！）"
        },
        {
          "q": "在 $\\langle \\mathbb{Z}_8, \\oplus\\rangle$ 中，生成元有几个？元素 $2$ 的阶 $|2|$ 是多少？",
          "a": "与 $8$ 互素的数为 $1,3,5,7$，共 $\\varphi(8)=\\mathbf{4}$ 个生成元；$|2| = \\dfrac{8}{\\gcd(8,2)} = \\dfrac{8}{2} = \\mathbf{4}$。"
        },
        {
          "q": "求轮换 $\\sigma = (1\\,4\\,2\\,5)$ 的逆置换 $\\sigma^{-1}$。",
          "a": "直接把括号里的数字倒写：$(5\\,2\\,4\\,1) = \\mathbf{(1\\,5\\,2\\,4)}$（习惯把最小数字 $1$ 挪到最前）。"
        }
      ],
      "signals": [
        "给集合与二元运算（如 $\\max,\\min,a+2b,|x-y|$），判结合律/半群/独异点/群，找单位元/零元/逆元",
        "给有限群或模 $n$ 加群 $\\langle \\mathbb{Z}_n, \\oplus\\rangle$，求生成元个数 $\\varphi(n)$、全体生成元或元素阶 $|a|$",
        "给 $n$ 元置换轮换（含单轮换与不相交轮换乘积），求乘积 $ST, TS$ 或逆置换 $\\sigma^{-1}$"
      ],
      "conditions": "四级阶梯：封闭→结合（半群）→单位元（独异点）→全有逆元（群）；<strong>本校置换乘积采用从左到右（右复合）</strong>：$(\\sigma\\tau)(x)=\\tau(\\sigma(x))$。",
      "template": [
        "判代数结构：依次查封闭、结合（代 $1,2,3$ 试反例）、单位元 $e$、零元 $\\theta$ 与全员逆元（$\\mathbb{R}$ 上查负数与分母为 0）。",
        "算 $\\langle\\mathbb{Z}_n,\\oplus\\rangle$：生成元满足 $\\gcd(r,n)=1$，个数 $\\varphi(n)$；阶 $|a|=n/\\gcd(n,a)$。",
        "算轮换求逆：不相交轮换各自倒写（1 放最前）。",
        "算置换乘积 $\\sigma\\tau$：对 $1\\sim n$ 逐个追踪 $x\\xrightarrow{\\sigma}y\\xrightarrow{\\tau}z$，检查全排列后再串成不相交轮换。"
      ],
      "pitfalls": [
        "<strong>置换乘法方向红线</strong>：本校统一先左后右！2013A 题六原答案对 $ST$ 有笔误，务必亲手逐点追踪验算！",
        "有界集上 $\\min$ 的单位元是最大值、零元是最小值；$\\max$ 相反。",
        "判断实数集 $\\mathbb{R}$ 上是否存在单位元或全员逆元时，千万别只拿正数试，必须查<strong>负数</strong>和<strong>使逆元分母为 0 的零元</strong>！"
      ],
      "train": [
        {
          "id": "T9-TR1",
          "title": "训练 1（入门 · 不定项选择 2 连）：结合律速判与三大交换群识别",
          "source": "原题组合：[S04] 2013–2014 春 A 卷 一.5 & 改编自 [S10] 课件《第14章.3.2》P14–16",
          "answerOrigin": "资料答案与课件原例（已核验）",
          "target": "掌握用 1,2,3 反例秒判结合律，并牢记模 n 加群、Klein 四元群、幂集对称差群三大常考交换群标本。",
          "stem": "【不定项选择】完成下面两问（选出所有正确项）：\n<br><strong>(1)</strong>（2013A 原题）在自然数集 $\\mathbb{N}$ 上，满足结合律的运算是（　　）。\n<br>A. $a*b = a - b$　　B. $a*b = a + 2b$　　C. $a*b = \\max(a,b)$　　D. $a*b = |a - b|$\n<br><br><strong>(2)</strong> 下列代数系统中，构成<strong>交换群（阿贝尔群）</strong>的有（　　）。\n<br>A. 模 6 加群 $\\langle \\mathbb{Z}_6, \\oplus\\rangle$　　B. Klein 四元群　　C. $\\langle P(A), \\oplus\\rangle$（$\\oplus$ 为集合对称差）　　D. $\\langle \\mathbb{N}, +\\rangle$",
          "translation": [
            {
              "phrase": "(1) $\\mathbb{N}$ 上判结合律",
              "symbol": "$(a*b)*c \\stackrel{?}{=} a*(b*c)$",
              "meaning": "代 $a=1,b=2,c=3$ 快速验算",
              "clue": "先顺手排查是否封闭"
            },
            {
              "phrase": "(2) 判交换群",
              "symbol": "封闭+结合+单位元+全逆元+交换",
              "meaning": "逐项比对四级阶梯",
              "clue": "注意 Klein 四元群是交换群（只是非循环）"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：用 $a=1, b=2, c=3$ 列表秒杀 (1) 四个选项",
              "why": "算两次具体数值比展开抽象代数式快 5 倍，且绝不会算错符号。",
              "detail": "<table class=\"mini-table\">\n<thead><tr><th>选项运算</th><th>$(1*2)*3$</th><th>$1*(2*3)$</th><th>判定</th></tr></thead>\n<tbody>\n<tr><td>A. $a-b$</td><td>在 $\\mathbb{N}$ 上不封闭（$1-2=-1\\notin\\mathbb{N}$）；且 $(3-2)-1=0$</td><td>$3-(2-1)=2\\neq 0$</td><td>不结合（排 A）</td></tr>\n<tr><td>B. $a+2b$</td><td>$(1+2\\times 2)*3 = 5+2\\times 3 = 11$</td><td>$1*(2+2\\times 3) = 1+2\\times 8 = 17$</td><td>$11\\neq 17$（排 B）</td></tr>\n<tr class=\"hl-ok\"><td><strong>C. $\\max(a,b)$</strong></td><td>$\\max(\\max(a,b),c)=\\max(a,b,c)$</td><td>$\\max(a,\\max(b,c))=\\max(a,b,c)$</td><td><strong>封闭且结合（选 C）</strong></td></tr>\n<tr><td>D. $|a-b|$</td><td>$|1-2|*3 = |1-3| = 2$</td><td>$1*|2-3| = |1-1| = 0$</td><td>$2\\neq 0$（排 D）</td></tr>\n</tbody></table>"
            },
            {
              "title": "第 2 步：逐项过关四级阶梯判定 (2)",
              "why": "核对每个系统的单位元与逆元是否存在，顺手识别出仅停留在“独异点”的干扰项 D。",
              "detail": "<ul>\n<li><strong>A. $\\langle \\mathbb{Z}_6, \\oplus\\rangle$</strong>：6 阶循环群，循环群必交换（$e=0$，$a$ 逆元为 $6-a$）$\\Rightarrow$ <strong>选 A</strong>；</li>\n<li><strong>B. Klein 四元群</strong>：见上方概念课运算表（主对角线对称），4 阶交换群 $\\Rightarrow$ <strong>选 B</strong>；</li>\n<li><strong>C. $\\langle P(A), \\oplus\\rangle$</strong>：对称差封闭、结合、交换，单位元 $e=\\varnothing$，且 $X\\oplus X=\\varnothing$（每个子集逆元为自身）$\\Rightarrow$ <strong>选 C</strong>；</li>\n<li><strong>D. $\\langle \\mathbb{N}, +\\rangle$</strong>：单位元 $0$，但正整数 $1,2,\\dots$ 在 $\\mathbb{N}$ 中无负数逆元！仅是独异点，不是群 $\\Rightarrow$ 排除 D。</li>\n</ul>"
            },
            {
              "title": "迁移练习 · 消去与逆序",
              "why": "自拟，以下为自行推导。群中若 u²=u，先乘谁？若某两个元素 a、b 和它们的积都等于各自的逆，能推出什么？",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>左乘 u⁻¹ 得 (u⁻¹u)u=u⁻¹u，即 u=e。因 (ab)(b⁻¹a⁻¹)=e，故 ab=(ab)⁻¹=b⁻¹a⁻¹=ba。遇到 t²=e 时，由 tt=e 即知 t 是自己的逆。若 l 是左单位、r 是右单位，计算 lr，按左单位得 r，按右单位得 l，所以相等。</details>"
            }
          ],
          "examAnswer": "答：(1) <strong>C</strong>；(2) <strong>ABC</strong>。",
          "rubric": [
            "(1) 用反例排除 A、B、D，确认 $\\max$ 封闭且结合选 C 得 2 分（官方标准）",
            "(2) 正确识别模 6 加群、Klein 四元群、幂集对称差群为交换群并排除缺逆元的 $\\langle\\mathbb{N},+\\rangle$，选全 ABC 得 2 分（建议得分点）"
          ],
          "pitfalls": [
            "切勿把 Klein 四元群误排——它不是循环群，但它是地地道道的交换群！"
          ]
        },
        {
          "id": "T9-TR2",
          "title": "训练 2（进阶 · 判断是非 4 连）：元素阶、$\\min$ 独异点、群零元与实数零元无逆陷阱",
          "source": "原题+拓展：[S04] 2013A 二.4, 二.5、[S10] 课件《第14章.3.2》P17 + 自拟平移乘法判断",
          "answerOrigin": "前 3 题为资料与课件原题，第 4 题经代数推导核验",
          "target": "掌握拉格朗日推论、有界集 $\\min$ 找单位元、非平凡群无零元证明，以及实数运算先求单位元与零元再检分母为 0 的排雷法。",
          "stem": "【判断是非】判断下列 4 个命题的真假（对打 √，错打 ×）：\n<ol>\n<li>设有限群 $\\langle G, *\\rangle$，则 $\\forall a \\in G$，$|a|$ 是 $|G|$ 的因子。</li>\n<li>设集合 $A = \\{1, 2, \\dots, 10\\}$，运算 $x * y = \\min(x, y)$，则 $\\langle A, *\\rangle$ 不是独异点。</li>\n<li>任何阶数大于 1 的群（非平凡群）中都不存在零元。</li>\n<li>在实数集上定义 x*y=(x−2)(y−2)+2。只要 x≠0，就存在关于此运算的逆元。</li>\n</ol>",
          "translation": [
            {
              "phrase": "(1) $|a|$ 是 $|G|$ 的因子",
              "symbol": "$|\\langle a\\rangle| = |a| \\mid |G|$",
              "meaning": "拉格朗日定理直接推论",
              "clue": "有限群必背"
            },
            {
              "phrase": "(2) $\\{1..10\\}$ 上 $\\min$ 不是独异点？",
              "symbol": "试最大数 10 当单位元",
              "meaning": "$\\min(x,10)=x$",
              "clue": "10 是单位元 ⇒ 是独异点！"
            },
            {
              "phrase": "(3) 非平凡群无零元？",
              "symbol": "$|G|>1 \\Rightarrow$ 无 $\\theta$",
              "meaning": "若有零元则 $\\theta$ 无逆元（除非 $\\theta=e$ 即平凡群）",
              "clue": "平凡群是唯一有零元的群"
            },
            {
              "phrase": "平移后的乘法",
              "symbol": "x*e=x，x*y=e",
              "meaning": "先求单位元，再解逆元方程",
              "clue": "除以前先单列系数为零的情况"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：用拉格朗日定理判定 (1)",
              "why": "由元素 $a$ 生成的循环子群 $\\langle a\\rangle$ 的阶恰好等于元素 $a$ 的阶 $|a|$。",
              "detail": "由拉格朗日定理，有限群 $G$ 的任意子群阶必整除 $|G|$，故 $|a| = |\\langle a\\rangle| \\mid |G|$。因此 <strong>(1) 判 √</strong>。"
            },
            {
              "title": "第 2 步：找出 $\\min$ 运算的单位元判定 (2)",
              "why": "独异点 = 封闭 + 结合 + 有单位元。不要下意识试 0 或 1，在有限数集上找 $\\min$ 的单位元要试<strong>最大值</strong>！",
              "detail": "对任意 $x\\in\\{1,2,\\dots,10\\}$，有 $\\min(x, 10) = \\min(10, x) = x$，故 $e = 10$ 是单位元！<br>\n又 $\\min$ 在 $A$ 上封闭且满足结合律，故 $\\langle A,\\min\\rangle$ <strong>是独异点</strong>。题干说“不是独异点”，故 <strong>(2) 判 ×</strong>。"
            },
            {
              "title": "第 3 步：反证法确认非平凡群无零元，判定 (3)",
              "why": "零元会“吞掉一切”，导致它永远乘不出单位元 $e$。",
              "detail": "假设 $|G|>1$ 的群有零元 $\\theta$：① 若 $\\theta\\neq e$，则对 $\\forall x\\in G$ 有 $\\theta*x=\\theta\\neq e$，$\\theta$ 无逆元，矛盾；② 若 $\\theta=e$，则 $\\forall x\\in G$ 有 $x=e*x=\\theta*x=\\theta$，推出 $|G|=1$，与 $|G|>1$ 矛盾！故 <strong>(3) 判 √</strong>。"
            },
            {
              "title": "先找乘法中保持原值的元素，再检查例外",
              "why": "试令 x=3 求候选单位元。逆元方程的哪一项可能为零？",
              "detail": "3*e=e，故 e=3。检验 x*3=3*x=(x−2)×1+2=x。令 x*y=3，得 (x−2)(y−2)=1。若 x≠2，解得 y=2+1/(x−2)，对称性保证左右都成立。若 x=2，左端为 0，无解。2 非零却无逆，故判 ×。"
            }
          ],
          "examAnswer": "答：(1) √；(2) ×；(3) √；(4) ×。",
          "rubric": [
            "(1) 判 √（2分，官方标准；依据：拉格朗日定理推论 $|a|\\mid|G|$）",
            "(2) 判 ×（2分，官方标准；依据：最大数 $10$ 为单位元，故是独异点）",
            "(3) 判 √（2分，建议得分点；依据：仅平凡群有零元，阶 $>1$ 的群无零元）",
            "(4) 建议核对单位元 3、代入 2 得到反例，并据此判 ×。"
          ],
          "pitfalls": [
            "实数集上的代数判断切忌只看代数式化简成功就打 √——必须单独验算分母为 0 的点以及负数！"
          ]
        },
        {
          "id": "T9-TR3",
          "title": "训练 3（综合 · 填空计算 3 连）：置换右复合乘积（含 2013A 勘误）、不相交轮换求逆与循环群计算",
          "source": "改编自：[S04] 2013A 题六、[S10] 课件《第14章.3.2》P62 + 补充不相交轮换求逆（对齐测试 3）",
          "answerOrigin": "经 Python 严格核验；已修正 2013A 题六原答案中 $ST$ 的印刷笔误",
          "target": "零跳步演练单轮换与不相交轮换求逆、右复合（先左后右）逐点追踪求置换乘积，以及 $\\langle\\mathbb{Z}_n,\\oplus\\rangle$ 生成元个数与元素阶计算。",
          "stem": "【填空计算】完成下列 3 题：\n<ol>\n<li>设 5 元置换 $S = (1\\,2\\,4\\,5),\\ T = (1\\,2\\,5\\,3)$（按本校右复合约定，$ST$ 表示先左 $S$ 后右 $T$），则 $S^{-1} =$ ____，$ST =$ ____，$TS =$ ____（写成不相交轮换）。</li>\n<li>设 6 元置换 $\\tau = (1\\,3\\,5)(2\\,4)$，则其逆置换 $\\tau^{-1} =$ ____。</li>\n<li>在 12 阶循环群 $\\langle \\mathbb{Z}_{12}, \\oplus\\rangle$ 中，生成元共有 ____ 个，全体生成元是 ____；元素 $4$ 的阶 $|4| =$ ____。</li>\n</ol>",
          "translation": [
            {
              "phrase": "(1) $S=(1\\,2\\,4\\,5),\\ T=(1\\,2\\,5\\,3)$",
              "symbol": "未出现数字原地不动（$S:3\\mapsto 3$；$T:4\\mapsto 4$）",
              "meaning": "算 $ST$ 走 $x\\xrightarrow{S}\\text{中}\\xrightarrow{T}\\text{终}$",
              "clue": "写完做双射全排列自检"
            },
            {
              "phrase": "(2) $\\tau=(1\\,3\\,5)(2\\,4)$ 求逆",
              "symbol": "两轮换无公共数字（不相交）",
              "meaning": "不相交轮换可交换，直接各自倒写",
              "clue": "2 阶对换 $(2\\,4)$ 的逆仍是 $(2\\,4)$"
            },
            {
              "phrase": "(3) $\\langle\\mathbb{Z}_{12},\\oplus\\rangle$",
              "symbol": "$\\gcd(r,12)=1$；$|4|=\\frac{12}{\\gcd(12,4)}$",
              "meaning": "划掉 2 和 3 的倍数得生成元",
              "clue": "手算连加 4 验算回到 0"
            }
          ],
          "walkthrough": [
            {
              "title": "第 1 步：倒写轮换秒求 (1) 的 $S^{-1}$ 与 (2) 的 $\\tau^{-1}$",
              "why": "单个轮换求逆把数字倒着念；两个不相交轮换彼此互不干扰（可交换），各自倒写即可！",
              "detail": "<ul>\n<li>$S = (1\\,2\\,4\\,5) \\Longrightarrow S^{-1} = (5\\,4\\,2\\,1) = \\mathbf{(1\\,5\\,4\\,2)}$；</li>\n<li>$\\tau = (1\\,3\\,5)(2\\,4)$：因为 $\\{1,3,5\\}\\cap\\{2,4\\}=\\varnothing$（不相交），故\n$$\\tau^{-1} = (1\\,3\\,5)^{-1}(2\\,4)^{-1} = \\mathbf{(1\\,5\\,3)(2\\,4)}$$\n（数字 $6$ 原地不动，1 阶轮换 $(6)$ 省略不写）。</li>\n</ul>"
            },
            {
              "title": "第 2 步：列表逐点追踪算 $ST$（先左 $S$ 后右 $T$，纠正 2013A 印刷错！）",
              "why": "把 $1,2,3,4,5$ 逐个送进两级传送带，彻底杜绝看串行。",
              "detail": "<table class=\"mini-table\">\n<thead><tr><th>输入 $x$</th><th>经左 $S=(1\\,2\\,4\\,5)$</th><th>再经右 $T=(1\\,2\\,5\\,3)$</th><th>最终像 $(ST)(x)$</th></tr></thead>\n<tbody>\n<tr><td>1</td><td>$1\\mapsto 2$</td><td>$2\\mapsto 5$</td><td><strong>5</strong></td></tr>\n<tr><td>2</td><td>$2\\mapsto 4$</td><td>$4\\mapsto 4$</td><td><strong>4</strong></td></tr>\n<tr><td>3</td><td>$3\\mapsto 3$</td><td>$3\\mapsto 1$</td><td><strong>1</strong></td></tr>\n<tr><td>4</td><td>$4\\mapsto 5$</td><td>$5\\mapsto 3$</td><td><strong>3</strong></td></tr>\n<tr><td>5</td><td>$5\\mapsto 1$</td><td>$1\\mapsto 2$</td><td><strong>2</strong></td></tr>\n</tbody></table>\n双射自检：最终像 $\\{5,4,1,3,2\\}$ 恰为 $1\\sim 5$ 全排列 ✓！从 $1$ 串成轮换：$1\\to 5\\to 2\\to 4\\to 3\\to 1$，故：\n$$ST = \\mathbf{(1\\,5\\,2\\,4\\,3)}$$\n<small>⚠️ 勘误：2013A 原答案误将 $ST$ 印作 $(1\\,5\\,2\\,4)$（漏了 $3\\mapsto 1, 4\\mapsto 3$），经逐点验算确为 $(1\\,5\\,2\\,4\\,3)$。</small>"
            },
            {
              "title": "第 3 步：同理逐点追踪算 $TS$（先左 $T$ 后右 $S$）",
              "why": "置换乘法不满足交换律，重新按先 $T$ 后 $S$ 追踪一遍。",
              "detail": "<ul>\n<li>$1\\xrightarrow{T}2\\xrightarrow{S}4$；$2\\xrightarrow{T}5\\xrightarrow{S}1$；$3\\xrightarrow{T}1\\xrightarrow{S}2$；$4\\xrightarrow{T}4\\xrightarrow{S}5$；$5\\xrightarrow{T}3\\xrightarrow{S}3$。</li>\n</ul>\n自检像集 $\\{4,1,2,5,3\\}$ ✓！从 $1$ 串成轮换：$1\\to 4\\to 5\\to 3\\to 2\\to 1$，得：\n$$TS = \\mathbf{(1\\,4\\,5\\,3\\,2)}$$"
            },
            {
              "title": "第 4 步：做 (3) —— 筛互素数求生成元，套公式求元素阶 $|4|$",
              "why": "因为 $12 = 2^2\\times 3$，在 $1\\sim 11$ 里把 2 的倍数和 3 的倍数全部划掉，剩下的就全与 12 互素！",
              "detail": "<ul>\n<li>在 $\\{1,2,3,4,5,6,7,8,9,10,11\\}$ 中划去偶数 $\\{2,4,6,8,10\\}$ 和 3 的倍数 $\\{3,9\\}$，剩下：<strong>$1, 5, 7, 11$</strong>，共 $\\varphi(12)=\\mathbf{4}$ 个生成元；</li>\n<li>求 $|4|$：$\\gcd(12, 4) = 4$，故 $|4| = \\dfrac{12}{4} = \\mathbf{3}$（验算：$4\\to 8\\to 12\\equiv 0$，恰加 3 次归零 ✓）。</li>\n</ul>"
            },
            {
              "title": "迁移练习 · 去掉模数",
              "why": "自拟，以下为自行推导。改用整数加法。用 2 反复相加并允许取相反数，能否生成 1？概括任意整数 k 的情形。",
              "detail": "<details><summary>先在纸上作答，再展开核对</summary>所得均为 2m，m 为整数，不能等于 1。一般得到 km；生成全部整数须有 km=1，所以 k 的绝对值为 1。反过来这两种步长用整数倍都能走到任意整数。</details>"
            }
          ],
          "examAnswer": "答：<br>\n(1) $S^{-1}=(1\\,5\\,4\\,2)$，$ST=(1\\,5\\,2\\,4\\,3)$，$TS=(1\\,4\\,5\\,3\\,2)$；<br>\n(2) $\\tau^{-1}=(1\\,5\\,3)(2\\,4)$；<br>\n(3) $4$ 个，全体生成元为 $1, 5, 7, 11$，$|4| = 3$。",
          "rubric": [
            "(1) 正确求得 $S^{-1}=(1\\,5\\,4\\,2)$（1分）、按右复合求得 $ST=(1\\,5\\,2\\,4\\,3)$（1.5分）与 $TS=(1\\,4\\,5\\,3\\,2)$（1.5分）",
            "(2) 正确对不相交轮换各自倒写得 $\\tau^{-1}=(1\\,5\\,3)(2\\,4)$（1分，建议得分点）",
            "(3) 正确算出生成元个数 $4$ 及全体生成元 $1,5,7,11$（1.5分），套公式求得 $|4|=3$（1分，建议得分点）"
          ],
          "pitfalls": [
            "算完置换乘积务必花 3 秒数一遍像集里 $1\\sim n$ 是否恰好各出现 1 次——只要出现重复数字就立刻暴露算错位！"
          ]
        }
      ],
      "test": [
        {
          "id": "T9-TE1",
          "title": "测试 1（不定项选择）：群的核心性质综合辨析",
          "source": "改编自：[S10] 封卫兵课件《第14章.1》P17 &《第14章.3.2》P17, P32",
          "answerOrigin": "课件定理与例题（已核验）",
          "objType": "multi",
          "options": [
            {
              "key": "A",
              "text": "群中唯一的幂等元是单位元 $e$"
            },
            {
              "key": "B",
              "text": "平凡群是唯一含有零元的群"
            },
            {
              "key": "C",
              "text": "若群 $G$ 中满足 $\\forall a\\in G$ 都有 $a^2=e$，则 $G$ 必为交换群（阿贝尔群）"
            },
            {
              "key": "D",
              "text": "若二元运算同时存在左单位元 $e_l$ 和右单位元 $e_r$，则 $e_l$ 与 $e_r$ 未必相等"
            }
          ],
          "stem": "【不定项选择】关于代数系统与群的性质，下列命题中正确的有（　　）。",
          "answer": "ABC",
          "steps": [
            "A 对：若 $aa=a=ae$，由群消去律得 $a=e$（课件 P32 原例）；",
            "B 对：阶数 $>1$ 的群绝无零元，仅平凡群 $\\{e\\}$ 以 $e$ 兼作单位元和零元（课件 P17）；",
            "C 对：$a^2=e \\Rightarrow a=a^{-1}$，于是对 $\\forall x,y\\in G$ 有 $xy=(xy)^{-1}=y^{-1}x^{-1}=yx$，必交换（课件 P32 原例）；",
            "D 错：由唯一性定理，$e_l = e_l * e_r = e_r$，二者必相等！故全选 ABC。"
          ],
          "rubric": [
            "利用消去律判定群唯一幂等元为 $e$（选 A）且仅平凡群含零元（选 B）",
            "由 $a=a^{-1}$ 推出 $xy=(xy)^{-1}=y^{-1}x^{-1}=yx$ 判交换群（选 C），由 $e_l=e_l*e_r=e_r$ 排除 D；选全 ABC 得满分 2 分（建议得分点）"
          ],
          "pitfalls": [
            "可以有多个左单位元（此时必无右单位元），但只要左右单位元同时存在，二者必相等且唯一！"
          ]
        },
        {
          "id": "T9-TE2",
          "title": "测试 2（判断是非 3 连）：实数运算特异元陷阱与无限循环群生成元",
          "source": "原题：[S10] 封卫兵课件《第14章.3.2》P37 例题(2)(3) & P60 定理 14.9",
          "answerOrigin": "课件原题（已逐项核算核验）",
          "objType": "tf-group",
          "subitems": [
            {
              "label": "(1)",
              "text": "在实数集 $\\mathbb{R}$ 上定义 $x*y = |x-y|$，则 $0$ 为 $\\langle\\mathbb{R}, *\\rangle$ 的单位元。",
              "ans": "F"
            },
            {
              "label": "(2)",
              "text": "在实数集 $\\mathbb{R}$ 上定义 $x*y = x+y+xy$，则对任意 $x\\in\\mathbb{R}$ 均有逆元 $x^{-1} = \\frac{-x}{1+x}$。",
              "ans": "F"
            },
            {
              "label": "(3)",
              "text": "无限循环群 $\\langle \\mathbb{Z}, +\\rangle$ 恰好只有两个生成元：$1$ 和 $-1$。",
              "ans": "T"
            }
          ],
          "stem": "【判断是非】判断下列 3 个命题的真假：\n<ol>\n<li>在实数集 $\\mathbb{R}$ 上定义 $x * y = |x - y|$，则 $0$ 为 $\\langle \\mathbb{R}, *\\rangle$ 的单位元。</li>\n<li>在实数集 $\\mathbb{R}$ 上定义 $x * y = x + y + xy$，则对任意 $x \\in \\mathbb{R}$ 均有逆元 $x^{-1} = \\frac{-x}{1+x}$。</li>\n<li>无限循环群 $\\langle \\mathbb{Z}, +\\rangle$ 恰好只有两个生成元：$1$ 和 $-1$。</li>\n</ol>",
          "answer": "(1) ×；(2) ×；(3) √。",
          "steps": [
            "(1) ×：取负数 $x = -2$，有 $0 * (-2) = |0 - (-2)| = 2 \\neq -2$，故 $0$ 不是单位元！",
            "(2) ×：当 $x = -1$ 时分母 $1+x = 0$ 无意义！事实上 $(-1)*y = -1+y-y = -1$，$-1$ 是零元，在 $\\mathbb{R}$ 中无逆元（单位元为 $0$）。",
            "(3) √：由定理 14.9(1)，任何无限循环群 $G=\\langle a\\rangle$ 恰有两个生成元 $a$ 与 $a^{-1}$，在 $\\langle\\mathbb{Z},+\\rangle$ 中即 $1$ 和 $-1$。"
          ],
          "rubric": [
            "(1) 判 ×（2分，建议得分点；依据：代入负数 $x=-2$ 验证 $|0-(-2)|=2\\neq -2$）",
            "(2) 判 ×（2分，建议得分点；依据：$-1$ 是零元且使分母 $1+x=0$，无逆元）",
            "(3) 判 √（2分，建议得分点；依据：定理 14.9 无限循环群恰有两个生成元 $\\pm 1$）"
          ],
          "pitfalls": [
            "实数集 $\\mathbb{R}$ 上的运算判断必查负数和分母为 0 的奇点！"
          ]
        },
        {
          "id": "T9-TE3",
          "title": "测试 3（填空计算 2 连）：$\\langle\\mathbb{Z}_{18},\\oplus\\rangle$ 生成元与阶 & 轮换求逆与乘积",
          "source": "改编自：[S10] 课件《第14章.3.2》P61, P76 & [S11] 笔记 P1201",
          "answerOrigin": "自行推导参考答案（已通过 Python 验证）",
          "objType": "fill-group",
          "subitems": [
            {
              "label": "(1)",
              "text": "在模 18 加群 $\\langle \\mathbb{Z}_{18}, \\oplus\\rangle$ 中，生成元有 ____ 个，元素 $6$ 的阶 $|6| =$ ____；",
              "ans": "6; 3"
            },
            {
              "label": "(2)",
              "text": "8 元置换 $\\sigma = (1\\,5\\,2\\,3\\,6)(7\\,8)$ 的逆置换 $\\sigma^{-1} =$ ____；在 5 元对称群 $S_5$ 中，按右复合（先左后右）计算 $(1\\,3\\,4)(2\\,5)\\circ(1\\,2\\,3) =$ ____。",
              "ans": "(16325)(78); (2534)"
            }
          ],
          "stem": "【填空计算】完成下列 2 题：\n<ol>\n<li>在模 18 加群 $\\langle \\mathbb{Z}_{18}, \\oplus\\rangle$ 中，生成元共有 ____ 个，元素 $6$ 的阶 $|6| =$ ____；</li>\n<li>求 8 元置换 $\\sigma = (1\\,5\\,2\\,3\\,6)(7\\,8)$ 的逆置换 $\\sigma^{-1}$；并在 5 元对称群 $S_5$ 中按本校右复合（先左后右）计算乘积 $(1\\,3\\,4)(2\\,5)\\circ(1\\,2\\,3)$（写成不相交轮换）。</li>\n</ol>",
          "answer": "(1) $6$ 个（$1,5,7,11,13,17$），$|6| = 3$；(2) $\\sigma^{-1} = (1\\,6\\,3\\,2\\,5)(7\\,8)$；乘积 $= (2\\,5\\,3\\,4)$。",
          "steps": [
            "(1) 小于 18 且与 18 互素的正整数为 $1,5,7,11,13,17$，故 $\\varphi(18)=6$ 个生成元；$|6| = \\frac{18}{\\gcd(18,6)} = \\frac{18}{6} = 3$。",
            "(2) 不相交轮换可交换且各自倒写求逆：$\\sigma^{-1} = (1\\,5\\,2\\,3\\,6)^{-1}(7\\,8)^{-1} = (1\\,6\\,3\\,2\\,5)(7\\,8)$。",
            "设 $p=(1\\,3\\,4)(2\\,5),\\ q=(1\\,2\\,3)$，按先 $p$ 后 $q$ 逐元素追踪：$1\\xrightarrow{p}3\\xrightarrow{q}1$（不动）；$2\\xrightarrow{p}5\\xrightarrow{q}5$；$3\\xrightarrow{p}4\\xrightarrow{q}4$；$4\\xrightarrow{p}1\\xrightarrow{q}2$；$5\\xrightarrow{p}2\\xrightarrow{q}3$。串轮换得 $(1)(2\\,5\\,3\\,4) = (2\\,5\\,3\\,4)$。"
          ],
          "rubric": [
            "(1) 正确求得生成元个数 $\\varphi(18)=6$（1.5分）及元素阶 $|6|=3$（1.5分，建议得分点）",
            "(2) 正确求得不相交轮换逆 $\\sigma^{-1}=(1\\,6\\,3\\,2\\,5)(7\\,8)$（1.5分），按右复合追踪算得乘积 $(2\\,5\\,3\\,4)$（1.5分，建议得分点）"
          ],
          "pitfalls": [
            "1 阶轮换 $(1)$ 省略不写；两个不相交轮换求逆时直接各自倒写即可！"
          ]
        }
      ]
    }
  ]
};
