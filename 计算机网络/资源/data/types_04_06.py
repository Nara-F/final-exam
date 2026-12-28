# -*- coding: utf-8 -*-
"""Question Types 4 to 6 (Rank 4-6) upgraded to full zero-background gate standard."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
from svg_helpers import svg_tcp_ladder, svg_bridge_topo, svg_vlan_compare

TYPES_04_06 = [
    # ===================== 题型 4 =====================
    {
        "rank": 4,
        "learn_order": 16,
        "learn_stage": "阶段四 · 运输层压轴大题",
        "id": "T04",
        "is_red": True,
        "s15_ref": "第五章-3、5（红字大题）",
        "draw_tag": "draw",
        "title": "给定 TCP 通信场景，推演连接建立/传送/释放字段（SYN/ACK/FIN/seq/ack）与滑动窗口/流量控制",
        "chapter": "第 5 章 运输层",
        "rank_reason": "【红字大题实锤 · 🎨 必考画图】最新课堂划重点（S15）第五章-3“TCP 连接的建立和释放”与第五章-5“滑动窗口、流量控制（与 TCP 连接的结合）”双双标红，由原先暂估升为必考大题！",
        "concept_lesson": """
<p><strong>零基础 3 分钟看懂 TCP 字节流编号与可靠传输：</strong>把 TCP 通信想象成给货物逐件贴上连续快递单号（按<b>字节</b>编号）：</p>
<table class="ans-tbl">
  <tr><th>核心字段 / 概念</th><th>符号与口径</th><th>零基础理解与考场铁律</th></tr>
  <tr><td><b>序号 (Sequence Number)</b></td><td><code>seq</code>（4 B）</td><td>本报文段携带的<b>第 1 个数据字节</b>的编号；若携带 <code>L</code> 字节数据，则覆盖 <code>seq ~ seq+L-1</code>，下一段序号必为 <code>seq + L</code>。</td></tr>
  <tr><td><b>确认号 (Ack Number)</b></td><td><code>ack</code>（4 B，<code>ACK=1</code> 时有效）</td><td>接收方<b>期望收到对方下一个字节</b>的编号（<b>累计确认</b>：<code>ack = N</code> 表示 <code>N-1</code> 及之前全部按序收齐；前段若丢失，后段先到时 <code>ack</code> 仍停在缺失起点！）。</td></tr>
  <tr><td><b>谁消耗序号？</b></td><td><code>SYN</code> / <code>FIN</code> / 数据</td><td><b>数据每字节占 1 号</b>；<b>SYN=1 与 FIN=1 即使不带数据也各占 1 号</b>；<b>纯 ACK（无数据、无 SYN/FIN）绝对不占序号！</b></td></tr>
  <tr><td><b>滑动窗口与指针</b></td><td><code>[SND.UNA, SND.UNA+rwnd-1]</code></td><td><code>SND.UNA</code> = 已发未确认最左沿；<code>SND.NXT</code> = 下一待发字节；收到更大 <code>ack</code> 时左沿右移；<b>迟到的旧 ACK（ack ≤ SND.UNA）一律忽略，绝不回退！</b></td></tr>
  <tr><td><b>ARQ 窗口上限</b></td><td><code>n</code> 比特分组编号</td><td>总条件 <code>W_T + W_R ≤ 2^n</code>：<b>GBN（后退 N）</b><code>W_R=1, W_T ≤ 2^n - 1</code>；<b>SR（选择重传）</b><code>W_T = W_R ≤ 2^(n-1)</code>。</td></tr>
  <tr><td><b>窗口吞吐量与利用率</b></td><td><code>Thr = (W_B × 8) / RTT</code></td><td>每过 1 个往返时间 <code>RTT = 2 × 单程时延</code> 最多推进 1 个窗口字节；利用率 = <code>Thr / 链路带宽</code>。</td></tr>
</table>
<div class="decision-box">
  <strong>考场 3 秒选法决策树：</strong><br>
  1. <b>画建立—传送—释放时序</b>：记住“第 3 次握手不带数据不占号（首数据仍 <code>seq=x+1</code>）；纯确认方自己 <code>seq</code> 停住不动；若捎带回复数据则推进自身 <code>seq</code>；看清谁主动发第一个 <code>FIN</code>，两 <code>FIN</code> 各占 1 号”；<br>
  2. <b>求段长 / 乱序确认 / 窗口移动</b>：段长 = <code>后段seq - 前段seq</code>；乱序 <code>ack</code> 停在缺口；旧 ACK 忽略；<br>
  3. <b>求 ARQ 窗口上限 / 吞吐量</b>：先辨 GBN(<code>2^n-1</code>) 还是 SR(<code>2^(n-1)</code>)；算吞吐量必先 <code>字节×8</code> 且 <code>单程×2=RTT</code>。
</div>
""",
        "warmups": [
            {"q": "A 初始序号 <code>ISN=100</code>，B 初始序号 <code>ISN=200</code>，三次握手后（第 3 次不带数据），A 发送第 1 个数据报文段的 <code>seq</code> 是 <code>101</code> 还是 <code>102</code>？", "a": "是 <b><code>101</code></b>！第 1 次握手的 <code>SYN</code> 占掉 100，第 3 次纯 <code>ACK</code> 不占序号，所以第 1 段数据仍从 <code>101</code> 开始。"},
            {"q": "用 <b>3 比特</b>对分组编号时，GBN 与 SR 的最大发送窗口分别是多少？", "a": "GBN 为 <code>2³ - 1 = <b>7</b></code>（<code>W_R=1</code>）；SR 为 <code>2^(3-1) = <b>4</b></code>（<code>W_T = W_R = 4</code>）。"},
            {"q": "发送窗口左沿当前 <code>SND.UNA = 1001</code>，此时突然收到一个迟到的旧确认 <code>ack = 900</code>，左沿会退回 900 吗？", "a": "<b>绝对不会！</b>窗口左沿只能单调右移，<code>900 &lt; 1001</code> 为过时确认，直接忽略，左沿保持 <code>1001</code>。"}
        ],
        "signals": [
            "要求画出 TCP 三次握手建立连接、传送若干字节数据（含双向捎带）、四次挥手释放连接的工作示意图，并标出 SYN/ACK/FIN/seq/ack。",
            "给出连续两个 TCP 报文段的序号（或确认号），求每段数据长度、乱序累计确认号，或追踪滑动窗口左沿/右沿变化。",
            "给出编号位数 n 求 GBN / SR 最大发送窗口与接收窗口；或给窗口大小与 RTT/单程时延求最大吞吐量与信道利用率。"
        ],
        "conditions": [
            "纯 ACK 不消耗序号；SYN=1 和 FIN=1 即使不带数据也各消耗 1 个序号。",
            "GBN: W_R=1, W_T ≤ 2^n - 1；SR: W_T = W_R ≤ 2^(n-1)。",
            "窗口吞吐量公式：吞吐量 ≤ (窗口字节数 × 8) / RTT；RTT = 2 × 单程传播时延。"
        ],
        "steps": [
            "① 三次握手定起点：SYN(x) → SYN+ACK(y, x+1) → ACK(x+1, y+1，不带数据不占号)。",
            "② 数据阶段盯紧双向 seq/ack：发 L 字节推进己方 seq+L，纯确认不推进己方 seq；乱序 ack 停在缺口。",
            "③ 四次挥手辨主动方：主动方发 FIN(u) → 被动方 ACK(u+1) → 被动方 FIN(w) → 主动方 ACK(w+1) 等 2MSL。",
            "④ 窗口区间 [SND.UNA, SND.UNA+rwnd-1] 遇旧 ACK 不回退；吞吐量必乘 8 且核对单程/往返。"
        ],
        "pitfalls": [
            "第三次纯 ACK 握手误算占 1 号，导致首数据段错写成 x+2。",
            "以为每发一次 ACK 自身 seq 就要 +1（纯 ACK 不占序号！）。",
            "四次挥手忽略由服务器 B 主动关闭的方向变化，或忘给 FIN 加 1 号。",
            "吞吐量计算漏把字节 ×8 或把单程传播时延当 RTT 没 ×2。"
        ],
        "train": [
            {
                "qid": "P4-1",
                "source": "资料原题 + 双向捎带/反向关闭拓展 [S9 教材5-41 / S7 作业4]",
                "ans_type": "资料参考答案 + 自行推导核验",
                "stem": "（1）用 TCP 传送 <code>512 B</code> 数据，窗口与每次最大数据段长均为 <code>100 B</code>，A、B 初始序号分别为 <code>100</code> 和 <code>200</code>（B 不发业务数据，由 A 主动关闭），写出建立—传送—释放全过程各段标志位与 <code>seq/ack</code>。<br>（2）【双向捎带与对端主动关闭演练】若在另一连接中，握手后（A 下一号 <code>101</code>、B 下一号 <code>201</code>），A 发 <code>80 B</code> 给 B，B 在确认中<b>捎带回复 <code>40 B</code></b> 给 A，A 确认后由 <b>B 主动发起</b>四次挥手，写出这 6 个报文段的 <code>SYN/ACK/FIN/seq/ack</code>。",
                "svg": svg_tcp_ladder([
                    ("R", "① 建立: SYN=1, seq=100", "#2563eb"),
                    ("L", "② 建立: SYN=1, ACK=1, seq=200, ack=101", "#059669"),
                    ("R", "③ 建立: ACK=1, seq=101, ack=201 (不占号)", "#2563eb"),
                    ("R", "④ 数据1: seq=101, len=100B (101~200)", "#1d4ed8"),
                    ("L", "⑤ 确认1: ACK=1, seq=201, ack=201", "#059669"),
                    ("R", "⑥~⑨ 数据2~5: seq=201/301/401/501 (逐段确认至601)", "#1d4ed8"),
                    ("R", "⑩ 数据6(末段): seq=601, len=12B (601~612)", "#1d4ed8"),
                    ("L", "⑪ 确认6: ACK=1, seq=201, ack=613", "#059669"),
                    ("R", "⑫ 释放1: FIN=1, ACK=1, seq=613, ack=201", "#dc2626"),
                    ("L", "⑬ 释放2: ACK=1, seq=201, ack=614", "#059669"),
                    ("L", "⑭ 释放3: FIN=1, ACK=1, seq=201, ack=614", "#dc2626"),
                    ("R", "⑮ 释放4: ACK=1, seq=614, ack=202 (等2MSL)", "#2563eb"),
                ], "P4-1(1)：TCP 512 B 建立—传送—释放完整时序"),
                "reading_table": [
                    ["ISN_A = 100, ISN_B = 200", "SYN 各占 1 号，第 3 次纯 ACK 占 0 号", "首数据起点 A=101, B=201", "纯确认方 B 自身 seq 始终停在 201"],
                    ["数据 512 B，每段最多 100 B", "512 = 5×100 + 12（共 6 段）", "字节号 101 ~ 612", "末段确认号 ack = 101 + 512 = 613"],
                    ["第(2)问：B 捎带 40 B 且 B 主动关闭", "B 发 40 B 占 201~240", "B 后续 FIN 从 seq=241 发出！", "演练对端发数据与反向四次挥手"]
                ],
                "walkthrough": [
                    {
                        "title": "第 1 步（解第1问）：三次握手确定双方数据起点 101 与 201",
                        "body": "• 握手1（A→B）：<code>SYN=1, seq=100</code>（消耗 100）；<br>• 握手2（B→A）：<code>SYN=1, ACK=1, seq=200, ack=101</code>（消耗 200）；<br>• 握手3（A→B）：<code>ACK=1, seq=101, ack=201</code>（不带数据不占号，故 A 第 1 段数据仍从 <code>101</code> 开始！）。"
                    },
                    {
                        "title": "第 2 步（解第1问）：切分 512 B 为 6 段传送，再由 A 主动四次挥手",
                        "body": "• 数据 1~5（A→B）：<code>seq = 101, 201, 301, 401, 501</code>（各 100 B），B 回 <code>ACK=1, seq=201</code>，<code>ack = 201, 301, 401, 501, 601</code>；<br>• 数据 6（A→B）：<code>seq=601</code>（12 B，覆盖 601~612），B 回 <code>ACK=1, seq=201, ack=613</code>；<br>• 挥手 1（A→B）：<code>FIN=1, ACK=1, seq=613, ack=201</code>（占 613）；<br>• 挥手 2（B→A）：<code>ACK=1, seq=201, ack=614</code>；<br>• 挥手 3（B→A）：<code>FIN=1, ACK=1, seq=201, ack=614</code>（占 201）；<br>• 挥手 4（A→B）：<code>ACK=1, seq=614, ack=202</code>（A 进入 TIME-WAIT 等 2MSL）。"
                    },
                    {
                        "title": "第 3 步（解第2问）：演练双向捎带数据与服务器 B 主动发起四次挥手",
                        "body": "• 段 1（A→B 发 80 B）：<code>ACK=1, seq=101, ack=201</code>（占 101~180 → A 下号 181）；<br>• 段 2（B→A 捎带 40 B）：<code>ACK=1, seq=201, ack=181</code>（B 确认 A 到 181，同时发出 201~240 → B 下号 <b>241</b>！）；<br>• 段 3（A→B 纯确认）：<code>ACK=1, seq=181, ack=241</code>（不占号，A 仍 181）；<br>• 挥手 1（<b>B→A 主动发 FIN</b>）：<code>FIN=1, ACK=1, seq=241, ack=181</code>（B 的 FIN 占 241）；<br>• 挥手 2（A→B 确认）：<code>ACK=1, seq=181, ack=242</code>（纯 ACK 不占号）；<br>• 挥手 3（A→B 发 FIN）：<code>FIN=1, ACK=1, seq=181, ack=242</code>（A 的 FIN 占 181）；<br>• 挥手 4（B→A 最终确认）：<code>ACK=1, seq=242, ack=182</code>（B 进入 TIME-WAIT）。"
                    }
                ],
                "answer": "（1）建立—传送—释放完整字段见上方 SVG 与第 1–2 步（握手 3 段 + 数据/确认 12 段 + 挥手 4 段，末数据 ack=613，挥手终确认 seq=614, ack=202）。<br>（2）双向捎带与 B 主动关闭共 7 段（3 段数据/确认 + 4 段标准四次挥手）：<table class='ans-tbl'><tr><th>方向与阶段</th><th>标志位</th><th>seq</th><th>ack</th></tr><tr><td>A→B (80 B)</td><td>ACK=1</td><td>101</td><td>201</td></tr><tr><td>B→A (捎带40 B)</td><td>ACK=1</td><td>201</td><td>181</td></tr><tr><td>A→B (纯确认)</td><td>ACK=1</td><td>181</td><td>241</td></tr><tr><td>B→A (挥手1)</td><td>FIN=1, ACK=1</td><td>241</td><td>181</td></tr><tr><td>A→B (挥手2)</td><td>ACK=1</td><td>181</td><td>242</td></tr><tr><td>A→B (挥手3)</td><td>FIN=1, ACK=1</td><td>181</td><td>242</td></tr><tr><td>B→A (挥手4)</td><td>ACK=1</td><td>242</td><td>182</td></tr></table>",
                "rubric": [
                    "第（1）问三次握手第 3 段不占号、6 段数据终确认 ack=613、四次挥手两 FIN 各占 1 号（建议 3 分）",
                    "第（2）问 B 捎带 40 B 后自身序号推进至 241（建议 1.5 分）",
                    "第（2）问 B 主动发起四次挥手方向与终确认 seq=242, ack=182 全对（建议 1.5 分）"
                ],
                "pitfall": "第（2）问 B 捎带发了 40 B 后，B 自己发 FIN 时的 seq 已推进到 241，绝不能还写 201！"
            },
            {
                "qid": "P4-2",
                "source": "资料原题组合 [S9 教材5-23 + 5-59 滑动窗口与旧ACK演练]",
                "ans_type": "资料参考答案（已核验）",
                "stem": "（1）主机 A 向 B 连续发送两段 TCP，序号分别为 <code>70</code> 和 <code>100</code>：① 第一段携带多少字节数据？② B 收到第一段后回复的确认号是多少？③ 若 B 收到第二段后回复 <code>ack=180</code>，第二段有多少字节？④ 若第一段丢失、第二段到达 B，B 回复的确认号是多少？<br>（2）【滑动窗口与迟到旧 ACK】某 TCP 发送方接收窗口固定为 <code>1000 B</code>，初始 <code>SND.UNA = 22001</code>，已发送至 <code>SND.NXT = 22601</code>。依次发生：① 收到新确认 <code>ack = 22401</code>；② 收到网络迟到的旧确认 <code>ack = 22201</code>。写出每次事件后发送窗口允许区间 <code>[左沿, 右沿]</code> 与尚可新发送的可用窗口区间。",
                "reading_table": [
                    ["连续两段 seq=70, 100；收到第二段 ack=180", "段长 = 后段seq - 前段seq", "第1段 100-70=30B；第2段 180-100=80B", "第1段丢失时累计确认停在 70"],
                    ["固定窗口 rwnd=1000 B", "允许区间 [UNA, UNA+1000-1]", "可用区间 [NXT, UNA+999]", "注意右边界闭区间要减 1！"],
                    ["先收 ack=22401，再收旧 ack=22201", "22401 > 22001 右移；22201 < 22401 忽略", "左沿单调不减", "专练迟到旧 ACK 陷阱"]
                ],
                "walkthrough": [
                    {
                        "title": "第 1 步（解第1问）：用减法求段长，用累计确认定乱序 ack",
                        "body": "• ① 第一段覆盖字节 <code>70 ~ 99</code>，长度 = <code>100 - 70 = <b>30 B</b></code>；<br>• ② 期望下一字节为 100 → <code>ack = <b>100</b></code>；<br>• ③ 第二段覆盖 <code>100 ~ 179</code>，长度 = <code>180 - 100 = <b>80 B</b></code>；<br>• ④ 第一段（70~99）丢失、第二段（100~179）先到，因为 70 处断档，累计确认必须停在缺口起点 → <code>ack = <b>70</b></code>。"
                    },
                    {
                        "title": "第 2 步（解第2问）：先定初始窗口，再逐个处理新 ACK 与迟到旧 ACK",
                        "body": "• <b>初始状态</b>：<code>SND.UNA = 22001</code>，<code>SND.NXT = 22601</code> → 允许区间 <code>[22001, 22001+1000-1] = [22001, 23000]</code>，可用窗口 <code>[22601, 23000]</code>（400 B）。<br>• <b>① 收到 <code>ack = 22401</code>（> 22001）</b>：左沿右移 400 至 <code>SND.UNA = <b>22401</b></code>，右沿同步右移至 <code>22401 + 999 = <b>23400</b></code>；<code>SND.NXT</code> 仍为 <code>22601</code> → 允许区间 <b><code>[22401, 23400]</code></b>，可用窗口 <b><code>[22601, 23400]</code></b>（800 B）。<br>• <b>② 收到迟到旧确认 <code>ack = 22201</code>（< 22401）</b>：发送窗口左沿严禁后退！直接丢弃忽略，所有指针不变：允许区间仍为 <b><code>[22401, 23400]</code></b>，可用窗口仍为 <b><code>[22601, 23400]</code></b>。"
                    }
                ],
                "answer": "（1）① <code>30 B</code>；② <code>ack = 100</code>；③ <code>80 B</code>；④ <code>ack = 70</code>。<br>（2）<table class='ans-tbl'><tr><th>事件后</th><th>SND.UNA</th><th>SND.NXT</th><th>发送窗口允许区间</th><th>可用窗口区间</th></tr><tr><td>初始</td><td>22001</td><td>22601</td><td>[22001, 23000]</td><td>[22601, 23000] (400B)</td></tr><tr><td>① 收到 ack=22401</td><td>22401</td><td>22601</td><td>[22401, 23400]</td><td>[22601, 23400] (800B)</td></tr><tr><td>② 收到旧 ack=22201</td><td>22401</td><td>22601</td><td>[22401, 23400]</td><td>[22601, 23400] (不变)</td></tr></table>",
                "rubric": [
                    "第（1）问 30 B、100、80 B、70 全部准确（建议 2.5 分）",
                    "第（2）问事件①准确前移至 [22401, 23400] 及可用区间 [22601, 23400]（建议 1.5 分）",
                    "第（2）问事件②明确忽略旧 ACK、左沿不回退（建议 1 分）"
                ],
                "pitfall": "右沿是闭区间 <code>UNA + W - 1</code>（22401 + 999 = 23400），不是 23401；旧 ACK 绝不能令窗口倒退！"
            },
            {
                "qid": "P4-3",
                "source": "资料原题 + SR与利用率拓展 [S9 教材5-19 & 5-30 / S7 作业4]",
                "ans_type": "资料参考答案 + 自行推导核验",
                "stem": "（1）采用 <code>n</code> 比特对分组编号：① 说明 GBN（连续 ARQ，<code>W_R = 1</code>）为何要求发送窗口 <code>W_T ≤ 2^n - 1</code>（以 <code>n=3</code> 举例）；② 若改为 <b>SR（选择重传）</b>协议，当 <code>n = 3</code> 时 <code>W_T</code> 与 <code>W_R</code> 最大各可取多少？<br>（2）在一条速率为 <code>100 Mbit/s</code> 的 TCP 链路上，最大接收窗口 <code>65535 B</code>，单程传播时延为 <code>10 ms</code>（忽略发送与确认时延，信道无差错），求该连接的最大吞吐量（Mbit/s）与信道利用率（%）。",
                "reading_table": [
                    ["n 比特编号：GBN vs SR", "总条件 W_T + W_R ≤ 2^n", "GBN: W_T≤2^n-1, W_R=1；SR: W_T=W_R≤2^(n-1)", "n=3 时 GBN=(7,1)，SR=(4,4)"],
                    ["接收窗口 65535 B", "必须 ×8 转比特", "65535 × 8 = 524,280 bit", "绝不能拿字节直接除时间"],
                    ["单程传播时延 10 ms，带宽 100 Mb/s", "RTT = 2 × 10 ms = 20 ms = 0.02 s", "Thr = 524280 / 0.02；利用率 = Thr / 100M", "单程必须 ×2 才是 RTT！"]
                ],
                "walkthrough": [
                    {
                        "title": "第 1 步（解第1问）：反例证 GBN 上限 2^n - 1，并对比 SR 上限 2^(n-1)",
                        "body": "• <b>GBN（n=3，序号 0~7，W_R=1）</b>：假设 <code>W_T = 8</code>，发完 0~7 且接收方全收到，此时接收方窗口滑完一圈重新期待<b>新 0 号</b>。若所有 ACK 全部丢失，发送方超时重传<b>旧 0 号</b>，接收方无法区分收到的 0 号是新分组还是旧重传！故须满足 <code>W_T + W_R ≤ 2^n ⇒ W_T ≤ 2^n - 1</code>（<code>n=3</code> 时最大为 <b>7</b>）。<br>• <b>SR（选择重传）</b>：接收方允许缓存失序分组，但接收窗口不宜大于发送窗口（<code>W_R ≤ W_T</code>）且同样须避免新旧窗口重叠 <code>W_T + W_R ≤ 2^n</code>，故最大取 <code>W_T,max = W_R,max = 2^(n-1)</code>；当 <code>n = 3</code> 时，<code>W_T = W_R = 2² = <b>4</b></code>！"
                    },
                    {
                        "title": "第 2 步（解第2问）：统一单位（字节×8、单程×2），求吞吐量与信道利用率",
                        "body": "• 窗口比特数 = <code>65535 B × 8 = 524,280 bit</code>；<br>• 往返时间 <code>RTT = 2 × 10 ms = 20 ms = 0.02 s</code>；<br>• 最大吞吐量 = <code>524,280 bit / 0.02 s = 26,214,000 bit/s = <b>26.214 Mbit/s</b></code>；<br>• 信道利用率 = <code>26.214 Mbit/s / 100 Mbit/s × 100% = <b>26.21%</b></code>。"
                    }
                ],
                "answer": "（1）① 为避免确认全丢时旧 0 号重传与新 0 号冲突，须满足 <code>W_T + W_R ≤ 2^n</code>，GBN 因 <code>W_R=1</code> 故 <code>W_T ≤ 2^n - 1</code>（n=3 时为 7）；② SR 协议满足 <code>W_T = W_R ≤ 2^(n-1)</code>，<code>n=3</code> 时 <code>W_T,max = W_R,max = <b>4</b></code>。<br>（2）<code>RTT = 20 ms = 0.02 s</code>，最大吞吐量 = <code>65535×8 / 0.02 = <b>26.214 Mbit/s</b></code>，信道利用率 = <b><code>26.21%</code></b>。",
                "rubric": [
                    "通过确认全丢/全到的 0 号冲突反例证出 GBN 上限 2^n-1（建议 1.5 分）",
                    "正确得出 n=3 时 SR 的 W_T=W_R=4（建议 1 分）",
                    "正确将单程 10ms×2=20ms、65535×8 转比特，算得 26.214 Mb/s 与利用率 26.21%（建议 2.5 分）"
                ],
                "pitfall": "若把单程 10 ms 直接当 RTT 代入，会错算成两倍的 52.428 Mbit/s；做题务必圈出“单程”还是“往返(RTT)”！"
            }
        ],
        "test": [
            {
                "qid": "T4-1",
                "source": "改编题 [基于 S9 教材5-41 & S1 第5章双向捎带与反向关闭变式]",
                "ans_type": "自行推导并逐段核验",
                "stem": "客户端 A（初始序号 <code>ISN=300</code>）与服务器 B（初始序号 <code>ISN=500</code>）进行 TCP 通信：<br>① A 主动发起三次握手建立连接（第三次握手不带数据）；<br>② 建连后，A 先向 B 发送第 1 段数据（长 <code>120 B</code>），B 收到后在确认报文中<b>捎带发送 <code>50 B</code></b> 回复数据给 A；<br>③ A 收到 B 的回复后，发送第 2 段数据（长 <code>180 B</code>）并确认 B 的 50 B 数据，B 收到后回纯确认；<br>④ 随后由<b>服务器 B 主动发起</b>四次挥手释放连接（A 收到 B 的 FIN 后先回 ACK，再立即发自己的 FIN）。<br>请按顺序列出全部 11 个报文段的传输方向及 <code>SYN、ACK、FIN、seq、ack</code> 字段值。",
                "answer": "<table class='ans-tbl'><tr><th>序号</th><th>阶段与方向</th><th>标志位</th><th>seq</th><th>ack</th><th>说明</th></tr><tr><td>1</td><td>握手1 A→B</td><td>SYN=1</td><td>300</td><td>—</td><td>SYN占1号</td></tr><tr><td>2</td><td>握手2 B→A</td><td>SYN=1, ACK=1</td><td>500</td><td>301</td><td>SYN占1号</td></tr><tr><td>3</td><td>握手3 A→B</td><td>ACK=1</td><td>301</td><td>501</td><td>纯ACK不占号</td></tr><tr><td>4</td><td>数据1 A→B</td><td>ACK=1</td><td>301</td><td>501</td><td>120 B (301~420)</td></tr><tr><td>5</td><td>捎带回 B→A</td><td>ACK=1</td><td>501</td><td>421</td><td>50 B (501~550)</td></tr><tr><td>6</td><td>数据2 A→B</td><td>ACK=1</td><td>421</td><td>551</td><td>180 B (421~600)</td></tr><tr><td>7</td><td>纯确认 B→A</td><td>ACK=1</td><td>551</td><td>601</td><td>不占号</td></tr><tr><td>8</td><td>挥手1 B→A</td><td>FIN=1, ACK=1</td><td>551</td><td>601</td><td>B主动关闭，FIN占1号</td></tr><tr><td>9</td><td>挥手2 A→B</td><td>ACK=1</td><td>601</td><td>552</td><td>纯ACK不占号</td></tr><tr><td>10</td><td>挥手3 A→B</td><td>FIN=1, ACK=1</td><td>601</td><td>552</td><td>FIN占1号</td></tr><tr><td>11</td><td>挥手4 B→A</td><td>ACK=1</td><td>552</td><td>602</td><td>B进入TIME-WAIT</td></tr></table>",
                "steps": [
                    "三次握手后 A 下一序号为 301，B 下一序号为 501。",
                    "A 发 120 B（301~420）→ B 确认 ack=421 并用 seq=501 发 50 B（501~550）。",
                    "A 用 seq=421 发 180 B（421~600）并确认 ack=551 → B 回 ack=601, seq=551。",
                    "B 主动发 FIN（seq=551, ack=601）→ A 回 ACK（seq=601, ack=552）→ A 发 FIN（seq=601, ack=552）→ B 回 ACK（seq=552, ack=602）。"
                ],
                "rubric": [
                    "三次握手字段准确（建议 1.5 分）",
                    "双向捎带数据阶段 seq/ack 严密衔接（421/551/601）（建议 2 分）",
                    "B 主动发起四次挥手方向与 FIN 占号计算（552/602）准确（建议 2.5 分）"
                ],
                "pitfall": "服务器 B 主动关闭时，容易习惯性按 A 主动关闭去画；同时注意 B 在步骤 5 发送了 50 B 数据，故 B 的后续序号推进到了 551！"
            },
            {
                "qid": "T4-2",
                "source": "资料原题 [S9 教材5-61 精简独立版]",
                "ans_type": "资料参考答案（已核验）",
                "stem": "主机 A 给 B 发送 <code>3 KB (3072 B)</code> 数据，连接建立后初始数据序号为 <code>0</code>（不另计 SYN），B 通告的接收窗口恒为 <code>2 KB (2048 B)</code>。按以下 6 个顺序事件，写出每次事件后 A 的发送窗口左沿 <code>SND.UNA</code>、下一待发序号 <code>SND.NXT</code>、发送窗口允许区间以及尚可新发送的可用窗口区间：<br>（1）A 发送 <code>1024 B</code>；（2）A 再发 <code>1024 B</code> 用满窗口；（3）A 收到对第 <code>1000</code> 号字节的确认（即 <code>ack=1001</code>）；（4）A 再发 <code>850 B</code>；（5）A 收到一个网络迟到的旧确认 <code>ack=900</code>；（6）A 收到 <code>ack=2048</code> 并立即发完剩余全部数据。",
                "answer": "<table class='ans-tbl'><tr><th>事件后</th><th>SND.UNA</th><th>SND.NXT</th><th>发送窗口允许区间</th><th>可用窗口（尚可新发）</th></tr><tr><td>(1) 发 1024 B</td><td>0</td><td>1024</td><td>[0, 2047]</td><td>[1024, 2047]（剩1024B）</td></tr><tr><td>(2) 再发 1024 B</td><td>0</td><td>2048</td><td>[0, 2047]</td><td>空（0 B）</td></tr><tr><td>(3) 收到 ack=1001</td><td>1001</td><td>2048</td><td>[1001, 3048]</td><td>[2048, 3048]（剩1001B）</td></tr><tr><td>(4) 再发 850 B</td><td>1001</td><td>2898</td><td>[1001, 3048]</td><td>[2898, 3048]（剩151B）</td></tr><tr><td>(5) 收到旧 ack=900</td><td>1001</td><td>2898</td><td>[1001, 3048]</td><td>[2898, 3048]（不变！）</td></tr><tr><td>(6) ack=2048并发完剩174B</td><td>2048</td><td>3072</td><td>[2048, 4095]</td><td>[3072, 4095]（数据已发完）</td></tr></table>",
                "steps": [
                    "发送窗口范围恒为 [SND.UNA, SND.UNA + 2048 - 1]，可用窗口为 [SND.NXT, SND.UNA + 2047]。",
                    "事件(3) ack=1001 使左沿前移至 1001，右沿同步移至 1001+2047=3048；事件(4) 发 850 B 使 SND.NXT = 2048+850 = 2898。",
                    "事件(5) 迟到旧确认 900 < 1001，发送窗口左沿严禁后退，所有指针保持不变。",
                    "事件(6) 收到 ack=2048 左沿移至 2048，总数据 3072 B 剩余 3072-2898=174 B 全部发完，SND.NXT=3072。"
                ],
                "rubric": [
                    "事件(1)~(4)各指针与区间计算准确（建议 2.5 分）",
                    "事件(5)正确判断旧 ACK 不回退窗口（建议 1 分）",
                    "事件(6)算出剩余 174 B、SND.NXT=3072 及窗口 [2048, 4095]（建议 1.5 分）"
                ],
                "pitfall": "事件(5)中把 SND.UNA 退回 900 是经典错误；另外注意右边界是 UNA + 2048 - 1（闭区间）而非 UNA + 2048。"
            },
            {
                "qid": "T4-3",
                "source": "改编题 [基于 S9 教材5-19 & 5-24/5-30 组合]",
                "ans_type": "自行推导并 Python 核验",
                "stem": "（1）某数据链路/运输层可靠传输协议使用 <b>4 比特</b>对分组进行编号。若分别采用 <b>GBN（后退 N 帧）</b> 与 <b>SR（选择重传）</b> 协议，试分别写出发送窗口 <code>W_T</code> 与接收窗口 <code>W_R</code> 允许取到的最大值。<br>（2）一条 TCP 链路的带宽为 <code>10 Mbit/s</code>，单程传播时延为 <code>25 ms</code>。若接收窗口恒定为 <code>32768 B</code>（32 KiB），忽略发送时延与确认帧传输时间且信道无差错，求最大吞吐量与信道利用率。",
                "answer": "（1）4 比特编号空间大小 <code>2⁴ = 16</code>：<br>• <b>GBN</b>：<code>W_R = 1</code>，<code>W_T,max = 2⁴ - 1 = <b>15</b></code>；<br>• <b>SR</b>：满足 <code>W_T + W_R ≤ 16</code> 且 <code>W_R ≤ W_T</code>，最大取 <code>W_T,max = W_R,max = 2³ = <b>8</b></code>。<br>（2）往返时延 <code>RTT = 2 × 25 ms = 50 ms = 0.05 s</code>；<br>• 最大吞吐量 = <code>(32768 × 8 bit) / 0.05 s = 262,144 / 0.05 = 5,242,880 bit/s = <b>5.24288 Mbit/s</b></code>（约 5.24 Mbit/s）；<br>• 信道利用率 = <code>5.24288 / 10 × 100% = <b>52.43%</b></code>。",
                "steps": [
                    "区分 GBN（W_R=1, W_T≤2^n-1=15）与 SR（W_T=W_R≤2^(n-1)=8）。",
                    "由单程 25 ms 得 RTT = 50 ms = 0.05 s。",
                    "吞吐量 = 32768×8 / 0.05 = 5.24288 Mbit/s，除以 10 Mbit/s 得利用率 52.43%。"
                ],
                "rubric": [
                    "GBN (15, 1) 与 SR (8, 8) 全部准确（建议 2 分）",
                    "正确乘 2 得 RTT=50 ms 并乘 8 转比特，求得 5.24288 Mbit/s（建议 2 分）",
                    "正确求得信道利用率 52.43%（建议 1 分）"
                ],
                "pitfall": "忘了把单程 25 ms 乘 2 变成 RTT=50 ms，会导致算出的吞吐量大于带宽 10 Mbit/s！"
            }
        ]
    },

    # ===================== 题型 15（黑字客观保底，零基础第 1 站） =====================
    {
        "rank": 15,
        "learn_order": 1,
        "learn_stage": "阶段一 · 物理层与基础概念打底",
        "id": "T15",
        "is_red": False,
        "s15_ref": "第1–5章黑字高频全覆盖",
        "draw_tag": "",
        "title": "给定网络协议机制、PDU/SDU、T1/E1、协议字段值、熟知端口、多播 MAC 与缩略词，完成综合客观辨析",
        "chapter": "第 1–5 章综合",
        "rank_reason": "【全卷客观保底 ~34 分（黑字全覆盖）】S15 标黑的客观/填空/名解考点总仓，覆盖 2017-2018 卷约 34 分小题；排于 14 类红字大题之后但稳居零基础学习第 1 站！（跨路由 ARP 已独立升格为 No.10 红字大题）",
        "concept_lesson": """
<p><strong>零基础 3 分钟建立全书五层地图（所有后续题型的总基座）：</strong>计算机网络像寄国际快递一样分 5 层流水线：<b>协议是水平的</b>（对等层对话，含<b>语法、语义、同步</b>三要素），<b>服务是垂直的</b>（下层通过逻辑接口 <b>SAP 服务访问点</b>向上层提供服务）；<b>PDU（协议数据单元）</b>是对等层之间传送的数据单位，<b>SDU（服务数据单元）</b>是同一系统相邻两层之间交换的数据单位（多 SDU 可合并成 1 PDU，1 SDU 也可拆为多 PDU）。</p>
<table class="ans-tbl">
  <tr><th>五层模型</th><th>数据单元(PDU)</th><th>核心设备</th><th>必背代表协议、参数与 S15 黑字高频点</th></tr>
  <tr><td><b>5. 应用层</b></td><td>报文</td><td>主机进程</td><td>HTTP(80/TCP)、HTTPS(443/TCP)、FTP(21控制/20数据,TCP)、TELNET(23/TCP)、SMTP(发邮件,25/TCP)、POP3(收邮件,110/TCP)、DNS(53/UDP主)、TFTP(69/UDP)、SNMP(161/UDP)。</td></tr>
  <tr><td><b>4. 运输层</b></td><td>TCP报文段 / UDP数据报</td><td>端系统（端口）</td><td><b>Socket = (IP : 端口)</b>；UDP 首部 <b>8 B</b>（源口/目的口/总长/检验和各 2 B），检验和覆盖 <b>12 B 伪首部 + UDP首部 + 数据</b>；停等/GBN/SR 窗口上限。</td></tr>
  <tr><td><b>3. 网络层</b></td><td>IP 数据报 / 分组</td><td>路由器</td><td>IP 首部 20~60B（4B 倍数不足添 <b>0</b>，仅校首部）；<b>协议字段值</b>：<code>1=ICMP, 2=IGMP, 6=TCP, 17=UDP, 89=OSPF</code>；ICMP（封于 IP；<code>ping</code> 询问、<code>tracert</code> TTL+时间超过）；多播 MAC 映射。</td></tr>
  <tr><td><b>2. 数据链路层</b></td><td>帧</td><td>网桥、交换机、VLAN</td><td>三基本问题：<b>封装成帧、透明传输、差错检测</b>；以太网 MAC 帧长 <b>64~1518 B</b>（数据 <b>46~1500 B</b>，MAC 48 bit）；半双工<b>吉比特以太网</b>用<b>载波延伸（512 B）</b>与<b>分组突发（1500 B）</b>，全双工不用。</td></tr>
  <tr><td><b>1. 物理层</b></td><td>比特流</td><td>中继器、集线器</td><td>机械/电气/功能/过程四特性；PCM = <b>采样→量化→编码</b>（话音 8kHz×8bit=64kb/s）；<b>T1（北美 24 路 = 1.544 Mb/s）</b>与 <b>E1（欧洲/中国 30 路 = 2.048 Mb/s）</b>；单模优于多模光纤。</td></tr>
</table>
<div class="decision-box">
  <strong>⭐ 老师锁定必背 15 个概念默写清单（中英文全称，名词解释必考范围）：</strong><br>
  <b>① 核心协议(4)</b>：<code>MAC</code>(Medium Access Control 媒体接入控制)、<code>IP</code>(Internet Protocol 网际协议)、<code>UDP</code>(User Datagram Protocol 用户数据报协议)、<code>TCP</code>(Transmission Control Protocol 传输控制协议)；<br>
  <b>② 网络层辅助(3)</b>：<code>ICMP</code>(Internet Control Message Protocol 网际控制报文协议)、<code>IGMP</code>(Internet Group Management Protocol 网际组管理协议)、<code>ARP</code>(Address Resolution Protocol 地址解析协议)；<br>
  <b>③ 接入与复用(2)</b>：<code>CDMA</code>(Code Division Multiple Access 码分多址)、<code>CSMA/CD</code>(Carrier Sense Multiple Access with Collision Detection 载波监听多点接入/碰撞检测)；<br>
  <b>④ 路由协议(3)</b>：<code>RIP</code>(Routing Information Protocol 路由信息协议)、<code>OSPF</code>(Open Shortest Path First 开放最短路径优先)、<code>BGP</code>(Border Gateway Protocol 边界网关协议)；<br>
  <b>⑤ 编址与应用(3)</b>：<code>CIDR</code>(Classless Inter-Domain Routing 无分类域间路由选择)、<code>DNS</code>(Domain Name System 域名系统)、<code>HTTP</code>(HyperText Transfer Protocol 超文本传送协议)。
</div>
<div class="decision-box">
  <strong>两项速算模板（零基础必记）：</strong><br>
  • <b>IP 多播 → 以太网多播 MAC</b>：D 类 IP(224~239) 取低 23 位接在 <code>01-00-5E</code> 后 → 第 2 字节<b>若 ≥128 则减 128</b>再转 2 位十六进制（必在 <code>00~7F</code>），第 3、4 字节直转 2 位十六进制；丢弃中间 5 位故 <code>2⁵ = 32</code> 个多播 IP 对应同一个多播 MAC！<br>
  • <b>十六进制转十进制</b>：每 2 字节（4 位十六进制 <code>H₃H₂H₁H₀</code>）= <code>H₃×4096 + H₂×256 + H₁×16 + H₀</code>；UDP 数据长 = <code>UDP 总长 - 8</code>！
</div>
""",
        "warmups": [
            {"q": "IP 地址 <code>224.130.16.10</code> 映射为多播 MAC 时，第 4 字节（对应 130）应写成十六进制 <code>82</code> 还是 <code>02</code>？", "a": "<b><code>02</code></b>！多播 MAC 第 4 字节最高位强制为 0（须 <code>130 - 128 = 2 = 0x02</code>），绝不能大于 <code>7F</code>。"},
            {"q": "我国数字传输系统采用 T1 还是 E1 标准？其速率是多少？IP 数据报首部“协议字段”为 <code>1、6、17、89</code> 分别代表什么协议？", "a": "我国采用欧洲 <b>E1（30 路，2.048 Mbit/s）</b>（北美 T1 为 24 路 1.544 Mbit/s）；IP 协议字段值：<code>1=ICMP、6=TCP、17=UDP、89=OSPF</code>。"},
            {"q": "半双工吉比特以太网为维持 64 B 最短帧长和 100 m 缆长，引入哪两项机制？全双工方式下还使用吗？", "a": "引入<b>载波延伸（填充至 512 B）</b>和<b>分组突发（连发短帧至 1500 B）</b>；工作在<b>全双工</b>方式时无碰撞，<b>不使用</b>这两项机制！"}
        ],
        "signals": [
            "判断题、单选题、填空题、名词解释（写出英文全称和中文解释）。",
            "考查 PDU/SDU、协议三要素、分层好处、T1/E1、以太网 MAC 帧长范围、吉比特以太网（载波延伸/分组突发）、IP 首部协议字段值、ICMP(ping/tracert)、十六进制 UDP 首部解析、伪首部、Socket、熟知端口号。",
            "给出 D 类 IP 多播地址，要求换算对应的以太网多播 MAC 地址并构造同构 IP。"
        ],
        "conditions": [
            "协议水平（语法/语义/同步）、服务垂直（经 SAP）；对等层传 PDU，相邻层传 SDU。",
            "T1 = 北美 24 路 1.544 Mb/s；E1 = 欧洲/中国 30 路 2.048 Mb/s；以太网 MAC 帧 64~1518 B；IP 协议号 1/2/6/17/89。",
            "D 类 IP 低 23 位映射到 01-00-5E-00-00-00 ~ 01-00-5E-7F-FF-FF，32 个多播 IP 对应 1 个多播 MAC；UDP 伪首部 12 B。"
        ],
        "steps": [
            "① 客观辨析先定层次（物理/链路/网络/运输/应用），专防“张冠李戴”与“0/1、收/发、T1/E1 颠倒”。",
            "② 多播 MAC：检查 224~239 → 前缀 01-00-5E → 第 2 字节清最高位(mod 128)转十六进制 → 第 3、4 字节直转十六进制。",
            "③ UDP 十六进制首部：按 4 位十六进制切为源端口/目的端口/总长度/检验和，逐个转十进制，数据长 = 总长 - 8。",
            "④ 速查表校验：协议字段 1/2/6/17/89、载波延伸 512B/分组突发 1500B（仅半双工）、MAC 帧 64~1518B。"
        ],
        "pitfalls": [
            "IP 首部填充域添 0（不是 1！）；发送邮件 SMTP、接收 POP3（别写反）。",
            "T1(1.544 Mb/s, 24路) 与 E1(2.048 Mb/s, 30路) 数值张冠李戴；误以为全双工吉比特以太网也要用载波延伸。",
            "多播 MAC 忘清第 2 字节最高位；十六进制 0x40=64 别当成 40；IP 协议字段值 6(TCP) 与 17(UDP) 混淆。",
            "缩写拼写：OSPF 尾词是 First（非 Fast），NAT 尾词是 Translation（非 Transaction）。"
        ],
        "train": [
            {
                "qid": "P15-1",
                "source": "资料原题 [S2 2017-2018卷 判断/填空/名词解释精选]",
                "ans_type": "资料原题 + 核验纠错（已修正 S3 存疑项）",
                "stem": "完成以下 2017-2018 真题高频客观题与必背概念默写组（上篇 8 词）：<br><b>【判断对错并说明理由】</b><br>（1）IP 协议是一种无连接、可靠的数据报传送服务协议。<br>（2）发送邮件通常使用 POP3 协议，而接收邮件通常使用 SMTP 协议。<br>（3）IP 数据报首部长度 20~60 B，必须是 4 B 整数倍，若不足由填充域添 1 补齐。<br>（4）单模光纤的性能优于多模光纤。<br>（5）传输层需要完成的三个基本任务是：封装成帧、透明传输、流量控制。<br><b>【填空与必背概念默写（15 词之上篇 8 词）】</b><br>（6）ICMP 协议属于 TCP/IP 协议族中的（　）层协议，ICMP 报文封装在（　）数据单元中传送。<br>（7）脉冲编码调制（PCM）的过程可分为（　）、（　）和编码。<br>（8）写出以下 8 个老师划定必背缩略词的英文全称和中文解释：<code>MAC</code>、<code>IP</code>、<code>UDP</code>、<code>TCP</code>、<code>ICMP</code>、<code>IGMP</code>、<code>ARP</code>、<code>CDMA</code>。",
                "reading_table": [
                    ["（1）~（5）判断题", "逐句查“层次/收发/0与1/可靠与不可靠”", "抓住被调包的关键词", "真题最常见的文字陷阱集合"],
                    ["（6）（7）填空题", "ICMP 层次与封装载体；PCM 三步", "网络层/IP数据报；采样/量化/编码", "注意 ICMP 封在 IP 里仍属网络层"],
                    ["（8）8 个必背概念默写", "MAC/IP/UDP/TCP/ICMP/IGMP/ARP/CDMA", "必须同时写英文全称 + 中文解释", "精准锁定老师划定 15 词前半（后半 7 词见测试集）"]
                ],
                "walkthrough": [
                    {
                        "title": "第 1 步：逐条揪出（1）~（5）判断题的“调包词”",
                        "body": "• （1）<b>×</b>：IP 提供无连接、尽最大努力交付的<b>不可靠</b>服务（可靠交付由运输层 TCP 负责）；<br>• （2）<b>×</b>：收发写反！<b>发送</b>用 SMTP，<b>接收</b>用 POP3；<br>• （3）<b>×</b>：填充域添 <b>0</b> 补齐，不是添 1；<br>• （4）<b>✓</b>：单模光纤无模间色散、衰减小、带宽高、适合长距离传输，性能优于多模光纤（纠正 S3 问号存疑）；<br>• （5）<b>×</b>：“封装成帧、透明传输、差错检测”是<b>数据链路层</b>的三个基本问题，不是传输层。"
                    },
                    {
                        "title": "第 2 步：核对（6）（7）填空与（8）8 个必背缩略词拼写",
                        "body": "• （6）<b>网络层</b>；<b>IP（IP 数据报）</b>；<br>• （7）<b>采样（抽样）</b>、<b>量化</b>；<br>• （8）<code>MAC</code> = Medium Access Control（媒体接入控制）；<code>IP</code> = Internet Protocol（网际协议）；<code>UDP</code> = User Datagram Protocol（用户数据报协议）；<code>TCP</code> = Transmission Control Protocol（传输控制协议）；<code>ICMP</code> = Internet Control Message Protocol（网际控制报文协议）；<code>IGMP</code> = Internet Group Management Protocol（网际组管理协议）；<code>ARP</code> = Address Resolution Protocol（地址解析协议）；<code>CDMA</code> = Code Division Multiple Access（码分多址）。"
                    }
                ],
                "answer": "（1）×（IP不可靠）；（2）×（SMTP发、POP3收）；（3）×（添0）；（4）✓；（5）×（链路层三基本问题）；<br>（6）网络层、IP 数据报；（7）采样（抽样）、量化；<br>（8）MAC: Medium Access Control（媒体接入控制）；IP: Internet Protocol（网际协议）；UDP: User Datagram Protocol（用户数据报协议）；TCP: Transmission Control Protocol（传输控制协议）；ICMP: Internet Control Message Protocol（网际控制报文协议）；IGMP: Internet Group Management Protocol（网际组管理协议）；ARP: Address Resolution Protocol（地址解析协议）；CDMA: Code Division Multiple Access（码分多址）。",
                "rubric": [
                    "（1）~（5）每判断对 1 题得 1 分（建议 5 分）",
                    "（6）~（7）每空 0.5 分（建议 2 分）",
                    "（8）8 个必背缩略词英文全称+中文解释每个 0.5 分（建议 4 分）"
                ],
                "pitfall": "缩写拼写最易写错：IGMP 的 Group Management、ICMP 的 Control Message、ARP 的 Resolution、CDMA 的 Division Multiple Access。"
            },
            {
                "qid": "P15-2",
                "source": "资料原题 [S7 作业4 熟知端口 + S8 PPT04 IP多播映射例题]",
                "ans_type": "资料参考答案（已 Python 核验）",
                "stem": "（1）写出 9 个常用协议的<b>熟知端口号</b>及运输层协议：<code>FTP（控制/数据）</code>、<code>TELNET</code>、<code>SMTP</code>、<code>DNS</code>、<code>TFTP</code>、<code>HTTP</code>、<code>POP3</code>、<code>SNMP</code>、<code>HTTPS</code>，并写出 <b>Socket</b> 组成。<br>（2）将 D 类 IP 多播地址 <code>224.128.64.32</code> 映射为以太网多播 MAC 地址，另写出 1 个映射到同一 MAC 的不同 D 类 IP，并说明为何 32 个 IP 对应 1 个多播 MAC。",
                "reading_table": [
                    ["9 个应用层熟知端口", "熟知端口范围 0~1023", "TCP: FTP(21/20),TELNET(23),SMTP(25),HTTP(80),POP3(110),HTTPS(443)", "UDP: DNS(53主),TFTP(69),SNMP(161)"],
                    ["多播 IP 224.128.64.32", "首字节 224 ∈ [224,239] 为 D 类", "固定前缀 01-00-5E + IP 低 23 位", "第 2 字节 128 必须清最高位！"]
                ],
                "walkthrough": [
                    {
                        "title": "第 1 步（解第1问）：按表核对 9 个端口、传输协议与 Socket 定义",
                        "body": "• TCP 组：<code>FTP(21控制/20数据)</code>、<code>TELNET(23)</code>、<code>SMTP(25)</code>、<code>HTTP(80)</code>、<code>POP3(110)</code>、<code>HTTPS(443)</code>；<br>• UDP 组：<code>DNS(53，以UDP为主)</code>、<code>TFTP(69)</code>、<code>SNMP(161)</code>；<br>• <code>Socket = (IP 地址 : 端口号)</code>，用于唯一标识某主机上的应用进程。"
                    },
                    {
                        "title": "第 2 步（解第2问）：逐字节算低 23 位并拼 01-00-5E",
                        "body": "• 第 2 字节 <code>128 = 10000000₂</code> → 清零最高位（<code>128 - 128 = 0</code>）→ <code>00000000₂ = <b>00</b>₁₆</code>；<br>• 第 3 字节 <code>64 = 4×16 + 0 = <b>40</b>₁₆</code>；<br>• 第 4 字节 <code>32 = 2×16 + 0 = <b>20</b>₁₆</code>；<br>👉 拼接得以太网多播 MAC：<b><code>01-00-5E-00-40-20</code></b>（核验：第 4 字节 <code>00 ≤ 7F</code> ✓）。"
                    },
                    {
                        "title": "第 3 步（解第2问）：构造同构 D 类 IP 并解释 32:1 映射原理",
                        "body": "D 类高 4 位 <code>1110</code> 固定，后 28 位中只有低 23 位进入 MAC，中间 <b>5 位</b>（第 1 字节低 4 位 + 第 2 字节最高 1 位）被丢弃，故 <code>2⁵ = <b>32</b></code> 个 IP 映射到同一 MAC。<br>只要改动被丢弃的 5 位中任意位（例如把第 2 字节最高位 1 改为 0，即 128→0；或把第 1 字节 224 改为 225），即得同构 IP：<b><code>224.0.64.32</code></b> 或 <b><code>225.128.64.32</code></b>。"
                    }
                ],
                "answer": "（1）FTP(21/20,TCP)、TELNET(23,TCP)、SMTP(25,TCP)、DNS(53,UDP主)、TFTP(69,UDP)、HTTP(80,TCP)、POP3(110,TCP)、SNMP(161,UDP)、HTTPS(443,TCP)；Socket = <code>(IP 地址 : 端口号)</code>。<br>（2）多播 MAC = <b><code>01-00-5E-00-40-20</code></b>；同构 D 类 IP 如 <code>224.0.64.32</code>（或 <code>225.128.64.32</code>）；因 D 类 28 位可变位中丢弃高 5 位仅映射低 23 位，故 <code>2⁵ = 32</code> 个多播 IP 对应同一个多播 MAC。",
                "rubric": [
                    "9 个熟知端口、TCP/UDP 归属与 Socket 定义准确（建议 2.5 分）",
                    "多播 MAC 01-00-5E-00-40-20 计算准确（建议 2 分）",
                    "构造合法同构 IP 并解释 2⁵=32 原因（建议 1.5 分）"
                ],
                "pitfall": "十进制转十六进制除以 16 取商和余数：64→0x40、32→0x20，切忌直接抄写成 64 和 32。"
            },
            {
                "qid": "P15-3",
                "source": "资料原题组合 + S15 黑字补齐 [S8 PPT01/02/03/04 & S9 教材5-10/5-14]",
                "ans_type": "资料参考答案 + 对照 PPT 逐项核验",
                "stem": "（1）【S15 黑字新增必背四连问】① 区分 <code>PDU</code> 与 <code>SDU</code>，并说出网络分层体系结构的 3 条主要好处；② 写出北美 <b>T1</b> 与欧洲/我国 <b>E1</b> 的话路数及速率；③ 半双工<b>吉比特以太网</b>的<b>载波延伸</b>与<b>分组突发</b>各如何工作、全双工时用不用？④ 写出 IPv4 首部<b>协议字段值</b> <code>1、2、6、17、89</code> 分别代表的上层协议。<br>（2）【ICMP 与 ping/tracert】写出 ICMP 两大类报文、<code>ping</code> 与 <code>tracert</code> 各自用到的报文/字段，以及 3 种以上不发 ICMP 差错报文的情况。<br>（3）【十六进制 UDP 首部解析与伪首部】截获一 UDP 首部十六进制为 <code>06 32 00 0D 00 1C E2 17</code>，求源端口、目的端口、UDP 总长度与数据长度，并写出 12 B UDP 伪首部包含的 5 个字段及检验和覆盖范围。",
                "reading_table": [
                    ["S15 新增黑字四连问", "PDU/SDU、T1/E1、载波延伸/分组突发、IP协议字段值", "1=ICMP,2=IGMP,6=TCP,17=UDP,89=OSPF", "全部为 S15 明确列出的高频小题"],
                    ["UDP 首部 0632 000D 001C E217", "每 2 B(4位十六进制) = 1 个字段", "源口 0x0632, 目的口 0x000D, 总长 0x001C", "数据长 = 总长 - 8"],
                    ["UDP 伪首部与检验和", "12 B 伪首部仅临时参与计算", "源IP(4)+目的IP(4)+0(1)+协议17(1)+UDP长(2)", "校验范围 = 伪首部 + UDP首部 + 数据"]
                ],
                "walkthrough": [
                    {
                        "title": "第 1 步（解第1问）：逐一核对 S15 四项新增黑字高频概念",
                        "body": "• ① <b>PDU（协议数据单元）</b>= 对等层之间传送的数据单位；<b>SDU（服务数据单元）</b>= 同一系统相邻两层经接口（SAP）交换的数据单位。分层好处：各层独立、灵活性好、结构上可分割开、易于实现和维护、能促进标准化工作。<br>• ② <b>T1</b> = 北美 24 路 PCM，速率 <b><code>1.544 Mbit/s</code></b>；<b>E1</b> = 欧洲及我国 30 路 PCM，速率 <b><code>2.048 Mbit/s</code></b>。<br>• ③ 半双工吉比特以太网为维持 64 B 最短帧与 100 m 缆长，采用<b>载波延伸</b>（不足 512 B 的短帧用特殊字符填充至争用期长度 <b>512 B</b>）与<b>分组突发</b>（连续发多短帧时仅首帧载波延伸，后续短帧紧接发送直至约 <b>1500 B</b>）；<b>全双工</b>下无碰撞，<b>均不使用</b>。<br>• ④ IPv4 首部协议字段：<code>1 = ICMP</code>、<code>2 = IGMP</code>、<code>6 = TCP</code>、<code>17 = UDP</code>、<code>89 = OSPF</code>。"
                    },
                    {
                        "title": "第 2 步（解第2问）：梳理 ICMP 分类、ping/tracert 与“不发差错”清单",
                        "body": "• 两大类：<b>差错报告报文</b>（终点不可达、时间超过、参数问题、改变路由/重定向）与<b>询问报文</b>（回送请求/回答、时间戳请求/回答）。<br>• <code>ping</code> 用回送请求/回答（询问报文）；<code>tracert</code> 将 IP 首部 <b>TTL 从 1 递增</b>发送探测包，沿途路由器 TTL 归 0 返回 ICMP <b>时间超过</b>，到达目的返回<b>终点不可达（端口不可达）</b>。<br>• 不发差错报文：① 对 ICMP 差错报文自身；② 首个分片之后的后续分片；③ 多播地址；④ <code>127.0.0.0</code>/<code>0.0.0.0</code> 特殊地址。"
                    },
                    {
                        "title": "第 3 步（解第3问）：逐字段将十六进制 UDP 首部转十进制，并写伪首部",
                        "body": "切分 <code>0632 | 000D | 001C | E217</code>：<br>• <b>源端口</b>：<code>0x0632 = 6×256 + 3×16 + 2 = 1536 + 48 + 2 = <b>1586</b></code>；<br>• <b>目的端口</b>：<code>0x000D = <b>13</b></code>（Daytime 协议）；<br>• <b>UDP 总长度</b>：<code>0x001C = 1×16 + 12 = <b>28 B</b></code>；<br>• <b>UDP 数据长度</b>：<code>28 - 8 = <b>20 B</b></code>（第 4 字段 <code>E217</code> 为检验和）。<br>• <b>12 B 伪首部 5 字段</b>：源 IP(4B)、目的 IP(4B)、全 0(1B)、协议号 <code>17</code>(1B)、UDP 总长度(2B)；UDP 检验和覆盖<b>伪首部 + UDP 首部 + UDP 数据</b>（区别于 IP 仅校验 IP 首部）。"
                    }
                ],
                "answer": "（1）① PDU 为对等层数据单位、SDU 为相邻层交换数据单位；分层好处：各层独立/灵活性好/结构可分割/易实现维护/促标准化；② T1=24路 <code>1.544 Mb/s</code>，E1=30路 <code>2.048 Mb/s</code>（我国采用 E1）；③ 载波延伸将不足 512 B 帧填至 512 B，分组突发将连续短帧连发至 1500 B（全双工均不用）；④ IP 协议字段：<code>1=ICMP, 2=IGMP, 6=TCP, 17=UDP, 89=OSPF</code>。<br>（2）ICMP 分差错报告（终点不可达/时间超过/参数问题/重定向）与询问（回送/时间戳）；<code>ping</code> 用回送请求/回答，<code>tracert</code> 用 TTL 递增 + 时间超过 + 终点不可达；对 ICMP 差错自身、后续分片、多播、127/0.0.0.0 不发差错报文。<br>（3）源端口 <b>1586</b>，目的端口 <b>13</b>，UDP 总长 <b>28 B</b>，数据长 <b>20 B</b>；12 B 伪首部含源 IP(4B)、目的 IP(4B)、0(1B)、协议号 17(1B)、UDP 长度(2B)，校验范围 = 伪首部 + UDP 首部 + UDP 数据。",
                "rubric": [
                    "PDU/SDU、T1/E1、载波延伸/分组突发与 IP 协议字段 1/2/6/17/89 准确（建议 2.5 分）",
                    "ICMP 分类、ping/tracert 机制与不发差错情形准确（建议 2 分）",
                    "十六进制 UDP 首部 1586/13/28B/20B 与伪首部 5 字段全对（建议 2 分）"
                ],
                "pitfall": "十六进制 <code>0x001C = 28 B</code> 是包含 8 B 首部的 UDP 总长度，求数据长度必须减 8 得 20 B；T1 与 E1 速率切忌写反！"
            }
        ],
        "test": [
            {
                "qid": "T15-1",
                "source": "改编题 [结合 S15 黑字新增点 & S8 PPT02/03/04 多播映射]",
                "ans_type": "自行推导并 Python 核验",
                "stem": "（1）把 IP 多播地址 <code>228.135.42.19</code> 映射为对应的以太网多播 MAC 地址，并写出另一个能映射到同一多播 MAC 的不同 D 类 IP 地址。<br>（2）【S15 黑字速查】填空与简答：① 我国采用的 PCM 数字传输标准是（　），速率为（　）Mbit/s；北美标准是（　），速率为（　）Mbit/s；② 以太网 V2 MAC 帧的总长度范围是（　）~（　）字节（对应数据字段 46~1500 B）；③ IPv4 数据报首部中，“协议”字段值为 <code>6</code>、<code>17</code>、<code>89</code> 分别表示数据部分封装的是什么协议？④ 半双工吉比特以太网中“载波延伸”将争用期扩展至多少字节？全双工工作方式下是否需要载波延伸和分组突发？",
                "answer": "（1）第 2 字节 <code>135 = 10000111₂</code>，清零最高位得 <code>00000111₂ = 7 = 07₁₆</code>；<code>42 = 2A₁₆</code>；<code>19 = 13₁₆</code>。故以太网多播 MAC 为 <b><code>01-00-5E-07-2A-13</code></b>。任意改动前 9 位中那 5 个被丢弃位即可得另一同构 IP，例如 <code>228.7.42.19</code> 或 <code>224.135.42.19</code>。<br>（2）① 我国采用 <b>E1</b>（<b>2.048</b> Mbit/s，30 路），北美采用 <b>T1</b>（<b>1.544</b> Mbit/s，24 路）；② 以太网 V2 MAC 帧长度范围为 <b>64 ~ 1518</b> 字节；③ <code>6 = TCP</code>、<code>17 = UDP</code>、<code>89 = OSPF</code>；④ 载波延伸将争用期扩展至 <b>512 字节</b>；全双工方式下无碰撞，<b>不需要</b>使用载波延伸和分组突发。",
                "steps": [
                    "135 - 128 = 7 → 0x07；42 = 2×16+10 → 0x2A；19 = 1×16+3 → 0x13，拼接 01-00-5E-07-2A-13。",
                    "核对 E1(2.048 Mb/s)/T1(1.544 Mb/s)、MAC 帧长 64~1518 B、IP 协议号 6/17/89 及吉比特以太网载波延伸 512 B（仅半双工）。"
                ],
                "rubric": [
                    "多播 MAC 01-00-5E-07-2A-13 计算准确并给出合法同构 IP（建议 2.5 分）",
                    "E1/T1 标准与速率、MAC 帧长 64~1518 B 准确（建议 1.5 分）",
                    "IP 协议字段 6/17/89 与载波延伸 512 B / 全双工不用全部准确（建议 2 分）"
                ],
                "pitfall": "把 135 错转成 87 没清最高位；或把 64~1518 B（含 18 B 首尾）与 46~1500 B（纯数据字段）混写！"
            },
            {
                "qid": "T15-2",
                "source": "改编题 [基于 S9 教材5-49 & S1 第4、5章]",
                "ans_type": "自行推导并 Python 核验",
                "stem": "（1）截获一个 UDP 用户数据报的首部十六进制内容为 <code>CB 84 00 35 00 1C 00 1C</code>，试求：源端口号、目的端口号、该报文最可能服务于哪个应用层协议、UDP 用户数据报总长度及所携带的数据长度（单位：字节）。<br>（2）简述 <code>ping</code> 与 <code>tracert</code>（traceroute）命令分别利用了哪些 ICMP 报文及 IP 首部字段。",
                "answer": "（1）每 2 字节对应 1 个字段：<br>• 源端口：<code>0xCB84 = 12×4096 + 11×256 + 8×16 + 4 = <b>52100</b></code>；<br>• 目的端口：<code>0x0035 = 3×16 + 5 = <b>53</b></code> → 对应 <b>DNS</b>（域名系统）服务器；<br>• UDP 总长度：<code>0x001C = 1×16 + 12 = <b>28 B</b></code>；<br>• 数据部分长度：<code>28 - 8 = <b>20 B</b></code>。<br>（2）<code>ping</code> 直接使用网络层 ICMP <b>回送请求</b>与<b>回送回答</b>询问报文测试连通性与 RTT；<code>tracert</code> 利用 IP 首部的 <b>TTL（生存时间）</b>字段从 1 逐次递增发送探测包（如非法高端口 UDP），沿途路由器将 TTL 减为 0 后丢弃并返回 ICMP <b>时间超过</b>差错报文，直至到达终点返回 ICMP <b>终点不可达（端口不可达）</b>报文，从而获知路径上所有路由器 IP。",
                "steps": [
                    "按 2B/2B/2B/2B 拆开首部：源端口 CB84、目的端口 0035、长度 001C、检验和 001C。",
                    "逐个由十六进制转十进制：52100、53（DNS）、28 B（数据 28-8=20 B）。",
                    "区分 ping（询问报文）与 tracert（TTL 递增 + 时间超过 + 终点不可达）。"
                ],
                "rubric": [
                    "源端口 52100、目的端口 53（DNS）准确（建议 2 分）",
                    "总长度 28 B、数据长度 20 B 准确（建议 1.5 分）",
                    "ping 与 tracert 涉及的 ICMP 报文及 TTL 机制描述准确（建议 2 分）"
                ],
                "pitfall": "误把第 3 个字段 001C（28 B）当成纯数据长度而忘记减去 8 B 首部；或把 0x35 错当十进制 35。"
            },
            {
                "qid": "T15-3",
                "source": "自拟题 [覆盖 S15 全5章黑字易混概念 + 15 个必背默写词下篇 7 词]",
                "ans_type": "自行推导并对照 S8/S11 核验",
                "stem": "<b>【一、判断对错并简述理由】</b><br>（1）在电路交换、报文交换和分组交换中，最适合突发式数据通信且能共享链路、流水线减小传输时延的是报文交换。<br>（2）在计算机网络体系结构中，协议是水平的，服务是垂直的；对等层交换的是 PDU，相邻层经接口交换的是 SDU。<br>（3）RIP 报文封装在 UDP 中，OSPF 直接封装在 IP 数据报中，BGP 报文封装在 TCP 中。<br>（4）IP 地址 <code>201.18.164.255</code> 到达某路由器时，该路由器会将其广播给 <code>201.18.0.0</code> 网络上的所有主机。<br>（5）IPv6 地址长度为 128 位，传统以太网 MAC 地址长度为 48 位。<br>（6）物理层接口的四大特性是机械特性、电气特性、功能特性和过程特性。<br><b>【二、写出下列 7 个老师划定必背概念的英文全称与中文含义（15 词之下篇）】</b><br><code>CSMA/CD</code>、<code>RIP</code>、<code>OSPF</code>、<code>BGP</code>、<code>CIDR</code>、<code>DNS</code>、<code>HTTP</code>。",
                "answer": "<b>一、判断</b>：（1）×（应为<b>分组交换</b>）；（2）✓；（3）✓；（4）×（201 为 C 类地址，该地址为 201.18.164.0 网段直接广播，且默认路由器不转发广播分组，更不会发给 201.18.0.0）；（5）✓；（6）✓。<br><b>二、必背概念默写（下篇 7 词）</b>：<br>• <code>CSMA/CD</code>：Carrier Sense Multiple Access with Collision Detection（载波监听多点接入/碰撞检测）<br>• <code>RIP</code>：Routing Information Protocol（路由信息协议）<br>• <code>OSPF</code>：Open Shortest Path First（开放最短路径优先）<br>• <code>BGP</code>：Border Gateway Protocol（边界网关协议）<br>• <code>CIDR</code>：Classless Inter-Domain Routing（无分类域间路由选择）<br>• <code>DNS</code>：Domain Name System（域名系统）<br>• <code>HTTP</code>：HyperText Transfer Protocol（超文本传送协议）",
                "steps": [
                    "核对三种交换、分层模型（水平协议/垂直服务、PDU/SDU）、路由协议承载层（RIP-UDP / OSPF-IP / BGP-TCP）、路由器隔离广播、物理层四特性。",
                    "准确拼写老师锁定 15 词下篇的 7 个缩略词英文全称与中文含义（与训练集上篇 8 词合起来 100% 覆盖全部 15 个必背默写词）。"
                ],
                "rubric": [
                    "6 道判断每题 0.5 分（建议 3 分）",
                    "7 个必背缩略词英文全称+中文每题 0.5 分（建议 3.5 分）"
                ],
                "pitfall": "注意 OSPF 最后一个词是 First（不是 Fast！）；CSMA/CD 不要漏掉中间的 with 和 Collision Detection；HTTP 的 Transfer 不要写成 Transport！"
            }
        ]
    },

    # ===================== 题型 5（原题型 6，红字大题前移） =====================
    {
        "rank": 5,
        "learn_order": 10,
        "learn_stage": "阶段二 · 链路层传输与局域网",
        "id": "T05",
        "is_red": True,
        "s15_ref": "第三章-6（红字大题）",
        "draw_tag": "chart",
        "title": "给定多站拓扑与帧发送序列，推演以太网交换机/透明网桥自学习转发表与转发/丢弃动作（含 VLAN 工作原理）",
        "chapter": "第 3 章 数据链路层",
        "rank_reason": "【红字大题 · 图表/拓扑】最新课堂划重点（S15）第三章-6 明确将“以太网交换机（VLAN）的工作原理”标红，2017-2018 卷图表大题 5 分 + 客观题 3 分 = 8 分，前移至 No.5。",
        "concept_lesson": """
<p><strong>零基础 3 分钟看懂透明网桥、交换机与 VLAN：</strong>透明网桥与多端口以太网交换机都工作在<b>数据链路层</b>，它们像“会自己记花名册的门卫”——每收到一个数据帧，严格执行<b>先登记源地址、再查目的地址</b>两步！</p>
<table class="ans-tbl">
  <tr><th>设备</th><th>工作层</th><th>冲突域隔离</th><th>广播域隔离</th><th>带宽与吞吐量特征</th></tr>
  <tr><td><b>集线器 (Hub)</b></td><td>物理层</td><td><b>× 不隔离</b>（整台=1个）</td><td><b>× 不隔离</b>（1个）</td><td>N 站共享总带宽 B（单站平均 B/N，最大总吞吐 = B）</td></tr>
  <tr><td><b>网桥 / 普通交换机</b></td><td>数据链路层</td><td><b>✓ 隔离</b>（每端口=1个）</td><td><b>× 不隔离</b>（全连=1个）</td><td>每端口独享带宽 B（全双工 N 口最大总吞吐 N×B，半双工 N/2×B）</td></tr>
  <tr><td><b>VLAN (802.1Q)</b></td><td>数据链路层</td><td><b>✓ 隔离</b>（每端口=1个）</td><td><b>✓ 隔离</b>（每VLAN=1个）</td><td>在交换机上逻辑划分广播域，阻断跨 VLAN 广播风暴</td></tr>
  <tr><td><b>路由器</b></td><td>网络层</td><td><b>✓ 隔离</b></td><td><b>✓ 隔离</b>（每端口=1个）</td><td>隔离广播与 ARP，按 IP 查路由表转发</td></tr>
</table>
<div class="decision-box">
  <strong>网桥/交换机自学习 3 步铁律（考场零失误）：</strong><br>
  1. <b>先看谁听见了帧</b>：总线网段上任意站发帧，连在该总线上的<b>所有网桥接口</b>都会收到（中间网段同时触发左桥口 2 与右桥口 1！）；<br>
  2. <b>登记【源 MAC → 入口号】</b>：永远只学源地址，绝不学目的地址！<br>
  3. <b>查【目的 MAC】三选一</b>：查不到 → <b>向除入口外的所有其他口转发（泛洪）</b>；查到且出口 ≠ 入口 → <b>定向转发</b>；查到且出口 == 入口 → <b>丢弃</b>（同网段拦截，另一侧网桥<b>收不到该帧</b>！）。
</div>
""",
        "warmups": [
            {"q": "主机 A（接端口 1）发帧给主机 D（接端口 4），此时交换表为空，交换机会把 <code>D → 4</code> 写进交换表吗？", "a": "<b>不会！</b>交换机只能从帧的<b>源地址</b>学习，此步只写入 <code>A → 1</code>，然后向端口 2、3、4…泛洪。"},
            {"q": "10 台主机接到 1 台 <code>100 Mbit/s</code> 交换机上，每台主机能得到的带宽是 <code>10 Mbit/s</code> 还是 <code>100 Mbit/s</code>？", "a": "<b><code>100 Mbit/s</code></b>！交换机每口独享带宽（接 100 Mbit/s <b>集线器</b>时每站平均才 10 Mbit/s；2017 卷判断第 5 题原考点）。"},
            {"q": "网桥/普通交换机可以有效阻止广播风暴吗？VLAN 工作在物理层还是数据链路层？", "a": "网桥/普通交换机<b>不能</b>隔离广播域，无法阻止广播风暴；<b>VLAN 工作在数据链路层</b>，用来逻辑隔离广播域！"}
        ],
        "signals": [
            "给出串联透明网桥（B1、B2）或多端口交换机拓扑图，按给定顺序发送多帧（如 H1→H5），要求填写每一步的转发表与动作（登记、转发、丢弃、未收到）。",
            "对比集线器、交换机、VLAN、路由器对冲突域和广播域的隔离能力，或计算各站带宽与系统最大总吞吐量。"
        ],
        "conditions": [
            "自学习铁律：先登记 (源MAC, 入口号)，再查目的 MAC（未知泛洪、异口单播、同口丢弃）。",
            "串联网桥阻断：某帧若在 B1 被丢弃，另一侧 B2 收不到该帧；但若 B1 将帧转发至中间总线 LAN2，连在 LAN2 的 B2 接口仍会收到并学源后再决定转发或丢弃。",
            "Hub 不隔冲突域/广播域；Switch 隔冲突域不隔广播域；VLAN 隔广播域。"
        ],
        "steps": [
            "① 标清每台主机所在总线网段及网桥各接口编号。",
            "② 逐帧追踪信号传播，锁定哪些网桥接口收到该帧。",
            "③ 对收到帧的网桥依次执行“登源 → 查目 → 泛洪/单播/丢弃”。",
            "④ 统计域数量：每个 Hub 合并所连主机为 1 个冲突域；交换机每活动端口独立 1 个冲突域；每个 VLAN（或路由器端口）独立 1 个广播域。"
        ],
        "pitfalls": [
            "把目的地址错登记进转发表。",
            "同网段通信被 B1 丢弃后，仍盲目给 B2 登记；或中间网段发帧漏掉触发两侧网桥。",
            "交换机泛洪时漏写接路由器的端口。",
            "误以为普通交换机隔广播域，或误以为 VLAN 工作在物理层。"
        ],
        "train": [
            {
                "qid": "P5-1",
                "source": "资料原题 [S2 2017-2018卷 六-4]",
                "ans_type": "资料原题 + 逐帧核验（含原卷序差勘误）",
                "stem": "现有 5 个站分别连接在 3 个局域网上，用两个透明网桥 B1、B2 连接起来，如下图所示。每个网桥都有接口 1 和 2，初始转发表均为空。按表格行顺序依次发送以下数据帧：<code>H1→H5</code>、<code>H4→H3</code>、<code>H3→H2</code>、<code>H2→H1</code>。请填写每步 B1、B2 转发表的新增表项及处理动作（登记？转发？丢弃？未收到？）。<br><small>（勘误注：S2 原卷文字把第2、3帧写作 H3→H2 在前，但表格行序为 H4→H3 在前；本题按表格行序详解，文末附注文字序差异。）</small>",
                "svg": svg_bridge_topo([("H1","MAC1"),("H2","MAC2")], [("H3","MAC3")], [("H4","MAC4"),("H5","MAC5")], "P6-1：5站 3网段 2透明网桥拓扑（2017-2018真题）"),
                "reading_table": [
                    ["LAN1(H1,H2) — B1(1,2) — LAN2(H3) — B2(1,2) — LAN3(H4,H5)", "初始 B1、B2 表全空", "左口均为 1，右口均为 2", "H3 在中间段，发帧同时到 B1(口2) 和 B2(口1)"],
                    ["帧序：H1→H5, H4→H3, H3→H2, H2→H1", "逐帧执行先登源、后查目", "重点盯第 4 帧 H2→H1", "第 1 帧已学 MAC1→口1，故第 4 帧 B1 必丢弃！"]
                ],
                "walkthrough": [
                    {
                        "title": "第 1 步（帧1：H1 → H5）：表全空，B1、B2 先后登记 MAC1 并泛洪转发",
                        "body": "• H1 在 LAN1 发帧 → 到达 <b>B1 口 1</b>：登记 <code>(MAC1, 口1)</code>，查 MAC5 未知 → 转发到口 2（进 LAN2）；<br>• 帧进 LAN2 → 到达 <b>B2 口 1</b>：登记 <code>(MAC1, 口1)</code>，查 MAC5 未知 → 转发到口 2（进 LAN3，H5 收到）。"
                    },
                    {
                        "title": "第 2 步（帧2：H4 → H3）：从最右 LAN3 往左传，B2、B1 先后登记 MAC4",
                        "body": "• H4 在 LAN3 发帧 → 到达 <b>B2 口 2</b>：登记 <code>(MAC4, 口2)</code>，查 MAC3 未知 → 转发到口 1（进 LAN2，H3 收到）；<br>• 帧进 LAN2 → 到达 <b>B1 口 2</b>：登记 <code>(MAC4, 口2)</code>，查 MAC3 未知 → 转发到口 1（进 LAN1）。"
                    },
                    {
                        "title": "第 3 步（帧3：H3 → H2）：中间段 H3 发帧，同时触发 B1(口2) 与 B2(口1)",
                        "body": "• <b>B1 口 2</b> 收到：登记 <code>(MAC3, 口2)</code>，查 MAC2 未知 → 转发到口 1（进 LAN1，H2 收到）；<br>• <b>B2 口 1</b> 收到：登记 <code>(MAC3, 口1)</code>，查 MAC2 未知 → 转发到口 2（进 LAN3）。"
                    },
                    {
                        "title": "第 4 步（帧4：H2 → H1）：同段通信被 B1 丢弃，B2 根本收不到！",
                        "body": "• H2 在 LAN1 发帧 → 到达 <b>B1 口 1</b>：登记 <code>(MAC2, 口1)</code>，查目的 MAC1 发现表内已有 <code>(MAC1, 口1)</code>（与入口口 1 <b>相同</b>！）→ <b>B1 丢弃</b>该帧；<br>• <b>B2</b>：因帧未进入 LAN2，<b>收不到此帧</b>（不登记，不处理）！"
                    }
                ],
                "answer": "<table class='ans-tbl'><tr><th>发送帧</th><th>B1 转发表新增</th><th>B2 转发表新增</th><th>B1 处理动作</th><th>B2 处理动作</th></tr><tr><td>H1→H5</td><td>MAC1 → 口1</td><td>MAC1 → 口1</td><td>登记、转发(至口2)</td><td>登记、转发(至口2)</td></tr><tr><td>H4→H3</td><td>MAC4 → 口2</td><td>MAC4 → 口2</td><td>登记、转发(至口1)</td><td>登记、转发(至口1)</td></tr><tr><td>H3→H2</td><td>MAC3 → 口2</td><td>MAC3 → 口1</td><td>登记、转发(至口1)</td><td>登记、转发(至口2)</td></tr><tr><td>H2→H1</td><td>MAC2 → 口1</td><td>无（未收到）</td><td>登记、<b>丢弃</b></td><td><b>收不到此帧</b></td></tr></table><small>附注：若按原卷文字先 H3→H2 再 H4→H3，则 H4→H3 经 B2 转发入 LAN2 后到达 B1(口2)，B1 查到 MAC3 也在口2，故 B1 登记 MAC4 后<b>丢弃</b>。</small>",
                "rubric": [
                    "前 3 帧 B1/B2 正确登记源 MAC 与入口号（尤其 H3 在 B1 口2、B2 口1）（建议 3 分）",
                    "第 4 帧判断 B1 登记 MAC2 并丢弃（建议 1 分）",
                    "第 4 帧准确指出 B2 收不到该帧、不登记（建议 1 分）"
                ],
                "pitfall": "第 3 帧中间段 H3 同时到两桥；第 4 帧被 B1 丢弃后 B2 绝不能登记 MAC2！"
            },
            {
                "qid": "P5-2",
                "source": "资料原题 [S9 教材3-33 / S5 作业2]",
                "ans_type": "资料参考答案（已核验）",
                "stem": "一台 6 端口以太网交换机的端口 1~5 分别连接主机 A~E，端口 6 连接路由器。初始时交换表为空，依次发生以下通信：<code>A→D</code>、<code>D→A</code>、<code>E→A</code>、<code>A→E</code>。请写出每一步完成后交换表的内容、该帧被转发到哪些端口及原因。",
                "reading_table": [
                    ["6 口交换机：1~5→A~E，6→路由器", "初始交换表为空", "未知目的向除入口外其余 5 口泛洪", "泛洪绝不能漏掉 6 口！"],
                    ["序列：A→D, D→A, E→A, A→E", "每步登记源 MAC → 查目的 MAC", "第 2 步起已知 A→1，开始单播", "第 4 步 A 已存在，只刷新有效期"]
                ],
                "walkthrough": [
                    {
                        "title": "第 1 步（A→D，口1进）：学源 A→1，未知 D 故泛洪至 2,3,4,5,6",
                        "body": "写入 <code>A → 1</code>；查表无 D → 向除口 1 外的全部 5 个接口 <b>2、3、4、5、6</b> 泛洪转发。"
                    },
                    {
                        "title": "第 2 步（D→A，口4进）与第 3 步（E→A，口5进）：均查到 A→1，精准单播",
                        "body": "• <code>D→A</code>：写入 <code>D → 4</code>（表：<code>A→1, D→4</code>）；查到 A 在口 1（≠4）→ 单播转发到 <b>口 1</b>；<br>• <code>E→A</code>：写入 <code>E → 5</code>（表：<code>A→1, D→4, E→5</code>）；查到 A 在口 1（≠5）→ 单播转发到 <b>口 1</b>。"
                    },
                    {
                        "title": "第 4 步（A→E，口1进）：刷新 A 有效期，查到 E→5 定向单播",
                        "body": "A 已在表中，刷新其有效时间（表仍为 <code>A→1, D→4, E→5</code>）；查到 E 在口 5（≠1）→ 单播转发到 <b>口 5</b>。"
                    }
                ],
                "answer": "<table class='ans-tbl'><tr><th>动作</th><th>交换表状态</th><th>转发端口</th><th>原因</th></tr><tr><td>A→D</td><td>A→1</td><td>2, 3, 4, 5, 6</td><td>学源 A→1；未知 D，除入口外泛洪</td></tr><tr><td>D→A</td><td>A→1, D→4</td><td>1</td><td>学源 D→4；已知 A 在口1，单播</td></tr><tr><td>E→A</td><td>A→1, D→4, E→5</td><td>1</td><td>学源 E→5；已知 A 在口1，单播</td></tr><tr><td>A→E</td><td>A→1, D→4, E→5</td><td>5</td><td>刷新 A 有效期；已知 E 在口5，单播</td></tr></table>",
                "rubric": [
                    "第 1 步泛洪端口含接路由器的 6 口（2,3,4,5,6）（建议 1.5 分）",
                    "后 3 步准确单播转发至 1、1、5 口且交换表累计正确（建议 2.5 分）"
                ],
                "pitfall": "第 1 步泛洪极易漏写接路由器的端口 6。"
            },
            {
                "qid": "P5-3",
                "source": "改编综合题 [结合 S2 判断5/9 & S9 教材3-27/3-29/3-30，补齐 VLAN 与吞吐量训练]",
                "ans_type": "自行推导并对照教材核验",
                "stem": "有 <code>10</code> 台主机需接入 <code>100 Mbit/s</code> 以太网，对比以下三种组网方案（见下图）：<br>• <b>方案 ①</b>：全部 10 台主机连接到 1 台 100 Mbit/s <b>集线器（Hub）</b>；<br>• <b>方案 ②</b>：全部 10 台主机直连到 1 台 100 Mbit/s <b>普通以太网交换机</b>；<br>• <b>方案 ③</b>：全部 10 台主机直连到 1 台 100 Mbit/s <b>802.1Q 交换机</b>，并平均划分为 <b>2 个 VLAN</b>（VLAN 10 与 VLAN 20 各 5 台）。<br>请列表求出三种方案的：① 冲突域个数；② 广播域个数；③ 单台主机可用带宽；④ 系统理论最大总吞吐量（区分全双工与半双工）。",
                "svg": svg_vlan_compare(),
                "reading_table": [
                    ["10 台主机，设备口速均为 100 Mb/s", "N = 10, B = 100 Mb/s", "Hub=物理层；Switch/VLAN=链路层", "先定层次再数域"],
                    ["冲突域 vs 广播域", "Hub全合并；Switch每口1冲突域", "只有 VLAN/路由器隔离广播域", "方案②仍只有 1 个广播域！"],
                    ["最大总吞吐量", "Hub 同一时刻仅 1 站发 = 100M", "Switch 全双工 N×B；半双工 (N/2)×B", "5 对同时单向=500M，全双工10口=1000M"]
                ],
                "walkthrough": [
                    {
                        "title": "第 1 步：数清三种方案的冲突域个数与广播域个数",
                        "body": "• <b>方案 ①（集线器）</b>：集线器仅作物理层信号放大，所有口同属 <b>1 个冲突域、1 个广播域</b>；<br>• <b>方案 ②（普通交换机）</b>：交换机每个端口独立隔离碰撞，有 <b>10 个冲突域</b>；但广播帧（<code>FF-FF-FF-FF-FF-FF</code>）仍泛洪至所有端口，故仍有 <b>1 个广播域</b>；<br>• <b>方案 ③（交换机 + 2 VLAN）</b>：仍保持 <b>10 个冲突域</b>，但 2 个 VLAN 在链路层逻辑隔离了广播，故变为 <b>2 个广播域</b>。"
                    },
                    {
                        "title": "第 2 步：计算单台主机带宽与系统最大总吞吐量",
                        "body": "• <b>方案 ①（集线器）</b>：10 台共享 100 Mb/s（平均每台 <code>100 ÷ 10 = <b>10 Mb/s</b></code>），任意时刻仅 1 站可发，最大总吞吐量 = <b><code>100 Mb/s</code></b>；<br>• <b>方案 ② &amp; ③（交换机）</b>：每个端口独立缓存并行转发，每台主机<b>独享 <code>100 Mb/s</code></b>；10 台主机若按半双工组成 5 对同时通信，总吞吐量 = <code>5 × 100 = <b>500 Mb/s</b></code>；若全双工 10 口同时收发，总吞吐量可达 <code>10 × 100 = <b>1000 Mb/s</b></code>（VLAN 不降低端口带宽）。"
                    }
                ],
                "answer": "<table class='ans-tbl'><tr><th>指标</th><th>方案 ①（集线器）</th><th>方案 ②（普通交换机）</th><th>方案 ③（交换机+2 VLAN）</th></tr><tr><td>冲突域数</td><td><b>1 个</b></td><td><b>10 个</b></td><td><b>10 个</b></td></tr><tr><td>广播域数</td><td><b>1 个</b></td><td><b>1 个</b></td><td><b>2 个</b></td></tr><tr><td>单站带宽</td><td>共享 100 Mb/s（均 10 Mb/s）</td><td>独享 <b>100 Mb/s</b></td><td>独享 <b>100 Mb/s</b></td></tr><tr><td>最大总吞吐量</td><td><b>100 Mb/s</b></td><td>全双工 <b>1000 Mb/s</b>（半双工 500 Mb/s）</td><td>全双工 <b>1000 Mb/s</b>（半双工 500 Mb/s）</td></tr></table>",
                "rubric": [
                    "三种方案冲突域（1 / 10 / 10）全部准确（建议 1.5 分）",
                    "三种方案广播域（1 / 1 / 2）全部准确（建议 1.5 分）",
                    "单站带宽（均10M vs 独享100M）与最大总吞吐量计算准确（建议 2 分）"
                ],
                "pitfall": "若方案中出现“多个 Hub 再汇聚到 Switch”（如测试题 T6-2 方案 B），记得每个 Hub 整体算 1 个冲突域、最大贡献 100 Mb/s，再把各 Hub 汇总的冲突域与吞吐量相加！"
            }
        ],
        "test": [
            {
                "qid": "T5-1",
                "source": "改编题 [基于 S2 六-4 拓展至 6 站新序列，专考同段丢弃与单向过滤]",
                "ans_type": "自行推导并逐帧核验",
                "stem": "三个局域网经两台透明网桥 B1(接口1,2)、B2(接口1,2) 串联：LAN1 接 <code>H1、H2</code>，LAN2 接 <code>H3、H4</code>，LAN3 接 <code>H5、H6</code>。初始转发表均为空，依次发送 4 帧：<code>H3→H6</code>、<code>H6→H1</code>、<code>H4→H3</code>、<code>H1→H4</code>。请列表写出每步 B1、B2 的新增表项及处理动作（登记/转发/丢弃/未收到）。",
                "svg": svg_bridge_topo([("H1","M1"),("H2","M2")], [("H3","M3"),("H4","M4")], [("H5","M5"),("H6","M6")], "T6-1：6站 3网段 2透明网桥测试拓扑"),
                "answer": "<table class='ans-tbl'><tr><th>发送帧</th><th>B1 新增</th><th>B2 新增</th><th>B1 动作</th><th>B2 动作</th></tr><tr><td>H3→H6</td><td>M3→口2</td><td>M3→口1</td><td>登记、转发(至口1)</td><td>登记、转发(至口2)</td></tr><tr><td>H6→H1</td><td>M6→口2</td><td>M6→口2</td><td>登记、转发(至口1)</td><td>登记、转发(至口1)</td></tr><tr><td>H4→H3</td><td>M4→口2</td><td>M4→口1</td><td>登记、<b>丢弃</b>(M3在口2)</td><td>登记、<b>丢弃</b>(M3在口1)</td></tr><tr><td>H1→H4</td><td>M1→口1</td><td>M1→口1</td><td>登记、转发(至口2)</td><td>登记、<b>丢弃</b>(M4在口1)</td></tr></table><br><small>说明：第 4 帧 H1→H4 经 B1 转发进入总线 LAN2 后，虽然目的站 H4 在 LAN2 收到该帧，但相连的 B2(口1) 也会听到该帧，因此 B2 登记 <code>M1→口1</code>，随后查到 <code>M4→口1</code>（同接口）而将其丢弃，避免泛洪进入 LAN3。</small>",
                "steps": [
                    "帧1 (H3→H6)：H3 在 LAN2，同时到达 B1(口2) 和 B2(口1)，双方均未知 M6，各自登记 M3 并泛洪转发。",
                    "帧2 (H6→H1)：H6 在 LAN3，经 B2(口2) 登记 M6 并转发至 LAN2，再经 B1(口2) 登记 M6 并转发至 LAN1。",
                    "帧3 (H4→H3)：H4 在 LAN2，同时到达 B1(口2) 和 B2(口1)；双方登记 M4 后查到 M3 均在同入口，故双双丢弃！",
                    "帧4 (H1→H4)：H1 在 LAN1，B1(口1) 登记 M1，查 M4 在口2 故转发到 LAN2；帧进入 LAN2 到达 B2(口1)，B2 登记 M1，查 M4 在口1（同口）故丢弃！"
                ],
                "rubric": [
                    "帧1、帧2 双方登记与转发全部正确（建议 2 分）",
                    "帧3 判断 B1 与 B2 均登记 M4 且均丢弃（建议 1.5 分）",
                    "帧4 判断 B1 转发至 LAN2、B2 收到后登记 M1 并因同口丢弃（建议 1.5 分）"
                ],
                "pitfall": "第 4 帧极易误以为 H4 在 LAN2 收到后帧就消失了！实际上总线型 LAN2 上所有设备（包括 B2 口 1）都会听到该帧，因此 B2 会学到 M1 再丢弃！"
            },
            {
                "qid": "T5-2",
                "source": "资料原题综合 [S9 教材3-27 / 3-29 / 3-30 / 3-31]",
                "ans_type": "资料参考答案（已核验）",
                "stem": "某企业有 12 台主机（每个部门 4 台，共 3 个部门），连接在带宽均为 <code>100 Mbit/s</code> 的以太网设备上，考虑以下 3 种组网方案：<br>• <b>方案 A</b>：全部 12 台主机直连 1 台集线器（Hub）；<br>• <b>方案 B</b>：每个部门 4 台主机接 1 台集线器，3 台集线器再汇聚到 1 台以太网交换机（未划 VLAN）；<br>• <b>方案 C</b>：全部 12 台主机直连 1 台支持 802.1Q 的全双工交换机，并按部门划分为 <b>3 个 VLAN</b>。<br>试分别求 3 种方案下的：① 冲突域个数；② 广播域个数；③ 单台主机独享/共享带宽；④ 系统理论最大总吞吐量（按半双工/单向转发或全双工分别说明）。",
                "answer": "<table class='ans-tbl'><tr><th>指标</th><th>方案 A（全集线器）</th><th>方案 B（Hub+Switch）</th><th>方案 C（全交换机+3 VLAN）</th></tr><tr><td>冲突域个数</td><td><b>1 个</b></td><td><b>3 个</b>（每部门Hub一个）</td><td><b>12 个</b>（每口独立）</td></tr><tr><td>广播域个数</td><td><b>1 个</b></td><td><b>1 个</b>（交换机不隔广播）</td><td><b>3 个</b>（每VLAN一个）</td></tr><tr><td>单站带宽</td><td>共享 100 Mb/s（均 8.33）</td><td>部门内 4 台共享 100 Mb/s</td><td>每台独享 <b>100 Mb/s</b></td></tr><tr><td>最大总吞吐量</td><td><b>100 Mb/s</b></td><td><b>300 Mb/s</b>（3口并行）</td><td><b>1200 Mb/s</b>（12×100；若按6对半双工单向则 600 Mb/s）</td></tr></table>",
                "steps": [
                    "集线器所有端口同属 1 个冲突域、1 个广播域，任何时刻仅 1 站能发（总吞吐 100 Mb/s）。",
                    "交换机每个端口隔离 1 个冲突域，但不隔离广播域，故方案 B 有 3 个冲突域、1 个广播域，3 个端口可并行达 300 Mb/s。",
                    "VLAN 在链路层逻辑隔离广播域，故方案 C 有 12 个冲突域、3 个广播域，全双工 12 口可并行达 1200 Mb/s（半双工 6 对通信为 600 Mb/s）。"
                ],
                "rubric": [
                    "三种方案冲突域（1 / 3 / 12）全对（建议 1.5 分）",
                    "三种方案广播域（1 / 1 / 3）全对（建议 1.5 分）",
                    "单站带宽与最大总吞吐量分析准确（建议 2 分）"
                ],
                "pitfall": "把“普通交换机”错当成能隔离广播域，或者把“VLAN”错当成物理层设备（2017 卷判断第 9 题原坑：VLAN 工作在数据链路层，用来隔离广播域！）。"
            }
        ]
    }
]
