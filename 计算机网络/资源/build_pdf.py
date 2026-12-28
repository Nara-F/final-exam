# -*- coding: utf-8 -*-
"""Build the <= 6-page A4 exam summary PDF (全局总结.pdf) via headless Chrome."""

import os
import subprocess
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE_DIR)
from svg_helpers import svg_waveform, svg_cwnd_chart

# Mini illustrative SVGs (do NOT use any test-set sequences!)
MINI_WAVE = svg_waveform("0110", ("NRZ", "RZ", "MAN", "DIFF"), "编码约定速查(0110)", init_high=True)
MINI_CWND = svg_cwnd_chart(
    [1, 2, 4, 8, 9, 10, 11, 12, 6, 7, 8, 1, 2, 4],
    annotations=[(4, "拐点8", "#059669", -11), (8, "3-ACK→6", "#d97706", -10), (11, "超时→1", "#dc2626", -10)],
    title="TCP Reno 拥塞控制速记示意",
    max_y=16,
)

SUMMARY_HTML = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<title>计算机网络全局总结（考前速记）</title>
<style>
@page {{
  size: A4 portrait;
  margin: 8.5mm 10mm 9mm 10mm;
}}
* {{ box-sizing: border-box; }}
body {{
  margin: 0;
  font-family: "Noto Sans CJK SC", "Noto Sans CJK HK", "Microsoft YaHei", sans-serif;
  font-size: 8.2pt;
  line-height: 1.36;
  color: #0f172a;
}}
.page {{
  page-break-after: always;
  break-after: page;
}}
.page:last-child {{
  page-break-after: auto;
  break-after: auto;
}}
/* Header banner */
.banner {{
  background: linear-gradient(135deg, #1e3a8a, #2563eb);
  color: #ffffff;
  border-radius: 6px;
  padding: 7px 12px;
  margin-bottom: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}}
.banner h1 {{ margin: 0; font-size: 14pt; letter-spacing: 0.4px; }}
.banner .meta {{ font-size: 7.5pt; opacity: 0.92; text-align: right; line-height: 1.4; }}

.sec-h {{
  font-size: 9.6pt;
  font-weight: 800;
  color: #1e3a8a;
  border-left: 3.5px solid #2563eb;
  padding-left: 7px;
  margin: 5px 0 4px;
  background: #eff6ff;
  padding-top: 2px;
  padding-bottom: 2px;
  border-radius: 0 4px 4px 0;
}}
table {{
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 5px;
  font-size: 7.35pt;
  line-height: 1.3;
}}
th, td {{
  border: 0.6pt solid #cbd5e1;
  padding: 2.2px 4.5px;
  text-align: left;
  vertical-align: top;
}}
th {{
  background: #f1f5f9;
  font-weight: 700;
  color: #0f172a;
}}
code {{
  font-family: ui-monospace, "Maple Mono NF CN", monospace;
  background: #f1f5f9;
  padding: 0.5px 2.5px;
  border-radius: 2px;
  font-size: 7.2pt;
}}
.grid2 {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}}
.box {{
  border: 0.7pt solid #cbd5e1;
  border-radius: 5px;
  padding: 4.5px 7px;
  background: #ffffff;
  margin-bottom: 5px;
  font-size: 7.5pt;
  line-height: 1.32;
}}
.box.warn {{
  border-color: #fca5a5;
  background: #fef2f2;
}}
.box.tip {{
  border-color: #93c5fd;
  background: #f8fbff;
}}
.t-card {{
  border: 0.75pt solid #cbd5e1;
  border-radius: 5px;
  padding: 6px 8px;
  margin-bottom: 6.5px;
  background: #ffffff;
  break-inside: avoid;
}}
.t-head {{
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  border-bottom: 0.6pt solid #e2e8f0;
  padding-bottom: 3px;
  margin-bottom: 4px;
}}
.t-title {{
  font-size: 9pt;
  font-weight: 800;
  color: #0f172a;
}}
.pill {{
  display: inline-block;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 7.2pt;
  font-weight: 800;
  color: #fff;
  background: #2563eb;
  margin-right: 4px;
}}
.pill.top {{ background: #dc2626; }}
.pill.mid {{ background: #d97706; }}
.ch-tag {{
  font-size: 7.2pt;
  color: #475569;
  background: #f1f5f9;
  padding: 1px 5px;
  border-radius: 3px;
  white-space: nowrap;
}}
.t-body {{
  font-size: 7.9pt;
  line-height: 1.42;
}}
.t-body b {{ color: #1e3a8a; }}
.t-body .red {{ color: #b91c1c; font-weight: 700; }}
.t-body p {{ margin: 2px 0; }}
.svg-mini svg {{
  width: 100%;
  height: auto;
  max-height: 104px;
  display: block;
}}
.pfoot {{
  text-align: right;
  font-size: 7.2pt;
  color: #64748b;
  margin-top: 3px;
}}
ul.compact {{
  margin: 2px 0;
  padding-left: 14px;
}}
ul.compact li {{ margin-bottom: 2px; }}
</style>
</head>
<body>

<!-- ==================== PAGE 1 ==================== -->
<div class="page">
  <div class="banner">
    <div>
      <h1>计算机网络 · 期末全局总结（考前速记）</h1>
      <div style="font-size:8pt;margin-top:2px;">适用课程：上海大学 08305095（刘通 2022 复习大纲 · 谢希仁教材第 1–5 章）</div>
    </div>
    <div class="meta">
      对应题型汇编：No.1 ~ No.15 全一致<br>
      范围：第 1–5 章 + 应用层熟知端口/TCP-UDP 归属
    </div>
  </div>

  <div class="sec-h">一、15 类核心题型优先级速览（按 2022 考纲 + 2017–2018 真题分值 + 作业强度降序）</div>
  <table>
    <tr><th style="width:36px;">排名</th><th>题型名称（与题型汇编 HTML 完全一致）</th><th style="width:66px;">章节</th><th style="width:125px;">考情权重/证据</th></tr>
    <tr><td><b>No.1</b></td><td>给定 IP 地址块与网络需求，进行子网划分、CIDR 变长前缀分配与路由聚合</td><td>第4章</td><td>2017卷14分；考纲核心；作业3×3</td></tr>
    <tr><td><b>No.2</b></td><td>给定高层/传输层报文与链路 MTU，计算 IP 数据报分片字段（含封装协议判断与二次分片）</td><td>第4/5章</td><td><b>暂估高优</b>：2022大纲3行详述；作业3+4</td></tr>
    <tr><td><b>No.3</b></td><td>给定 TCP 拥塞窗口与轮次（或丢包事件），绘制拥塞控制曲线并计算 cwnd、ssthresh 与阶段</td><td>第5章</td><td>2017卷6分大题；作业4×2</td></tr>
    <tr><td><b>No.4</b></td><td>给定 TCP 通信场景，推演连接建立/传送/释放字段与滑动窗口/可靠传输计算</td><td>第5章</td><td><b>暂估高优</b>：2022大纲第5章最大篇幅；作业4×3</td></tr>
    <tr><td><b>No.5</b></td><td>给定网络协议机制、熟知端口、多播 MAC 映射与英文缩略词，完成综合客观辨析与速查</td><td>第1–5章</td><td>2017卷客观+名解余项约34分；全纲覆盖</td></tr>
    <tr><td><b>No.6</b></td><td>给定多站拓扑与帧发送序列，推演透明网桥/交换机自学习转发表与转发/丢弃动作（含VLAN）</td><td>第3章</td><td>2017卷8分（大题5+客观3）；作业2×2</td></tr>
    <tr><td><b>No.7</b></td><td>给定发送数据与生成多项式，计算 CRC 循环冗余校验码并判定传输差错</td><td>第3章</td><td>2017卷6分（大题5+判断1）；作业2×2</td></tr>
    <tr><td><b>No.8</b></td><td>给定比特序列，绘制基带编码波形（NRZ/RZ/曼彻斯特/差分曼彻斯特）与识别带通调制</td><td>第2章</td><td>2017卷6分（大题5+单选1）；作业1×2</td></tr>
    <tr><td><b>No.9</b></td><td>给定邻居通告的 RIP 路由信息，执行距离向量路由表更新（含 RIP/OSPF/BGP 对比）</td><td>第4章</td><td>2017卷5分（大题4+填空1）；PPT04×2</td></tr>
    <tr><td><b>No.10</b></td><td>给定 IP 路由表与目的 IP，执行按位与运算及最长前缀匹配查表转发</td><td>第4章</td><td>2017卷4分大题；作业3；PPT例4-4</td></tr>
    <tr><td><b>No.11</b></td><td>给定多站码片序列与合成向量，利用 CDMA 内积运算解码发送站与发送比特</td><td>第2章</td><td>2017卷4分大题；2022大纲点名；作业1</td></tr>
    <tr><td><b>No.12</b></td><td>给定链路距离、传播速率与数据率，计算发送/传播时延及 CSMA/CD 最短帧长与退避时间</td><td>第1/3章</td><td>2017卷3.5分；作业1+作业2</td></tr>
    <tr><td><b>No.13</b></td><td>给定信道带宽、电平级数与信噪比，应用奈氏准则与香农公式计算极限容量/带宽/信噪比</td><td>第2章</td><td>2017卷2.5分；作业1×2</td></tr>
    <tr><td><b>No.14</b></td><td>给定信息比特串，确定海明码校验位数、构造偶校验海明码并完成单比特纠错</td><td>第3章</td><td><b>暂估中高</b>：2022大纲单列；PPT03+作业2×2</td></tr>
    <tr><td><b>No.15</b></td><td>给定 PPP 帧数据字段，执行异步字符填充与同步 0 比特填充的封装与还原</td><td>第3章</td><td>2017卷1分；2022大纲双列；作业2×2</td></tr>
  </table>

  <div class="sec-h">二、全科必背核心公式总表（含符号、单位与边界条件）</div>
  <table>
    <tr><th style="width:98px;">考点模块</th><th style="width:205px;">核心公式</th><th>符号说明、单位与边界条件</th></tr>
    <tr><td><b>时延与交换对比</b></td><td><code>t_send = L / R</code>；<code>τ = d / v</code><br><code>T_电路 = s + x/b + kd</code><br><code>T_分组 = x/b + (k-1)p/b + kd</code></td><td><code>L,x,p</code> 单位 <b>bit</b>（1B=8bit）；<code>R,b</code> 用 <b>bit/s</b>（k=10³, M=10⁶, G=10⁹）；铜/光纤 <code>v≈2×10⁸ m/s</code>；<code>k</code> 段链路有 <b>k-1</b> 个中间节点。</td></tr>
    <tr><td><b>奈氏与香农公式</b></td><td><code>B_max = 2W</code>；<code>C_Nyq = 2W·log₂V</code><br><code>C_Shan = W·log₂(1 + S/N)</code><br><code>SNR(dB) = 10·lg(S/N) ⇔ S/N = 10^(dB/10)</code></td><td><code>W</code> 带宽(Hz)，<code>V</code> 离散状态数，<code>S/N</code> 为无量纲功率比（<b>严禁直接把 dB 代入 log₂</b>！）。同时给 <code>V</code> 与 <code>S/N</code> 时取 <code>min(C_Nyq, C_Shan)</code>。</td></tr>
    <tr><td><b>CDMA 解码</b></td><td><code>(S_i · R) / m ∈ {{+1, -1, 0}}</code></td><td><code>m</code> 码片长度；<code>+1</code> 发比特 1，<code>-1</code> 发比特 0，<code>0</code> 未发送；不同站正交 <code>S_i·S_j=0</code>。</td></tr>
    <tr><td><b>海明码与码距</b></td><td>检 <code>d</code> 错：<code>d_min ≥ d+1</code>；纠 <code>d</code> 错：<code>d_min ≥ 2d+1</code><br>单比特纠错：<code>2^r ≥ k + r + 1</code></td><td><code>k</code> 信息位数，<code>r</code> 校验位数，总长 <code>n=k+r</code>；校验位放 <code>2^m</code> 位(1,2,4,8…)，本课约定高位在左、低位(1)在右、<b>偶校验</b>。</td></tr>
    <tr><td><b>CSMA/CD 与退避</b></td><td>争用期 <code>2τ = 2d/v</code>；<code>L_min = 2τ·R</code><br>退避时间 <code>= r × 512 / R</code></td><td>10M 以太网 <code>2τ=51.2μs</code>、<code>L_min=64B(512bit)</code>；<code>r∈{{0..2^k-1}}</code>，<code>k=min(重传次数,10)</code>，满 <b>16 次</b>丢弃报错。</td></tr>
    <tr><td><b>IP 子网与 CIDR</b></td><td>主机位 <code>h = 32 - n</code>；总地址 <code>2^h</code><br>可用主机 <code>2^h - 2</code>；有类可用子网 <code>2^s - 2</code><br>块步长 <code>= 256 - 掩码变化字节</code></td><td>按 2022 考纲掌握“全0全1不分配”；主机号全0为网络地址、全1为广播地址均不可分给主机；路由器接口占 1 个可用 IP；WAN 点对点用 <code>/30</code>。</td></tr>
    <tr><td><b>IP 数据报分片</b></td><td><code>D_max = ⌊(MTU - H_IP) / 8⌋ × 8</code><br><code>片偏移 = 该片首字节在原IP数据偏移 / 8</code></td><td><code>H_IP</code> 默认 20B（含选项时为 4B 倍数）；应用层加 <code>TCP(20B)</code> 或 <code>UDP(8B)</code> 首部且仅放第 1 片；非末片数据长必为 <b>8 的倍数</b>；二次分片保留原 <code>MF</code>。</td></tr>
    <tr><td><b>ARQ 与 TCP 窗口</b></td><td>GBN：<code>W_R=1, W_T ≤ 2^n - 1</code><br>SR：<code>W_T = W_R ≤ 2^(n-1)</code><br>吞吐量 <code>≤ (Window_B × 8) / RTT</code></td><td><code>n</code> 为分组编号位数；TCP 累计确认 <code>ack = 期望下一字节号</code>；纯 ACK 不消耗序号，<code>SYN=1</code> 与 <code>FIN=1</code> 各消耗 <b>1</b> 序号；<code>swnd = min(cwnd, rwnd)</code>。</td></tr>
    <tr><td><b>TCP 拥塞控制</b></td><td>慢开始：<code>cwnd &lt; ssthresh</code> 每轮 <code>×2</code><br>拥塞避免：<code>cwnd ≥ ssthresh</code> 每轮 <code>+1</code></td><td>超时：<code>ssthresh=⌊cwnd/2⌋, cwnd=1</code>；3-ACK(Reno)：<code>ssthresh=⌊cwnd/2⌋, cwnd=ssthresh</code> 直接拥塞避免。</td></tr>
  </table>
  <div class="pfoot">第 1 页 / 共 6 页</div>
</div>

<!-- ==================== PAGE 2 ==================== -->
<div class="page">
  <div class="sec-h">三、必背核心概念、协议对比与高频缩略词速查</div>

  <div class="grid2">
    <div class="box">
      <b>1. 体系结构与协议三要素（第 1 章）</b>
      <ul class="compact">
        <li><b>协议三要素</b>：<b>语法</b>（格式结构）、<b>语义</b>（控制信息含义与动作）、<b>同步</b>（事件先后顺序/时序）。</li>
        <li><b>协议 vs 服务</b>：<b>协议是水平的</b>（对等实体之间），<b>服务是垂直的</b>（第 N 层向第 N+1 层提供服务，下层通过 SAP 向上层提供，服务对上层透明）。</li>
        <li><b>五层协议栈</b>：物理层（比特）→ 数据链路层（帧）→ 网络层（分组/IP数据报）→ 运输层（TCP报文段/UDP用户数据报）→ 应用层（报文）。OSI 七层多出会话层、表示层。</li>
        <li><b>三种交换</b>：电路交换（先建专路、独占带宽、时延小、不适合突发）；报文交换（整报存储转发、延迟大）；<b>分组交换</b>（切包独立路由、流水线快、共享带宽、最适合突发数据）。</li>
        <li><b>物理层四大特性</b>：机械特性、电气特性、功能特性、过程特性。</li>
      </ul>
    </div>
    <div class="box">
      <b>2. 传输介质、编码与调制（第 2 章）</b>
      <ul class="compact">
        <li><b>传输介质</b>：导引型（双绞线、同轴电缆、光纤——<b>单模性能优于多模</b>，无模间色散、衰减小、传得远）；非导引型（无线电、微波、红外/卫星）。</li>
        <li><b>基带调制</b>（数字→数字波形变换）vs <b>带通调制</b>（用模拟载波调幅 AM/ASK、调频 FM/FSK、调相 PM/PSK/DPSK、正交振幅 QAM）。抗干扰：<b>PM &gt; FM &gt; AM</b>。</li>
        <li><b>PCM 脉冲编码调制三步</b>：<b>采样（抽样）→ 量化 → 编码</b>。</li>
        <li><b>编码自同步与频率</b>：NRZ 无自同步；RZ、曼彻斯特、差分曼彻斯特均有自同步；曼彻斯特类波特率 = <b>2 × 比特率</b>（10Mb/s 以太网 = 20 Mbaud）。</li>
      </ul>
    </div>
  </div>

  <div class="grid2">
    <div class="box" style="padding:4px 6px;">
      <b>本课 PPT02 四种基带编码约定速查（示例 0110）</b>
      <div class="svg-mini">{MINI_WAVE}</div>
      <div style="font-size:7.3pt;color:#334155;">约定：NRZ 1高0低；曼彻斯特 <b>0上跳/1下跳</b>；差分曼彻斯特 <b>0左边界跳/1左边界不跳，中心必跳</b>。</div>
    </div>
    <div class="box">
      <b>3. 中间设备层次与域隔离速查（第 3–4 章必考）</b>
      <table style="margin:3px 0 4px;font-size:7.4pt;">
        <tr><th>设备</th><th>工作层</th><th>隔冲突域</th><th>隔广播域</th><th>带宽特点</th></tr>
        <tr><td>转发器/集线器</td><td>物理层</td><td>×（1个）</td><td>×（1个）</td><td>共享总带宽</td></tr>
        <tr><td>网桥/交换机</td><td>链路层</td><td><b>✓（每口）</b></td><td>×（1个）</td><td>每口独享带宽</td></tr>
        <tr><td>VLAN（802.1Q）</td><td>链路层</td><td><b>✓</b></td><td><b>✓（每VLAN）</b></td><td>逻辑隔离广播</td></tr>
        <tr><td>路由器</td><td>网络层</td><td><b>✓</b></td><td><b>✓（每口）</b></td><td>路由转发/隔ARP</td></tr>
      </table>
      <b>以太网 MAC 帧与高速以太网</b>：MAC 地址 <b>48 bit</b>；DIX Ethernet V2 首部 14B（目的6+源6+类型2）+ 数据 <b>46~1500 B</b> + FCS 4B = <b>64~1518 B</b>（物理层前导码+定界符另占 8B）。高速以太网：100BASE-T、吉比特/10G 以太网（全双工不使用 CSMA/CD）。
    </div>
  </div>

  <div class="grid2">
    <div class="box">
      <b>4. 网络层辅助协议与 IP 分类（第 4 章）</b>
      <ul class="compact">
        <li><b>有类 IP 首字节</b>：A(1~126, /8，127 环回)、B(128~191, /16)、C(192~223, /24)、<b>D(224~239 多播)</b>、E(240~255 保留)。IPv4=32位，IPv6=128位。</li>
        <li><b>IP 首部</b>：固定 20 B，最大 60 B，须为 4 B 整数倍，不足填充域添 <b>0</b>；校验和<b>仅校验 IP 首部</b>。</li>
        <li><b>ARP（网络层）</b>：IP→MAC；请求<b>广播</b>、响应<b>单播</b>；经 m 台路由器有 <b>m+1 次 ARP</b>；逐跳时源/目的 IP 不变，源/目的 MAC 每跳更新。</li>
        <li><b>ICMP（网络层，封装于 IP）</b>：差错报告（终点不可达、时间超过、参数问题、重定向）+ 询问（回送请求/回答 <code>ping</code>、时间戳）。<code>tracert</code> 用 TTL 递增触发“时间超过”。对 ICMP 差错自身、后续分片、多播、127/0.0.0.0 <b>不发</b>差错报文。</li>
      </ul>
    </div>
    <div class="box">
      <b>5. 运输层端口、Socket 与 UDP/TCP 首部（第 5 章）</b>
      <table style="margin:3px 0 4px;font-size:7.4pt;">
        <tr><th>协议</th><th>熟知端口</th><th>运输层</th><th>协议</th><th>熟知端口</th><th>运输层</th></tr>
        <tr><td>FTP(控制/数据)</td><td><b>21 / 20</b></td><td>TCP</td><td>TFTP</td><td><b>69</b></td><td><b>UDP</b></td></tr>
        <tr><td>TELNET</td><td><b>23</b></td><td>TCP</td><td>HTTP / HTTPS</td><td><b>80 / 443</b></td><td>TCP</td></tr>
        <tr><td>SMTP / POP3</td><td><b>25 / 110</b></td><td>TCP</td><td>SNMP</td><td><b>161</b></td><td><b>UDP</b></td></tr>
        <tr><td>DNS</td><td><b>53</b></td><td><b>UDP</b>(主)</td><td>RIP / BGP</td><td>520 / 179</td><td>UDP / TCP</td></tr>
      </table>
      <ul class="compact">
        <li><b>Socket 组成</b>：<code>(IP 地址 : 端口号)</code>；端口号仅具有<b>本地意义</b>（标识本机进程）。</li>
        <li><b>UDP 首部 8 B</b>（源端口/目的端口/长度/检验和各 2B）；<b>12 B 伪首部</b> = 源IP(4)+目的IP(4)+0(1)+协议17(1)+UDP长度(2)；检验范围 = <b>伪首部 + UDP首部 + UDP数据</b>（TCP 协议号改为 6）。</li>
        <li><b>TCP 特点</b>：面向连接、可靠、面向字节流、全双工、点对点；首部 20~60 B。</li>
      </ul>
    </div>
  </div>

  <div class="box" style="margin-bottom:0;">
    <b>6. 作业 1–4 &amp; 真题必背高频英文缩略词速查表（名词解释 5 分必拿）</b>
    <table style="margin:3px 0 0;font-size:7.3pt;">
      <tr><th>缩写</th><th>英文全称</th><th>中文解释</th><th>缩写</th><th>英文全称</th><th>中文解释</th></tr>
      <tr><td><b>ARQ</b></td><td>Automatic Repeat reQuest</td><td>自动重传请求</td><td><b>CIDR</b></td><td>Classless Inter-Domain Routing</td><td>无分类域间路由</td></tr>
      <tr><td><b>CSMA/CD</b></td><td>Carrier Sense Multiple Access with Collision Detection</td><td>载波监听多点接入/碰撞检测</td><td><b>ARP</b></td><td>Address Resolution Protocol</td><td>地址解析协议</td></tr>
      <tr><td><b>MAC</b></td><td>Medium Access Control</td><td>媒体接入控制</td><td><b>ICMP</b></td><td>Internet Control Message Protocol</td><td>网际控制报文协议</td></tr>
      <tr><td><b>CRC</b></td><td>Cyclic Redundancy Check</td><td>循环冗余校验</td><td><b>RIP</b></td><td>Routing Information Protocol</td><td>路由信息协议</td></tr>
      <tr><td><b>PPP</b></td><td>Point-to-Point Protocol</td><td>点对点协议</td><td><b>OSPF</b></td><td>Open Shortest Path <b>First</b></td><td>开放最短路径优先</td></tr>
      <tr><td><b>VLAN</b></td><td>Virtual Local Area Network</td><td>虚拟局域网</td><td><b>BGP</b></td><td>Border Gateway Protocol</td><td>边界网关协议</td></tr>
      <tr><td><b>IP</b></td><td>Internet Protocol</td><td>网际协议</td><td><b>NAT</b></td><td>Network Address <b>Translation</b></td><td>网络地址转换</td></tr>
      <tr><td><b>TCP</b></td><td>Transmission Control Protocol</td><td>传输控制协议</td><td><b>MSS</b></td><td>Maximum Segment Size</td><td>最大报文段长度</td></tr>
      <tr><td><b>UDP</b></td><td>User Datagram Protocol</td><td>用户数据报协议</td><td><b>RTT/RTO</b></td><td>Round-Trip Time / Retransmission Time-Out</td><td>往返时间/超时重传时间</td></tr>
      <tr><td><b>CDMA</b></td><td>Code Division Multiple Access</td><td>码分多址</td><td><b>FDM/TDM</b></td><td>Frequency / Time Division Multiplexing</td><td>频分/时分复用</td></tr>
    </table>
  </div>
  <div class="pfoot">第 2 页 / 共 6 页</div>
</div>

<!-- ==================== PAGE 3 ==================== -->
<div class="page">
  <div class="sec-h">四、按优先级排序的 15 类题型解法指南（No.1 ~ No.3）</div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill top">No.1</span>给定 IP 地址块与网络需求，进行子网划分、CIDR 变长前缀分配与路由聚合</div>
      <span class="ch-tag">第 4 章 · 14分压轴</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给有类 IP + 子网掩码（如 <code>255.255.254.0</code>）求子网数/主机数/指定 IP 子网号主机号；或给总前缀 + 多个 LAN/WAN 主机数做 VLSM 规划；或给多条前缀做最大路由聚合。</p>
      <p><b>标准 4 步解法：</b>① <b>传统掩码解析</b>：把非 255/0 的字节转 8 位二进制，数出 <code>1</code> 的总位长 <code>/n</code>，借位 <code>s = n - 默认前缀</code>（A:8/B:16/C:24），主机位 <code>h = 32 - n</code>；按全 0 全 1 不分配算可用子网 <code>2^s - 2</code>、可用主机 <code>2^h - 2</code>；跨字节主机号须把变化字节剩余低位与后续字节拼合（如 /23 有 1+8=9 位主机号）。② <b>VLSM 变长规划</b>：清点全部 LAN（含路由器接口）与 WAN（点对点用 <code>/30</code>）→ <b>按需求从大到小排序</b> → 逐个选最小满足 <code>2^h - 2 ≥ 需求</code> 的块（常用速记：/24=254, /25=126, /26=62, /27=30, /28=14, /29=6, /30=2）→ 先验总块大小和 ≤ 总空间 → 从 0 起顺次切块并验“起点整除块大小”。③ <b>路由聚合（超网）</b>：将变化字节全转 8 位二进制，从左数公共相同前缀位数即新 <code>/n</code>，非公共位全清零；若给单 IP 带前缀反推块范围，令变化字节向下取步长 <code>(256-掩码字节)</code> 的整数倍为起点，终点 = 起点 + 步长 - 1。</p>
      <p><b>建议得分点：</b>掩码借位与主机位拆解 → 子网/主机公式 → VLSM 从大到小对齐分配（含 WAN /30）→ 首末可用地址（掐头去尾）。</p>
      <p><span class="red">易错避坑：</span>① 忘给 WAN 点对点链路分 /30；② 未从大到小分配导致起点不整除块大小（非法 CIDR 块）；③ 跨字节掩码漏算第 3 字节低位进主机号；④ 2017 民间答案七-1 错贴教材 4-21，切勿背错。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill top">No.2</span>给定高层/传输层报文与链路 MTU，计算 IP 数据报分片字段（含封装协议判断与二次分片）</div>
      <span class="ch-tag">第 4/5 章 · 大纲特重点</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>出现 MTU（如 1500B、1000B、800B）、“应分几片”、求各片总长度/数据长度/DF/MF/片偏移，或题干直接给 HTTP/FTP/DNS/TFTP/SNMP 应用层报文大小。</p>
      <p><b>标准 4 步解法：</b>① <b>先定原 IP 数据净荷 <code>L_data</code></b>：审清给的是谁——给“应用层报文”先判断协议（HTTP/FTP/SMTP/POP3/TELNET→<b>TCP +20B</b>；DNS/TFTP/SNMP→<b>UDP +8B</b>）；给“TCP/UDP 数据字段”加 20B/8B；给“TCP/UDP 完整报文段”直接用不加；给“IP 总长度”<b>先减 IP 首部 H_IP</b>（默认 20B）。② <b>求单片最大数据长</b>：<code>D_max = ⌊(MTU - H_IP) / 8⌋ × 8</code>（务必向下取 <b>8 的整数倍</b>！例如 MTU=1000, H_IP=20 → 980→<b>976B</b>；MTU=800 → 780→<b>776B</b>）。③ <b>切分填长</b>：前 k-1 片各装 <code>D_max</code>，末片装余量；每片总长 = 该片数据长 + <code>H_IP</code>（切记：传输层首部只放第 1 片，不每片重复加！）。④ <b>填偏移与标志</b>：所有片标识相同、<code>DF=0</code>；<code>片偏移 = (原起始字节偏移 + 本片相对起始字节) / 8</code>；前 k-1 片 <code>MF=1</code>，末片 <code>MF = 原数据报 MF</code>。</p>
      <p><b>建议得分点：</b>正确识别应用层对应 TCP/UDP 并算出原 IP 净荷 → 准确求得 8 的倍数 <code>D_max</code> → 各片数据长/总长/偏移/MF 全对。</p>
      <p><span class="red">易错避坑：</span>① <code>MTU - H_IP</code> 非 8 的倍数时忘向下取整；② <b>二次分片</b>切分原本 <code>MF=1</code> 的中间片时，其最后一个子片的 <code>MF</code> 必须保持 <b>1</b>（绝不能写成 0！）；③ 算总长度时若题目给了非 20B 的 IP 首部（如 24B），别顺手加 20B；④ 片偏移忘除以 8。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill top">No.3</span>给定 TCP 拥塞窗口与轮次（或丢包事件），绘制拥塞控制曲线并计算 cwnd、ssthresh 与阶段</div>
      <span class="ch-tag">第 5 章 · 6分必考图</span>
    </div>
    <div class="t-body">
      <div class="grid2" style="grid-template-columns:1.35fr 1fr;align-items:center;">
        <div>
          <p><b>识别信号：</b>给 <code>cwnd</code> 随传输轮次变化表要求画曲线、判慢开始/拥塞避免区间、判 3-ACK 还是超时、求指定轮 <code>ssthresh</code> 与第 M 个报文段所在轮；或给事件正向推演。</p>
          <p><b>标准 4 步解法：</b>① <b>看趋势定阶段</b>：相邻轮翻倍（×2）为慢开始，每轮 +1 为拥塞避免；正向推演时若 <code>2×cwnd &gt; ssthresh</code>，本轮精准停在 <code>ssthresh</code> 不越界！② <b>看跌落判事件</b>：骤降至 <b>1</b> 为<b>超时</b>；折半（<code>⌊cwnd/2⌋</code>）后立刻线性 +1 为 <b>3 个重复 ACK（快重传+快恢复 Reno）</b>。③ <b>查指定轮门限</b>：初始 <code>ssthresh</code> = 首个拐点值；拥塞发生后的<b>下一轮起</b>更新为 <code>⌊拥塞时cwnd/2⌋</code>。④ <b>查第 M 段</b>：把第 1 轮起每轮 <code>cwnd</code> 累加，首个累计和 ≥ M 的轮次即答案。</p>
          <p><b>建议得分点：</b>坐标轴与拐点准确 → 区间划分 → 超时/3-ACK 判定 → 门限与累加轮次正确。</p>
          <p><span class="red">易错避坑：</span>① 拥塞发生在第 k 轮<b>之后</b>，故第 k 轮发送时门限<b>尚未改变</b>（纠正 2017 民间答案第 22 轮误答 13，实为 21！）；② 有 <code>rwnd</code> 限制时 <code>swnd = min(cwnd, rwnd)</code> 封顶；③ 奇数折半向下取整。</p>
        </div>
        <div class="svg-mini">{MINI_CWND}</div>
      </div>
    </div>
  </div>
  <div class="pfoot">第 3 页 / 共 6 页</div>
</div>

<!-- ==================== PAGE 4 ==================== -->
<div class="page">
  <div class="sec-h">四、15 类题型解法指南（No.4 ~ No.6）</div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill top">No.4</span>给定 TCP 通信场景，推演连接建立/传送/释放字段（SYN/ACK/FIN/seq/ack）与滑动窗口/可靠传输计算</div>
      <span class="ch-tag">第 5 章 · 大纲最大篇幅</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>画 TCP 三次握手→数据传送→四次挥手完整时序并填 <code>SYN/ACK/FIN/seq/ack</code>；给连续报文序号求长度与乱序确认号；追踪发送窗口 <code>[SND.UNA, SND.UNA+rwnd-1]</code>；算 n 位编号下 GBN/SR 窗口上限与窗口限制吞吐量。</p>
      <p><b>标准 4 步解法：</b></p>
      <ul class="compact">
        <li><b>① 三次握手</b>：<code>A→B: SYN=1, seq=x</code>（占1号）→ <code>B→A: SYN=1, ACK=1, seq=y, ack=x+1</code>（占1号）→ <code>A→B: ACK=1, seq=x+1, ack=y+1</code>（<b>不带数据时不占序号</b>，首数据段仍用 <code>seq=x+1</code>！）。</li>
        <li><b>② 数据传送与累计确认</b>：本段数据长 <code>L = 下一段seq - 本段seq = 正常确认ack - 本段seq</code>；只发纯 ACK 的一方自身 <code>seq</code> 始终不变；前段丢失后段先到时，累计确认 <code>ack</code> 停留在丢失段首序号不前移！</li>
        <li><b>③ 四次挥手（看清谁主动关闭！）</b>：主动方发 <code>FIN=1, ACK=1, seq=u, ack=v</code>（FIN占1号）→ 被动方回 <code>ACK=1, seq=v, ack=u+1</code> → 被动方发 <code>FIN=1, ACK=1, seq=w, ack=u+1</code>（FIN占1号）→ 主动方回 <code>ACK=1, seq=u+1, ack=w+1</code> 并等 <b>2MSL (TIME-WAIT)</b>。</li>
        <li><b>④ 窗口与 ARQ</b>：发送窗口左沿 <code>SND.UNA</code> 遇更大 <code>ack</code> 才右移，<b>迟到旧 ACK 忽略绝不回退</b>；n 位编号满足 <code>W_T+W_R≤2^n</code>，故 <b>GBN: W_T≤2^n-1, W_R=1</b>，<b>SR: W_T=W_R≤2^(n-1)</b>；吞吐量 <code>= (Window_B×8)/RTT</code>（注意单程时延×2=RTT）。</li>
      </ul>
      <p><b>建议得分点：</b>三次握手第 3 段不占号 → 每段 seq/ack 衔接严密 → 四次挥手两 FIN 各占 1 号 → GBN/SR 区分与单位换算。</p>
      <p><span class="red">易错避坑：</span>① 误让纯 ACK 消耗序号导致首数据段变成 x+2 或接收方 seq 乱增；② 末段字节范围算多 1（如 seq=601 发 12B 是 601~612，确认号 613）；③ 把单程传播时延当 RTT 没乘 2；④ 遇迟到旧 ACK 把窗口左沿退回。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.5</span>给定网络协议机制、熟知端口、多播 MAC 映射与英文缩略词，完成综合客观辨析与速查</div>
      <span class="ch-tag">第 1–5 章 · 约34分保底</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>判断/单选/填空/名词解释；D 类 IP 多播地址转以太网多播 MAC；十六进制 UDP 首部字段解析；ARP 次数与逐跳 IP/MAC 变化；ICMP 与 ping/tracert 原理。</p>
      <p><b>标准 4 步解法：</b>① <b>多播 MAC 速算</b>：确认首字节在 <code>224~239</code> → 写前缀 <code>01-00-5E-</code> → IP 第 2 字节<b>减 128（若 ≥128）清零最高位</b>后转 2 位十六进制（必在 <code>00~7F</code>）→ IP 第 3、4 字节直转 2 位十六进制拼接；因 28 位可变位丢弃高 5 位，故 <code>2⁵ = 32</code> 个多播 IP 映射到同一 MAC（改动高 5 位任一位即得同构 IP）。② <b>UDP 十六进制首部解析</b>：每 2 字节（4 个十六进制位）切开，依次为【源端口、目的端口、UDP总长度、检验和】，十六进制转十进制，<b>数据长 = UDP总长度 - 8</b>。③ <b>跨路由 ARP</b>：经 m 台路由器有 <code>m+1</code> 段链路即 <code>m+1</code> 次 ARP；源/目的 IP 全程不变，源/目的 MAC 每跳更换。④ <b>客观题核查</b>：按第 2 页速查表核对层次、端口、伪首部与缩写拼写。</p>
      <p><b>建议得分点：</b>多播 MAC 第 4 字节最高位清零准确 → UDP 长度减 8 得数据长 → ARP 次数 m+1 → 缩略词英文全称+中文完整。</p>
      <p><span class="red">易错避坑：</span>① 多播 MAC 忘清第 2 字节最高位（>7F 一眼假！）；② 十六进制 64→0x40 非 0x64；③ IP 首部填充添 0 非 1；④ 发送邮件 SMTP(25)、接收邮件 POP3(110) 切勿写反；⑤ OSPF 尾词 First 非 Fast，NAT 尾词 Translation 非 Transaction。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.6</span>给定多站拓扑与帧发送序列，推演透明网桥/交换机自学习转发表与转发/丢弃动作（含 VLAN 域隔离）</div>
      <span class="ch-tag">第 3 章 · 8分高频</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>多网段串联透明网桥 B1/B2 或多口交换机拓扑 + 帧发送序列填表；集线器/交换机/VLAN 混联求冲突域数、广播域数、单站带宽与最大吞吐量。</p>
      <p><b>标准 4 步解法：</b>① <b>先判谁能听见帧</b>：源站在所在总线发出帧，连接在该总线上的<b>所有网桥接口</b>均收到（尤其位于中间网段的站会同时发给左桥口 2 和右桥口 1！）。② <b>先学源、后查目（绝对顺序！）</b>：把 <code>(源MAC, 入口号)</code> 登记/刷新进转发表 → 再查目的 MAC：查不到则向<b>除入口外所有其他口泛洪转发</b>；查到且目的口 ≠ 入口则<b>定向转发</b>；查到且目的口 == 入口则<b>丢弃</b>！③ <b>串联阻断判定</b>：若 B1 丢弃了该帧，帧不会跨过 B1，另一侧 B2 <b>收不到此帧（不登记不处理）</b>；但若 B1 转发进了总线 LAN2，即使目的站就在 LAN2，连在 LAN2 上的 B2 接口仍会听到并登记源 MAC 后再丢弃！④ <b>域与带宽</b>：集线器全合 1 冲突域共享带宽；交换机每口 1 冲突域独享带宽但不隔广播域；VLAN 按逻辑组隔离广播域。</p>
      <p><b>建议得分点：</b>只登记源 MAC 与准确入口号 → 未知泛洪不漏口（如接路由器的口）→ 同口丢弃与串联“未收到”判断准确。</p>
      <p><span class="red">易错避坑：</span>① 误把目的 MAC 写进转发表；② 漏掉中间网段同时触发两座网桥；③ 交换机全泛洪漏写接路由器的端口；④ 认为网桥/交换机能阻止广播风暴（错！不能隔离广播域，VLAN 和路由器才能）。</p>
    </div>
  </div>
  <div class="pfoot">第 4 页 / 共 6 页</div>
</div>

<!-- ==================== PAGE 5 ==================== -->
<div class="page">
  <div class="sec-h">四、15 类题型解法指南（No.7 ~ No.10）</div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.7</span>给定发送数据与生成多项式，计算 CRC 循环冗余校验码并判定传输差错</div>
      <span class="ch-tag">第 3 章 · 6分计算大题</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给数据比特串 <code>M</code> 与生成多项式 <code>P(x)</code>（或除数二进制），求余数（FCS）、发送码字，并问某 1 位或 2 位翻转时接收端能否检出。</p>
      <p><b>标准 4 步解法：</b>① <b>多项式转除数</b>：从 <code>x^r</code> 到 <code>x⁰</code> 逐项写 1/0（缺幂补 0，共 <code>r+1</code> 位，如 <code>x⁴+x+1 → 10011</code>）。② <b>末尾补 r 个 0</b> 得被除数。③ <b>模 2 长除法</b>：逐位对齐最左边的 1 与除数做异或（<b>同 0 异 1，绝不借位</b>），商 1/0 拉下后续位直至拉完，留末 <code>r</code> 位即余数（不足 <code>r</code> 位左侧补 0，如 <code>011</code>）。④ <b>检错与结论</b>：接收端用完整接收帧（不补 0！）模 2 除以 <code>P</code>，或直接用错误多项式 <code>E(x)</code> 模 2 除以 <code>P(x)</code>，余数 <b>≠ 0 即能发现</b>；注意 CRC 仅检错，不解决丢帧/失序/重复，<b>不等于可靠传输</b>。</p>
      <p><b>建议得分点：</b>除数与补 0 位数准确 → 模 2 竖式清晰 → r 位余数（保留前导 0）与拼帧正确 → 检错余数非 0 依据明确。</p>
      <p><span class="red">易错避坑：</span>① 多项式缺项漏写 0；② 模 2 减法不小心借了位；③ 余数省掉前导 0；④ 接收端校验错帧时又多补了 r 个 0。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.8</span>给定比特序列，绘制基带编码波形（NRZ/RZ/曼彻斯特/差分曼彻斯特）与识别带通调制</div>
      <span class="ch-tag">第 2 章 · 6分图表题</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给比特串画 NRZ/RZ/曼彻斯特/差分曼彻斯特波形（或看图译码）；辨析 AM/FM/绝对PM/相对PM 与算 QAM 信息速率。</p>
      <p><b>标准 4 步解法：</b>① 画等宽竖虚线位边界并在格顶标清 0/1。② <b>NRZ</b>：1 高 0 低；<b>RZ</b>：前半格 1 高 0 低，后半格一律归 0 线。③ <b>曼彻斯特（本课约定）</b>：每格独立，<b>0 低→高（中心上跳）</b>，<b>1 高→低（中心下跳）</b>，最后把格间边界竖连。④ <b>差分曼彻斯特（本课约定）</b>：盯住上一格尾部电平，<b>见 0 左边界跳变，见 1 左边界不变</b>，走到本位正中<b>必定再翻转一次</b>！（画完立刻核对：是否每格正中都有竖线？）⑤ <b>M-QAM 速率</b>：<code>R = B · log₂M</code>（16-QAM 每码元 4 bit）。</p>
      <p><b>建议得分点：</b>标清所用跳变约定 → 各位对齐无错位 → 差分曼彻斯特边界与中心跳变全对 → 波特率单位写 Baud 非 bit/s。</p>
      <p><span class="red">易错避坑：</span>① 曼彻斯特与差分曼彻斯特规则混用；② 差分曼彻斯特连续两个 0 实际波形相同，切勿凭感觉画错；③ 忘记“10Mb/s 传统以太网码元速率为 20 Mbaud”。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.9</span>给定邻居通告的 RIP 路由信息，执行距离向量路由表更新（含 RIP/OSPF/BGP 对比）</div>
      <span class="ch-tag">第 4 章 · 5分图表题</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给本路由器路由表与相邻路由器发来的 RIP 表，求更新后路由表并写理由；对比 RIP/OSPF/BGP。</p>
      <p><b>标准 3 步解法：</b>① <b>先造中间表</b>：把邻居 C 发来全部项目的距离 <b>+1</b>（若 ≥16 则封顶记 <b>16 不可达</b>），下一跳全改为 C。② <b>逐条执行 RIP 合并四铁律</b>：新网络→直接添加；原下一跳就是 C→<b>无条件更新</b>（变大甚至变 16 也必改！）；原下一跳不是 C→仅当新距离<b>严格小于</b>原距离才替换（<b>相等或更大均保留原表项！</b>）；C 未通告的项→原样保留。③ <b>三大协议对比速背</b>：RIP（IGP、距离向量、跳数≤15、仅邻居、<b>UDP 520</b>）；OSPF（IGP、链路状态/Dijkstra、代价、全 AS 洪泛、<b>直接封 IP</b>）；BGP（EGP、路径向量、策略、边界发言人、<b>TCP 179</b>）。</p>
      <p><b>建议得分点：</b>中间表 +1 全对（含 16 封顶）→ 未通告项保留 → 同下一跳变大必更新 → 等距不同下一跳保留原项。</p>
      <p><span class="red">易错避坑：</span>① 2017 民间答案把 N3 漏加 1 且把等距的 N8 留了两条，务必避开；② 漏抄原表里邻居未提到的网络（如 N1）；③ 误以为 OSPF 走 UDP 或 TCP。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill">No.10</span>给定 IP 路由表与目的 IP，执行按位与运算及最长前缀匹配查表转发</div>
      <span class="ch-tag">第 4 章 · 4分计算题</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给路由表（目的网络、子网掩码/前缀长度、下一跳）及多个目的 IP，逐一求转发下一跳（或直连/默认交付）。</p>
      <p><b>标准 3 步解法：</b>① 先扫视全表各掩码长度，在心里按<b>前缀从长到短</b>（默认路由 <code>*/0.0.0.0/0</code> 排最后）排优先级。② <b>速算按位与</b>：掩码 255 原样照抄、掩码 0 直接清零，只把非 255/0 的 1 个关键字节转 8 位二进制做 AND（或直接看是否落入前缀步长区间）。③ 若多条同时命中，严格取<b>前缀最长</b>者；全不命中才走默认路由。</p>
      <p><b>建议得分点：</b>写出关键字节按位与过程 → 遇重叠前缀明确引用最长前缀匹配 → 准确识别未命中走默认路由。</p>
      <p><span class="red">易错避坑：</span>① 表中把短前缀（如 /22）写在长前缀（如 /24）上面，命中即停没往下查；② 掩码 192(<code>11000000₂</code>) 覆盖 0~63，90 落入 64~127 并不匹配 <code>.0/26</code>！</p>
    </div>
  </div>
  <div class="pfoot">第 5 页 / 共 6 页</div>
</div>

<!-- ==================== PAGE 6 ==================== -->
<div class="page">
  <div class="sec-h">四、15 类题型解法指南（No.11 ~ No.15）</div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill">No.11</span>给定多站码片序列与合成向量，利用 CDMA 内积运算解码发送站与发送比特</div>
      <span class="ch-tag">第 2 章 · 4分稳拿题</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给多站 ±1 码片与叠加向量 <code>R</code> 问谁发了 1 或 0；或给各站发送比特求合成 <code>R</code>。</p>
      <p><b>标准 3 步解法：</b>① 数清码片长度 <code>m</code>（常见 8 或 4）。② 逐站算规格化内积 <code>(S_i·R)/m</code>（遇 <code>R</code> 中为 0 的位可跳过加速）：<b>+1→发1，-1→发0，0→未发送</b>。③ 5 秒反向验算：把判出“发 1 加原码片、发 0 减原码片”按位相加，必严丝合缝等于 <code>R</code>！</p>
      <p><b>建议得分点：</b>每站完整写出内积演算式 ÷m → 准确区分 -1(发0) 与 0(未发)。<span class="red"> 避坑：</span>盯紧负负得正（如 (-1)×(-3)=+3），以及 4 位码片别习惯性除以 8！</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill">No.12</span>给定链路距离、传播速率与数据率，计算发送/传播时延及 CSMA/CD 最短帧长与退避时间</div>
      <span class="ch-tag">第 1/3 章 · 3.5分高频</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>求发送/传播时延、电路 vs 分组交换总时延、CSMA/CD 最短帧长 <code>L_min</code> / 最大缆长 <code>d_max</code>、截断二进制指数退避区间与等待时间。</p>
      <p><b>标准 3 步解法：</b>① <b>全换基本国际单位</b>（B×8→bit，km×10³→m，k/M/G→10³/10⁶/10⁹）。② <b>分清公式</b>：<code>t_send=L/R</code>，<code>τ=d/v</code>；CSMA/CD 必乘 2 得争用期 <code>2τ</code>，<code>L_min=2τ·R</code>，反推 <code>d_max=L_min·v/(2R)</code>。③ <b>退避</b>：1 争用期 = <code>512/R</code>（10M 为 51.2μs，100M 为 5.12μs），第 c 次碰撞 <code>k=min(c,10)</code>，<code>r∈{{0..2^k-1}}</code>，满 16 次放弃。</p>
      <p><b>建议得分点：</b>单位换算无误 → 争用期不忘乘 2 → 分组交换中间节点用 <code>k-1</code>。<span class="red"> 避坑：</span>提高带宽不能减小传播时延；理论最短帧算得 250 bit 不要强行改成 64 B。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill">No.13</span>给定信道带宽、电平级数与信噪比，应用奈氏准则与香农公式计算极限容量/带宽/信噪比</div>
      <span class="ch-tag">第 2 章 · 2.5分高频</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给带宽 <code>W</code>、信噪比（dB 或比值）或几进制电平 <code>V</code>，求极限速率/所需带宽/所需信噪比。</p>
      <p><b>标准 3 步解法：</b>① 先把 dB 转真实比值：<code>S/N = 10^(dB/10)</code>（30dB→1000, 40dB→10000）。② 选公式：无噪给 V 用奈氏 <code>2W·log₂V</code>；有噪给 S/N 用香农 <code>W·log₂(1+S/N)</code>；<b>二者同时给出必须双算取较小值</b>！③ 换底速算：<code>log₂(x) = lg(x)/0.30103</code>（<code>log₂10≈3.3219</code>）。</p>
      <p><b>建议得分点：</b>dB 正确转倍率 → 公式移项与对数准确 → 双限正确取小。<span class="red"> 避坑：</span>严禁直接把 40 dB 代成 40；2017 民间答案把 30000 漏写一 0 算错成 225.77 Hz（正解 2257.70 Hz）！</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill">No.14</span>给定信息比特串，确定海明码校验位数、构造偶校验海明码并完成单比特纠错</div>
      <span class="ch-tag">第 3 章 · 考纲单列备考</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>求 k 位信息所需最少校验位数 r、构造单比特纠错海明码、由接收码字求校正因子 S 纠错、算检/纠 d 位错码距。</p>
      <p><b>标准 4 步解法（严格按本课 PPT03/作业2 约定）：</b>① 解 <code>2^r ≥ k+r+1</code> 定最小 r，总长 <code>n=k+r</code>。② <b>排位号（高→低：n, n-1, …, 2, 1）</b>，校验位放 <code>2^m</code> 位(8,4,2,1)，原信息从左到右顺填剩余格。③ 位号拆成 8/4/2/1 之和分组，每组做<b>偶校验异或</b>（奇数个 1 得 1、偶数个 1 得 0）填校验位。④ 接收端每组（<b>含校验位自身</b>）异或得 <code>S_m</code>，按高位到低位拼成 <code>S=S3S2S1S0</code>，非 0 则十进制值即出错位号，取反并剔除 2^m 校验位即还原！</p>
      <p><b>建议得分点：</b>r 与码距正确 → 位号方向 11→1 一致 → 偶校验组与 S 拼接顺序正确。<span class="red"> 避坑：</span>左右位号勿倒排；校正因子高位 S3 在左、低位 S0 在右；纠错后如求原信息别忘删校验位。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill">No.15</span>给定 PPP 帧数据字段，执行异步字符填充与同步 0 比特填充的封装与还原</div>
      <span class="ch-tag">第 3 章 · 考纲双列</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>十六进制字节流（含 7D/7E/5E/5D/&lt;20）做异步字节填充/还原；纯 0/1 串（含连续 5 个 1）做同步 0 比特填充/还原。</p>
      <p><b>标准 2 套口诀：</b>① <b>字节填充</b>：发送时 <code>7E→7D 5E</code>、<code>7D→7D 5D</code>、控制字符 <code>x &lt; 0x20 → 7D (x⊕0x20)</code>，单独 <code>5E/5D</code> 不动！接收时从左到右两两配对：删 <code>7D</code> 并把后一字节与 <code>0x20</code> 异或，不重复消耗。② <b>0 比特填充</b>：发送逢<b>连续 5 个 1</b>必立刻插 1 个 0（即使后面原本就是 0 或在串尾也要插！插完计数清零）；接收逢<b>连续 5 个 1</b>删后面紧跟的那 1 个 0。</p>
      <p><b>建议得分点：</b>准确识别填充类型 → 字节转义含 &lt;0x20 且不误转普通字节 → 0 比特边界（连续 5 个 1 后接 0 或串尾）不漏插。</p>
    </div>
  </div>

  <div class="box warn" style="margin-bottom:0;">
    <b style="color:#991b1c;">五、考场 5 维“救命自查清单”（交卷前最后 3 分钟必核！）</b>
    <ul class="compact" style="font-size:7.6pt;">
      <li><b>查单位</b>：B→bit 乘 8 了吗？dB→S/N 用 <code>10^(dB/10)</code> 了吗？单程时延→RTT/争用期乘 2 了吗？波特率单位写 Baud 了吗？</li>
      <li><b>查 8 的倍数与二次分片</b>：IP 分片非末片数据长能被 8 整除吗？片偏移除以 8 了吗？二次分片原 MF=1 的末子片 MF 保持 1 了吗？</li>
      <li><b>查子网对齐与全0全1</b>：VLSM 从大到小切了吗？WAN /30 加上了吗？可用主机减 2 了吗？有类子网数按本课口径减 2 了吗？</li>
      <li><b>查 TCP 序号</b>：第三次纯 ACK 握手不占号（首数据仍 x+1）？纯 ACK 方 seq 不变？两个 FIN 各占 1 号？第 k 轮问 ssthresh 时该轮后拥塞尚未发生？</li>
      <li><b>查网桥/RIP 经典坑</b>：网桥只学源不学目、同口丢弃另一桥收不到？RIP 邻居表全部 +1、同下一跳变大必改、等距不同下一跳保留原项？</li>
    </ul>
  </div>
  <div class="pfoot">第 6 页 / 共 6 页</div>
</div>

</body>
</html>
"""

SRC_HTML_PATH = os.path.join(BASE_DIR, "summary_source.html")
OUT_PDF_PATH = os.path.join(os.path.dirname(BASE_DIR), "全局总结.pdf")

with open(SRC_HTML_PATH, "w", encoding="utf-8") as f:
    f.write(SUMMARY_HTML)

cmd = [
    "google-chrome",
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--no-pdf-header-footer",
    f"--print-to-pdf={OUT_PDF_PATH}",
    f"file://{SRC_HTML_PATH}",
]
res = subprocess.run(cmd, capture_output=True, text=True)
if res.returncode != 0:
    print("CHROME ERROR:", res.stderr)
    sys.exit(1)

print(f"SUCCESS: Generated {OUT_PDF_PATH}")
