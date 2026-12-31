# -*- coding: utf-8 -*-
"""Build the <= 6-page A4 exam summary PDF (全局总结.pdf) via headless Chrome.
Synced 100% with S15 latest focus slides (No.1-14 Red Major, No.15-17 Black, 3 Drawing Must-Knows, 15 Mandatory Vocab).
"""

import os
import subprocess
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE_DIR)
from svg_helpers import svg_waveform, svg_analog_modulation, svg_cwnd_chart

# Mini illustrative SVGs (do NOT use any test-set sequences!)
MINI_WAVE_DIG = svg_waveform("0110", ("NRZ", "NRZI", "MAN", "DIFF"), "", init_high=True)
MINI_WAVE_ANA = svg_analog_modulation("1010", ("AM", "FM", "APM", "RPM"), "")
MINI_CWND = svg_cwnd_chart(
    [1, 2, 4, 8, 9, 10, 11, 12, 6, 7, 8, 1, 2, 4],
    annotations=[(4, "拐点8", "#059669", -11), (8, "3-ACK→6", "#d97706", -10), (11, "超时→1", "#dc2626", -10)],
    title="TCP Reno 拥塞控制曲线示意",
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
  margin: 7.5mm 9.5mm 8mm 9.5mm;
}}
* {{ box-sizing: border-box; }}
body {{
  margin: 0;
  font-family: "Noto Sans CJK SC", "Noto Sans CJK HK", "Microsoft YaHei", sans-serif;
  font-size: 7.8pt;
  line-height: 1.32;
  color: #19363b;
}}
.page {{
  page-break-after: always;
  break-after: page;
  position: relative;
}}
.page:last-child {{
  page-break-after: auto;
  break-after: auto;
}}
.banner {{
  background: #103f40;
  color: #ffffff;
  border-radius: 6px;
  padding: 6px 11px;
  margin-bottom: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}}
.banner h1 {{ margin: 0; font-size: 13.2pt; letter-spacing: 0.3px; }}
.banner .meta {{ font-size: 7.1pt; opacity: 0.94; text-align: right; line-height: 1.35; }}

.sec-h {{
  font-size: 9pt;
  font-weight: 800;
  color: #103f40;
  border-left: 3.5px solid #14685f;
  padding: 2px 7px;
  margin: 4px 0 3.5px;
  background: #edf5f0;
  border-radius: 0 4px 4px 0;
}}
table {{
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 4px;
  font-size: 7.05pt;
  line-height: 1.24;
}}
th, td {{
  border: 0.6px solid #cbd5e1;
  padding: 2px 4px;
  text-align: left;
  vertical-align: top;
}}
th {{
  background: #d5e1dc;
  color: #19363b;
  font-weight: 700;
}}
tr:nth-child(even) td {{ background: #f4f6f5; }}
code {{
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  background: #f1f5f9;
  padding: 0 2.5px;
  border-radius: 2px;
  font-size: 6.9pt;
}}
.grid2 {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5.5px;
  margin-bottom: 4px;
}}
.grid3 {{
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 5px;
  margin-bottom: 4px;
}}
.box {{
  border: 0.8px solid #cbd5e1;
  border-radius: 5px;
  padding: 4px 6px;
  background: #ffffff;
}}
.box.warn {{
  border-color: #fca5a5;
  background: #fef2f2;
}}
.box.draw-box {{
  border: 1.1px solid #fb923c;
  background: #fff7ed;
}}
.box.vocab-box {{
  border: 1px solid #f59e0b;
  background: #fffbeb;
}}
.t-card {{
  border: 0.8px solid #cbd5e1;
  border-radius: 5px;
  margin-bottom: 7.5px;
  overflow: hidden;
  page-break-inside: avoid;
}}
.t-card.is-draw {{
  border-left: 3.5px solid #ea580c;
}}
.t-head {{
  background: #f1f5f9;
  border-bottom: 0.6px solid #cbd5e1;
  padding: 3.5px 7px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4px;
}}
.t-title {{
  font-weight: 800;
  font-size: 8.3pt;
  color: #19363b;
}}
.pill {{
  display: inline-block;
  font-size: 6.7pt;
  font-weight: 800;
  padding: 0.5px 4.5px;
  border-radius: 999px;
  background: #103f40;
  color: #fff;
  margin-right: 3px;
}}
.pill.top {{ background: #dc2626; }}
.pill.mid {{ background: #14685f; }}
.pill.blk {{ background: #50666a; }}
.tag-red {{
  display: inline-block; font-size: 6.3pt; font-weight: 800;
  background: #fee2e2; color: #b91c1c; border: 0.5px solid #fca5a5;
  padding: 0 3.5px; border-radius: 3px; margin-right: 2px;
}}
.tag-blk {{
  display: inline-block; font-size: 6.3pt; font-weight: 700;
  background: #f1f5f9; color: #50666a; border: 0.5px solid #cbd5e1;
  padding: 0 3.5px; border-radius: 3px; margin-right: 2px;
}}
.tag-draw {{
  display: inline-block; font-size: 6.3pt; font-weight: 800;
  background: #ffedd5; color: #c2410c; border: 0.6px solid #fb923c;
  padding: 0 3.5px; border-radius: 3px; margin-right: 2px;
}}
.tag-chart {{
  display: inline-block; font-size: 6.3pt; font-weight: 700;
  background: #eef2ff; color: #4338ca; border: 0.5px solid #c7d2fe;
  padding: 0 3.5px; border-radius: 3px; margin-right: 2px;
}}
.ch-tag {{
  font-size: 6.6pt;
  color: #50666a;
  font-weight: 600;
  white-space: nowrap;
}}
.t-body {{
  padding: 4.5px 7px;
  font-size: 8.0pt;
  line-height: 1.40;
}}
.t-body p {{ margin: 0 0 2.6px; }}
.t-body p:last-child {{ margin-bottom: 0; }}
.red {{ color: #b91c1c; font-weight: 700; }}
.svg-mini svg {{
  width: 100%;
  height: auto;
  max-height: 158px;
  display: block;
}}
.pfoot {{
  text-align: right;
  font-size: 6.7pt;
  color: #64748b;
  margin-top: 2px;
}}
ul.compact {{ margin: 1.5px 0 0; padding-left: 12px; }}
ul.compact li {{ margin-bottom: 1.5px; }}

@page {{
  margin:12mm 11mm 9mm;
  @top-left {{ content:"计算机网络　/　考前速记"; color:#087568; font:bold 10pt "Noto Sans CJK SC" }}
  @top-right {{ content:counter(page) " / " counter(pages); color:#087568; font:10pt "Noto Sans CJK SC" }}
}}
.banner,.doc-header {{background:#113d42;border-radius:0}}
h2,.sec-h {{color:#11685b;border-bottom:1px solid #a1bcb6;background:white}}
th {{background:#edf5f0;color:#11685b}}
.tb-title,.t-title,h3 {{color:#11685b}}

.pfoot {{ display:none }}
.sec-h {{font-size:11pt;padding:5px 0;border-left:0}}
.page:not(:first-child)>.sec-h:first-child {{background:#113d42;color:white;padding:9px 12px;font-size:13pt}}
.page:nth-child(2) {{font-size:8.9pt;line-height:1.48}}
.page:nth-child(4) .t-body {{font-size:9pt;line-height:1.42}}
.page:nth-child(4) .t-card {{padding:5px;margin-bottom:5px}}
.page:last-child .t-body {{font-size:10.5pt}}
.page:last-child .box {{font-size:9.5pt;line-height:1.5}}
.t-body {{font-size:9.6pt;line-height:1.52}}
.t-title {{font-size:11pt}}
.t-card {{padding:8px;margin-bottom:8px}}
table {{font-size:7.35pt}}
.svg-mini svg {{max-height:195px}}
.t-card,.t-card.is-draw {{border:0;border-top:1px solid #a1bcb6;border-radius:0;background:white}}
.t-body p>b:first-child,.t-card .t-title {{color:#11685b}}
.pill.top,.pill.mid,.pill.blk {{background:#113d42;border-radius:0}}
</style>
</head>
<body>

<!-- ==================== PAGE 1 ==================== -->
<div class="page">
  <div class="banner">
    <div>
      <h1>计算机网络　考前速记</h1>
      <div style="font-size:7.4pt;margin-top:1.5px;">上海大学 08305095 · 对齐最新课堂划重点（S15 红字=大题）· 3类必考画图 · 15词必背默写</div>
    </div>
    <div class="meta">
      第 2 页查协议与默写，第 3–6 页查解法<br>
      No.1–14 红字大题 | No.15–17 黑字客观/小题
    </div>
  </div>

  <div class="sec-h">01–17　复习顺序与画图要求</div>
  <table>
    <tr><th style="width:32px;">排名</th><th>题型与任务</th><th style="width:88px;">考情 / 画图标记</th><th style="width:118px;">S15 划重点与真题证据</th></tr>
    <tr><td><b>No.1</b></td><td>子网划分、CIDR 变长前缀分配（VLSM）与路由聚合</td><td><span class="tag-red">红字大题</span><span class="tag-chart">拓扑</span></td><td>第4章-3红；2017卷14分</td></tr>
    <tr><td><b>No.2</b></td><td>IP 数据报分片操作（含协议字段值、TCP/UDP 封装与二次分片）</td><td><span class="tag-red">红字大题</span></td><td>第4章-4红；大纲3行详述</td></tr>
    <tr><td><b>No.3</b></td><td>TCP 拥塞控制曲线绘制、cwnd/ssthresh 与阶段判定</td><td><span class="tag-red">红字大题</span><span class="tag-draw">画图</span></td><td>第5章-6红；2017卷6分图</td></tr>
    <tr><td><b>No.4</b></td><td>TCP 连接建立/传送/释放时序（SYN/ACK/FIN/seq/ack）与滑动窗口</td><td><span class="tag-red">红字大题</span><span class="tag-draw">画图</span></td><td>第5章-3、5红；作业4×3</td></tr>
    <tr><td><b>No.5</b></td><td>以太网交换机（VLAN）与透明网桥自学习转发表、转发/丢弃</td><td><span class="tag-red">红字大题</span><span class="tag-chart">图表</span></td><td>第3章-6红；2017卷8分</td></tr>
    <tr><td><b>No.6</b></td><td>CRC 循环冗余校验码计算与传输差错判定</td><td><span class="tag-red">红字大题</span></td><td>第3章-2红；2017卷6分</td></tr>
    <tr><td><b>No.7</b></td><td>模拟带通调制（AM/FM/绝对PM/相对PM）与数字基带编码波形图</td><td><span class="tag-red">红字大题</span><span class="tag-draw">画图</span></td><td>第2章-5红；2017卷6分图</td></tr>
    <tr><td><b>No.8</b></td><td>RIP 距离向量路由表更新算法（含 RIP/OSPF/BGP 对比）</td><td><span class="tag-red">红字大题</span><span class="tag-chart">图表</span></td><td>第4章-6红；2017卷5分</td></tr>
    <tr><td><b>No.9</b></td><td>路由器转发过程（按位与及最长前缀匹配确定下一跳）</td><td><span class="tag-red">红字大题</span></td><td>第4章-2红；2017卷4分</td></tr>
    <tr><td><b>No.10</b></td><td>ARP 协议与跨路由转发（IP 地址与 MAC 地址逐跳变化及缓存）</td><td><span class="tag-red">红字大题</span><span class="tag-chart">拓扑</span></td><td>第4章-5红；新增独立专项</td></tr>
    <tr><td><b>No.11</b></td><td>CDMA 码片内积运算解码发送站与发送比特（含分组/合成）</td><td><span class="tag-red">红字大题</span></td><td>第2章-6红(板书)；2017卷4分</td></tr>
    <tr><td><b>No.12</b></td><td>发送/传播时延计算及 CSMA/CD 争用期、有效帧长与退避时间</td><td><span class="tag-red">红字大题</span></td><td>第2章-4 &amp; 第3章-4双红</td></tr>
    <tr><td><b>No.13</b></td><td>码元速率、数据速率、奈奎斯特定理与香农公式极限计算</td><td><span class="tag-red">红字大题</span></td><td>第2章-1红；2017卷2.5分</td></tr>
    <tr><td><b>No.14</b></td><td>分层协议封装与传输效率计算（含反求载荷与分段/分片效率）</td><td><span class="tag-red">红字大题</span></td><td>第1章-4红；作业1原题1-19</td></tr>
    <tr><td><b>No.15</b></td><td>全纲黑字概念、PDU/SDU、T1/E1、协议字段、端口、多播MAC与15词默写</td><td><span class="tag-blk">黑字客观</span></td><td>全卷小题~34分；零基础第1站</td></tr>
    <tr><td><b>No.16</b></td><td>海明码校验位数确定、偶校验编码与单比特纠错</td><td><span class="tag-blk">黑字降级</span></td><td>第3章-3黑；非红字大题</td></tr>
    <tr><td><b>No.17</b></td><td>PPP 异步字节（字符）填充与同步 0 比特填充封装还原</td><td><span class="tag-blk">黑字小题</span></td><td>第3章-1黑；2017卷1分</td></tr>
  </table>

  <div class="sec-h">二、全科必背核心公式总表（含符号、单位与边界条件）</div>
  <table>
    <tr><th style="width:90px;">考点模块</th><th style="width:205px;">核心公式</th><th>符号说明、单位与边界条件</th></tr>
    <tr><td><b>分层传输效率</b></td><td><code>η = L_app / (L_app + H_total) × 100%</code><br>反求：<code>L_app ≥ [η₀/(1-η₀)]·H_total</code>；n层：<code>M/(M+nh)</code></td><td>TCP(20)+IP(20)+以太网(18)=<b>58B</b>；UDP(8)+IP(20)+以太网(18)=<b>46B</b>；TCP分段每段加58B，IP分片UDP首部只加1次！</td></tr>
    <tr><td><b>时延与交换对比</b></td><td><code>t_send = L / R</code>；<code>τ = d / v</code><br><code>T_电路=s+x/b+kd</code>；<code>T_分组=x/b+(k-1)p/b+kd</code></td><td><code>L,x,p</code> 用 <b>bit</b>（1B=8bit）；<code>R,b</code> 用 <b>bit/s</b>（k=10³,M=10⁶,G=10⁹）；铜/光纤 <code>v≈2×10⁸ m/s</code>；<code>k</code> 段链路有 <b>k-1</b> 节点。</td></tr>
    <tr><td><b>奈氏与香农公式</b></td><td><code>B_max=2W</code>；<code>C_Nyq=2W·log₂V</code>；<code>R=B·log₂M</code><br><code>C_Shan=W·log₂(1+S/N)</code>；<code>S/N=10^(dB/10)</code></td><td><code>W</code> 带宽(Hz)，<code>V</code> 电平级数，<code>S/N</code> 无量纲功率比（<b>严禁直接把 dB 代入 log₂</b>！）。同时给 <code>V</code> 与 <code>S/N</code> 取 <code>min(C_Nyq,C_Shan)</code>。</td></tr>
    <tr><td><b>CDMA 解码</b></td><td><code>(S_i · R) / m ∈ {{+1, -1, 0}}</code></td><td><code>m</code> 码片长（8或4）；<code>+1</code>发1，<code>-1</code>发0，<code>0</code>未发；正交 <code>S_i·S_j=0</code>。</td></tr>
    <tr><td><b>CSMA/CD 退避</b></td><td>争用期 <code>2τ=2d/v</code>；<code>L_min=2τ·R</code>；<code>t_退=r·512/R</code></td><td>10M以太网 <code>2τ=51.2μs, L_min=64B</code>；<code>r∈{{0..2^k-1}}</code>，<code>k=min(c,10)</code>，满 <b>16次</b>丢弃。</td></tr>
    <tr><td><b>IP 子网与 CIDR</b></td><td><code>h=32-n</code>；可用主机 <code>2^h-2</code>；有类可用子网 <code>2^s-2</code><br>步长 <code>= 256 - 掩码变化字节</code></td><td>按本课口径全0全1子网不分配；主全0网络地址、主全1广播地址不可分主机；路由器接口占1IP；WAN点对点用 <code>/30</code>。</td></tr>
    <tr><td><b>IP 数据报分片</b></td><td><code>D_max = ⌊(MTU - H_IP)/8⌋ × 8</code><br><code>片偏移 = 起始字节偏移 / 8</code></td><td><code>H_IP</code>默认20B；应用层加 <code>TCP(20B)/UDP(8B)</code> 且仅放第1片；非末片数据必为<b>8的倍数</b>；二次分片保留原 <code>MF</code>。</td></tr>
    <tr><td><b>ARQ 与 TCP 窗口</b></td><td>GBN: <code>W_T≤2^n-1, W_R=1</code>；SR: <code>W_T=W_R≤2^(n-1)</code><br>吞吐量 <code>≤ (Window_B×8)/RTT</code>；<code>swnd=min(cwnd,rwnd)</code></td><td>TCP累计确认 <code>ack=期望下一字节</code>；纯ACK不占号，<code>SYN=1/FIN=1</code> 各占 <b>1</b> 号；<code>RTT=2×单程时延</code>；旧ACK不回退左沿。</td></tr>
    <tr><td><b>TCP 拥塞控制</b></td><td>慢开始(<code>cwnd&lt;ssthresh</code>): <code>×2</code>；拥避(<code>≥</code>): <code>+1</code></td><td>超时：<code>ssthresh=⌊cwnd/2⌋, cwnd=1</code>；3-ACK(Reno)：<code>ssthresh=⌊cwnd/2⌋, cwnd=ssthresh</code> 直接拥塞避免。</td></tr>
    <tr><td><b>海明码与码距</b></td><td>检<code>d</code>错:<code>d_min≥d+1</code>；纠<code>d</code>错:<code>2d+1</code>；<code>2^r≥k+r+1</code></td><td>校验位放 <code>2^m</code> 位(1,2,4,8…)；本课高位在左、低位(1)在右、<b>偶校验</b>。</td></tr>
  </table>
  <div class="pfoot">第 1 页 / 共 6 页</div>
</div>

<!-- ==================== PAGE 2 ==================== -->
<div class="page">
  <div class="sec-h">三、必背核心概念、协议对比与老师锁定 15 个概念默写清单</div>

  <div class="grid2">
    <div class="box">
      <b>1. 体系结构、PDU/SDU 与交换方式（第 1 章）</b>
      <ul class="compact">
        <li><b>协议三要素</b>：<b>语法</b>（格式）、<b>语义</b>（动作含义）、<b>同步</b>（时序）。<b>协议水平</b>（对等层），<b>服务垂直</b>（下层经逻辑接口 <b>SAP</b> 向上提供）。</li>
        <li><b>PDU vs SDU</b>：<b>PDU（协议数据单元）</b>= 对等层传送单位；<b>SDU（服务数据单元）</b>= 相邻层经接口交换单位（可多 SDU 合 1 PDU 或 1 拆多）。</li>
        <li><b>五层栈</b>：物理(比特)→链路(帧)→网络(分组/IP报)→运输(TCP段/UDP报)→应用(报文)；OSI 上三层应用、表示、会话合为五层栈的应用层；TCP/IP 四层再合并底两层为网络接口层。</li>
        <li><b>三种交换</b>：电路(独占时延稳)、报文(整报转发延迟大)、<b>分组交换</b>(流水线共享带宽，最适突发)。</li>
      </ul>
    </div>
    <div class="box">
      <b>2. 物理层介质、T1/E1、PCM 与调制（第 2 章）</b>
      <ul class="compact">
        <li><b>物理层四特性</b>：机械、电气、功能、过程。光纤：<b>单模优于多模</b>（无模间色散、衰减小、传更远）。</li>
        <li><b>PCM 脉冲编码调制三步</b>：<b>采样→量化→编码</b>（话音 8kHz×8bit=64kb/s）。</li>
        <li><b>T1 与 E1 系统（S15 必背）</b>：北美 <b>T1 = 24 路 = 1.544 Mbit/s</b>；欧洲与我国 <b>E1 = 30 路 = 2.048 Mbit/s</b>（32时隙）。</li>
        <li><b>基带 vs 带通</b>：基带画方波（NRZ/NRZI/RZ/曼彻斯特/差分曼彻斯特）；带通画正弦载波（AM/FM/绝对PM/相对PM/QAM）；抗干扰 <b>PM &gt; FM &gt; AM</b>；曼彻斯特波特率 = <b>2×比特率</b>。</li>
      </ul>
    </div>
  </div>

  <div class="grid2">
    <div class="box" style="padding:3px 5px;">
      <b> 数字编码波形约定速查（示例 0110，PPT02/作业1）</b>
      <div class="svg-mini">{MINI_WAVE_DIG}</div>
      <div style="font-size:6.8pt;color:#334155;">NRZ 1高0低；NRZI 1翻0稳；曼彻斯特 <b>0上跳/1下跳</b>；差分 <b>0边界跳/1不跳，中心必跳</b>。</div>
    </div>
    <div class="box" style="padding:3px 5px;">
      <b> 模拟调制波形约定速查（示例 1010，作业1第6题）</b>
      <div class="svg-mini">{MINI_WAVE_ANA}</div>
      <div style="font-size:6.8pt;color:#334155;">AM 1波0平；FM 1密(2T)0疏(1T)；绝对PM <b>1上起0°/0下起180°</b>；相对PM <b>遇0翻180°/遇1稳</b>。</div>
    </div>
  </div>

  <div class="grid2">
    <div class="box">
      <b>3. 链路层设备域隔离、MAC 帧与吉比特以太网（第 3 章）</b>
      <table style="margin:2px 0 3px;font-size:6.9pt;">
        <tr><th>设备</th><th>工作层</th><th>隔冲突域</th><th>隔广播域</th><th>带宽特点</th></tr>
        <tr><td>转发器/集线器</td><td>物理层</td><td>×(1个)</td><td>×(1个)</td><td>共享总带宽</td></tr>
        <tr><td>网桥/交换机</td><td>链路层</td><td><b>✓(每口)</b></td><td>×(1个)</td><td>每口独享带宽</td></tr>
        <tr><td>VLAN(802.1Q)</td><td>链路层</td><td><b>✓</b></td><td><b>✓(每VLAN)</b></td><td>逻辑隔离广播</td></tr>
        <tr><td>路由器</td><td>网络层</td><td><b>✓</b></td><td><b>✓(每口)</b></td><td>隔离ARP/换MAC</td></tr>
      </table>
      <div style="font-size:7pt;"><b>MAC 帧</b>：MAC 48 bit；首部14B+数据<b>46~1500B</b>+FCS 4B = <b>64~1518B</b>。半双工<b>吉比特以太网</b>用<b>载波延伸（填至 512 B）</b>与<b>分组突发（连发短帧至 1500 B）</b>；<b>全双工均不使用</b>！</div>
    </div>
    <div class="box">
      <b>4. 网络层 IP 协议字段值 &amp; 5. 运输层熟知端口（第 4–5 章）</b>
      <div style="font-size:7pt;margin-bottom:2px;"><b>有类 IP</b>：A(1~126,/8)、B(128~191,/16)、C(192~223,/24)、<b>D(224~239多播)</b>；IP 首部 20~60B（4B倍数不足添<b>0</b>，仅校首部）。<b>IP 首部协议字段值（S15 必背）</b>：<code>1=ICMP</code>、<code>2=IGMP</code>、<code>6=TCP</code>、<code>17=UDP</code>、<code>89=OSPF</code>！</div>
      <table style="margin:2px 0 2px;font-size:6.9pt;">
        <tr><th>协议</th><th>端口/层</th><th>协议</th><th>端口/层</th><th>协议</th><th>端口/层</th></tr>
        <tr><td>FTP(控/数)</td><td><b>21/20</b> TCP</td><td>HTTP/HTTPS</td><td><b>80/443</b> TCP</td><td>DNS</td><td><b>53 UDP</b>(主)</td></tr>
        <tr><td>TELNET</td><td><b>23</b> TCP</td><td>SMTP/POP3</td><td><b>25/110</b> TCP</td><td>TFTP/SNMP</td><td><b>69/161 UDP</b></td></tr>
      </table>
      <div style="font-size:7pt;"><b>Socket</b>=<code>(IP:端口)</code>；UDP 首部 <b>8 B</b>，12B 伪首部=源IP(4)+目IP(4)+0(1)+17(1)+UDP长(2)，校 <b>伪首部+首部+数据</b>；ICMP 封于 IP（<code>ping</code> 询问、<code>tracert</code> TTL 触发时间超过）。</div>
    </div>
  </div>

  <div class="box vocab-box" style="margin-bottom:0;">
    <b style="color:#92400e;">⭐ 6. 老师锁定必背 15 个概念默写清单（名词解释唯一必背范围，中英文全称逐词核对！）</b>
    <table style="margin:2.5px 0 0;font-size:6.95pt;">
      <tr><th># 缩写</th><th>英文全称</th><th>中文解释</th><th># 缩写</th><th>英文全称</th><th>中文解释</th></tr>
      <tr><td><b>1. MAC</b></td><td>Medium Access Control</td><td>媒体接入控制</td><td><b>9. CSMA/CD</b></td><td>Carrier Sense Multiple Access with Collision Detection</td><td>载波监听多点接入/碰撞检测</td></tr>
      <tr><td><b>2. IP</b></td><td>Internet Protocol</td><td>网际协议</td><td><b>10. RIP</b></td><td>Routing Information Protocol</td><td>路由信息协议</td></tr>
      <tr><td><b>3. UDP</b></td><td>User Datagram Protocol</td><td>用户数据报协议</td><td><b>11. OSPF</b></td><td>Open Shortest Path <b>First</b>（非Fast）</td><td>开放最短路径优先</td></tr>
      <tr><td><b>4. TCP</b></td><td>Transmission Control Protocol</td><td>传输控制协议</td><td><b>12. BGP</b></td><td>Border Gateway Protocol</td><td>边界网关协议</td></tr>
      <tr><td><b>5. ICMP</b></td><td>Internet Control Message Protocol</td><td>网际控制报文协议</td><td><b>13. CIDR</b></td><td>Classless Inter-Domain Routing</td><td>无分类域间路由选择</td></tr>
      <tr><td><b>6. IGMP</b></td><td>Internet Group Management Protocol</td><td>网际组管理协议</td><td><b>14. DNS</b></td><td>Domain Name System</td><td>域名系统</td></tr>
      <tr><td><b>7. ARP</b></td><td>Address Resolution Protocol</td><td>地址解析协议</td><td><b>15. HTTP</b></td><td>HyperText <b>Transfer</b> Protocol</td><td>超文本传送协议</td></tr>
      <tr><td><b>8. CDMA</b></td><td>Code Division Multiple Access</td><td>码分多址</td><td colspan="3" style="background:#fef3c7;color:#92400e;font-weight:700;">⭐ 仅此 15 词！务必熟背拼写：IGMP(Group Management)、OSPF(First)、HTTP(Transfer)</td></tr>
    </table>
  </div>
  <div class="pfoot">第 2 页 / 共 6 页</div>
</div>

<!-- ==================== PAGE 3 ==================== -->
<div class="page">
  <div class="sec-h">01–04　地址分配、分片与 TCP</div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill top">No.1</span><span class="tag-red">红字</span><span class="tag-chart">拓扑</span>子网划分、CIDR 变长前缀分配（VLSM）与路由聚合</div>
      <span class="ch-tag">第4章-3红 · 14分压轴</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给有类 IP + 掩码（如 <code>255.255.254.0</code>）求子网数/主机数/指定 IP 归属；或给总前缀 + 多个 LAN/WAN 拓扑做 VLSM；或给多条前缀求最大路由聚合。</p>
      <p><b>核心步骤：</b>① <b>传统掩码</b>：变化字节转 8 位二进制定 <code>/n</code>，借位 <code>s=n-默认前缀</code>，主机位 <code>h=32-n</code>；可用子网 <code>2^s-2</code>、可用主机 <code>2^h-2</code>；跨字节主机号须拼合变化字节低位与后继字节。② <b>VLSM 规划</b>：清点全部 LAN（含路由口）与 WAN（点对点 <code>/30</code>）→ <b>需求从大到小排队</b> → 选最小满足 <code>2^h-2≥需求</code> 块（/24=254,/25=126,/26=62,/27=30,/28=14,/29=6,/30=2）→ 验总块和≤总空间 → 顺次切块验“起点整除块大小”。③ <b>聚合/反推</b>：变化字节转二进制找最长公共前缀（非公共清零）；单 IP 反推块则向下取步长 <code>(256-掩码字节)</code> 整数倍得起点。</p>
      <p><b>建议得分点与避坑：</b>借位拆解+对齐分配+WAN /30。<span class="red">坑：</span>忘分 WAN /30；未从大到小切块致起点不对齐；跨字节主机号漏算第 3 字节低位。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill top">No.2</span><span class="tag-red">红字</span>IP 数据报分片操作（含协议字段值、封装协议判断与二次分片）</div>
      <span class="ch-tag">第4章-4红 · 必考实锤</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>出现 MTU、应分几片、求各片总长/数据长/DF/MF/片偏移，或直接给 HTTP/FTP/DNS/TFTP/SNMP 应用层报文大小；或考 IP 协议字段值（1/2/6/17/89）。</p>
      <p><b>核心步骤：</b>① <b>先定原 IP 净荷 <code>L_data</code></b>：应用层先判传输协议（HTTP/FTP/SMTP/POP3/TELNET→<b>TCP +20B</b>；DNS/TFTP/SNMP→<b>UDP +8B</b>）；给 TCP/UDP 数据加 20B/8B；给完整报文段不加；给 IP 总长<b>先减 H_IP</b>。② <b>求 <code>D_max</code></b>：<code>⌊(MTU-H_IP)/8⌋×8</code>（非末片数据长必为 <b>8 的倍数</b>！如 MTU=1000→976B, 800→776B）。③ <b>切分填表</b>：每片总长 = 数据长 + <code>H_IP</code>（传输层首部只放第 1 片）；<code>DF=0</code>，<code>偏移=(原起始字节+相对起始字节)/8</code>；前 k-1 片 <code>MF=1</code>，末片 <code>MF=原MF</code>。</p>
      <p><b>建议得分点与避坑：</b>封装判别+8倍数向下取整+各片偏移与 MF。<span class="red">坑：</span><b>二次分片</b>原 <code>MF=1</code> 的末子片 <code>MF</code> 必须保持 <b>1</b>；非 20B 首部忘加真实 <code>H_IP</code>；偏移忘除以 8。</p>
    </div>
  </div>

  <div class="t-card is-draw">
    <div class="t-head">
      <div class="t-title"><span class="pill top">No.3</span><span class="tag-red">红字</span><span class="tag-draw">必考画图</span>TCP 拥塞控制曲线绘制、cwnd/ssthresh 与阶段判定</div>
      <span class="ch-tag">第5章-6红 · 6分画图大题</span>
    </div>
    <div class="t-body">
      <div class="grid2" style="grid-template-columns:1.38fr 1fr;align-items:center;margin-bottom:0;">
        <div>
          <p><b>识别信号：</b>给 <code>cwnd</code> 轮次表要求<b>画折线图</b>、划慢开始/拥塞避免区间、判 3-ACK 还是超时、求指定轮 <code>ssthresh</code> 与第 M 段所在轮；或给事件正向推演。</p>
          <p><b>核心步骤：</b>① <b>定阶段</b>：翻倍(×2)为慢开始，线性 +1 为拥塞避免；正向推演若 <code>2×cwnd &gt; ssthresh</code>，本轮<b>精准停在 <code>ssthresh</code></b> 不越界！② <b>判事件</b>：骤降回 <b>1</b> = 超时；折半 <code>⌊cwnd/2⌋</code> 后立即 +1 = <b>3-ACK（快重传+快恢复 Reno）</b>。③ <b>查门限</b>：拥塞发生后<b>下一轮起</b>更新为 <code>⌊cwnd/2⌋</code>。④ <b>第 M 段</b>：从第 1 轮逐轮累加 <code>cwnd</code>，首个累计和 ≥ M 即所求轮。</p>
          <p><b>建议得分点与避坑：</b>画坐标轴+标清拐点与阶段。<span class="red">坑：</span>第 k 轮<b>之后</b>拥塞则第 k 轮发送时门限<b>未变</b>（2017卷第22轮正解 21 非 13）；有 <code>rwnd</code> 时 <code>swnd=min(cwnd,rwnd)</code> 封顶。</p>
        </div>
        <div class="svg-mini">{MINI_CWND}</div>
      </div>
    </div>
  </div>

  <div class="t-card is-draw">
    <div class="t-head">
      <div class="t-title"><span class="pill top">No.4</span><span class="tag-red">红字</span><span class="tag-draw">必考画图</span>TCP 连接建立/传送/释放时序（SYN/ACK/FIN/seq/ack）与滑动窗口</div>
      <span class="ch-tag">第5章-3、5红 · 时序画图</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b><b>画三次握手→数据传送→四次挥手垂直时序图</b>并标 <code>SYN/ACK/FIN/seq/ack</code>；给连续报文序号求段长与乱序确认；追踪滑动窗口 <code>[SND.UNA, SND.UNA+rwnd-1]</code>；算 GBN/SR 窗口上限与吞吐量。</p>
      <p><b>核心步骤：</b>① <b>三次握手</b>：<code>SYN=1,seq=x</code>(占1) → <code>SYN=1,ACK=1,seq=y,ack=x+1</code>(占1) → <code>ACK=1,seq=x+1,ack=y+1</code>(<b>纯ACK不占号</b>，首数据仍 <code>seq=x+1</code>！)。② <b>传送与累计确认</b>：段长=<code>下段seq-本段seq</code>；只回纯 ACK 方自身 <code>seq</code> 不变；前段丢时 <code>ack</code> 停在缺口。③ <b>四次挥手（看清谁主动关！）</b>：主动方 <code>FIN=1,ACK=1,seq=u,ack=v</code>(占1) → 被动方 <code>ACK=1,seq=v,ack=u+1</code> → 被动方 <code>FIN=1,ACK=1,seq=w,ack=u+1</code>(占1) → 主动方 <code>ACK=1,seq=u+1,ack=w+1</code> 并等 <b>2MSL</b>。④ <b>窗口与 ARQ</b>：迟到旧 ACK 绝不回退 <code>SND.UNA</code>；GBN <code>W_T≤2^n-1</code>、SR <code>W_T=W_R≤2^(n-1)</code>；吞吐量 <code>(W_B×8)/RTT</code>（单程×2）。</p>
      <p><b>建议得分点与避坑：</b>箭头方向+标志位+两 FIN 各占 1 号。<span class="red">坑：</span>误让纯 ACK 占号；单程时延忘乘 2 变 RTT；遇旧 ACK 退回窗口左沿。</p>
    </div>
  </div>
  <div class="pfoot">第 3 页 / 共 6 页</div>
</div>

<!-- ==================== PAGE 4 ==================== -->
<div class="page">
  <div class="sec-h">05–09　交换、检错、波形与路由</div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.5</span><span class="tag-red">红字</span><span class="tag-chart">图表</span>以太网交换机（VLAN）与透明网桥自学习转发表及转发/丢弃</div>
      <span class="ch-tag">第3章-6红 · 8分大题</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>多网段串联透明网桥 B1/B2 或多口交换机拓扑 + 帧序列填表；集线器/交换机/VLAN 混联求冲突域/广播域/带宽/吞吐量。</p>
      <p><b>核心步骤：</b>① <b>先判谁听见帧</b>：总线上任一站发帧，连在该总线的<b>所有网桥接口</b>均收到（中间网段同时触发左桥口 2 和右桥口 1）。② <b>先学源、后查目</b>：登记 <code>(源MAC, 入口号)</code> → 查目的 MAC：未知向<b>除入口外全口泛洪</b>；已知且异口<b>定向转发</b>；已知且同口<b>丢弃</b>！③ <b>串联阻断</b>：若 B1 丢弃该帧，B2 <b>收不到（不登记）</b>；若 B1 转发到中间 LAN2，B2 仍会学源后再判丢弃。④ <b>VLAN</b>：链路层逻辑隔离广播域，普通交换机不隔广播域。</p>
      <p><b>建议得分点与避坑：</b>只学源地址+准确入口+同口丢弃与串联未收到。<span class="red">坑：</span>误把目的 MAC 写进表；泛洪漏写接路由器的端口；误以为普通交换机能防广播风暴。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.6</span><span class="tag-red">红字</span>CRC 循环冗余校验码计算与传输差错判定</div>
      <span class="ch-tag">第3章-2红 · 6分计算</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给数据串 <code>M</code> 与生成多项式 <code>P(x)</code>（或二进制除数），求 FCS 余数、完整发送帧，并判断某 1~2 位翻转接收端能否检出。</p>
      <p><b>核心步骤：</b>① <code>P(x)</code> 从 <code>x^r</code> 到 <code>x⁰</code> 写 1/0（缺幂补 0，共 <code>r+1</code> 位）。② 数据末尾补 <b>r 个 0</b>。③ <b>模 2 除法</b>：同 0 异 1、绝不借位，留末 <code>r</code> 位余数（不足 <code>r</code> 位<b>左侧补 0</b>）。④ 接收端直接用完整接收帧（<b>不补 0！</b>）或错误多项式 <code>E(x)</code> 模 2 除以 <code>P</code>，余数 ≠ 0 即检出。CRC 仅检错 ≠ 可靠传输。</p>
      <p><b>建议得分点与避坑：</b>除数与补 0 准确+模 2 竖式+保留前导 0。<span class="red">坑：</span>多项式缺项漏 0；模 2 减法借了位；接收端验错时多补了 r 个 0。</p>
    </div>
  </div>

  <div class="t-card is-draw">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.7</span><span class="tag-red">红字</span><span class="tag-draw">必考画图</span>模拟带通调制（AM/FM/绝对PM/相对PM）与数字基带编码波形图</div>
      <span class="ch-tag">第2章-5红 · 6分画图大题</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给比特串画<b>【模拟波形】</b>（AM/FM/绝对PM/相对PM）或<b>【数字波形】</b>（NRZ/NRZI/RZ/曼彻斯特/差分曼彻斯特）；看曼彻斯特波形反译比特；算 QAM 速率。</p>
      <p><b>核心画图口诀（画前必打竖虚线格 + 图旁写清约定）：</b></p>
      <ul class="compact">
        <li><b>① 数字 5 码（PPT02/作业1）</b>：<b>NRZ</b> 1高0低；<b>NRZI</b> 遇1翻/遇0稳；<b>RZ</b> 前半1高0低、后半必归0；<b>曼彻斯特</b>每格独立（<b>0上跳 LH、1下跳 HL</b>）；<b>差分曼彻斯特</b>盯前格尾电平（<b>见 0 左边界跳、见 1 左边界不跳，格正中必跳</b>！）。</li>
        <li><b>② 模拟 4 调制（作业 1 第 6 题）</b>：<b>AM</b> 1 画正弦波、0 画零电平直线；<b>FM</b> 1 画高频密波(2周期)、0 画低频疏波(1周期)；<b>绝对 PM</b> 1 恒 0° 上起、0 恒 180° 下起；<b>相对 PM</b>（作业 1 口径：<b>遇 0 相位翻转 180°、遇 1 保持前相不变</b>——先在每格顶标 0°/180° 再画正弦！）。</li>
        <li><b>③ 反向译码与速率</b>：曼彻斯特反译只看每格正中箭头（忽略边界竖线）；10Mb/s 以太网码元速率 = <b>20 Mbaud</b>；M-QAM 速率 <code>R=B·log₂M</code>。</li>
      </ul>
      <p><b>建议得分点与避坑：</b>写明约定+逐格对齐+连续相同比特相位/跳变无误。<span class="red">坑：</span>差分曼彻斯特连续 00 长得一模一样；相对 PM 连续 00 相位相反、连续 11 相位相同；波特率单位写 <code>Baud</code> 非 <code>bit/s</code>。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.8</span><span class="tag-red">红字</span><span class="tag-chart">图表</span>RIP 距离向量路由表更新算法（含 RIP/OSPF/BGP 对比）</div>
      <span class="ch-tag">第4章-6红 · 5分图表</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给本路由器路由表与邻居 C 发来的 RIP 路由表，求更新后路由表并写理由；对比 RIP/OSPF/BGP 优缺点与机制。</p>
      <p><b>核心步骤：</b>① <b>造中间表</b>：C 发来所有条目距离 <b>+1</b>（≥16 封顶记 <b>16 不可达</b>），下一跳全改 C。② <b>四铁律合并</b>：新网→直加；原下一跳==C→<b>无条件更新</b>（变大或变 16 也必改）；原下一跳≠C→仅当<b>严格更短</b>才替换（<b>等距保留原项！</b>）；未通告项→保留。③ <b>对比</b>：RIP(IGP/距离向量/≤15跳/邻居/<b>UDP 520</b>)、OSPF(IGP/链路状态/代价/全AS/<b>直封IP 89</b>)、BGP(EGP/路径向量/策略/边界/<b>TCP 179</b>)。</p>
      <p><b>建议得分点与避坑：</b>中间表+1(含16封顶)+等距保原项+未通告保留。<span class="red">坑：</span>2017 民间答案 N3 漏加 1 且 N8 错留两条；误以为 OSPF 走 UDP。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.9</span><span class="tag-red">红字</span>路由器转发过程（按位与及最长前缀匹配确定下一跳）</div>
      <span class="ch-tag">第4章-2红 · 4分计算</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给路由表与多个目的 IP 求下一跳；或给路由器直连子网要求自建路由表并转发。</p>
      <p><b>核心步骤：</b>① 心算将路由表按<b>前缀从长到短</b>排序（<code>0.0.0.0/0</code> 默认路由排末）。② <b>速算按位与</b>：255 照抄、0 清零，只把非 255/0 关键字节转二进制做 AND（或查步长区间）。③ 多条命中取<b>前缀最长</b>；全不命中走默认路由。</p>
      <p><b>建议得分点与避坑：</b>写出关键字节按位与+最长前缀匹配依据。<span class="red">坑：</span>未排序表中命中短前缀（如 /22）就停手，漏查下方 /24；自建路由表漏写默认路由。</p>
    </div>
  </div>
  <div class="pfoot">第 4 页 / 共 6 页</div>
</div>

<!-- ==================== PAGE 5 ==================== -->
<div class="page">
  <div class="sec-h">10–14　地址解析与传输计算</div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.10</span><span class="tag-red">红字新增</span><span class="tag-chart">拓扑</span>ARP 协议与跨路由转发（IP 地址与 MAC 地址逐跳变化）</div>
      <span class="ch-tag">第4章-5红 · 独立专项</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给含主机、路由器（及可能含交换机）拓扑与各口 IP/MAC，要求填出每段链路的 <code>(源MAC, 目的MAC, 源IP, 目的IP)</code>、ARP 解析次数、请求/响应帧及缓存表。</p>
      <p><b>核心步骤：</b>① <b>划广播域</b>：以<b>路由器</b>为界（同一 VLAN 内二层交换机透明转发、<b>不改 IP 也不改 MAC、不隔离 ARP 广播</b>！）。② <b>算 ARP 次数</b>：经 <code>m</code> 台路由器 = <code>m+1</code> 段局域网；空缓存下需 <b><code>m+1</code> 次 ARP</b>（已有缓存或回程顺带已学则 0 次）。③ <b>填四元组表</b>：<b>源 IP、目的 IP 全程不变</b>；每经 1 台路由器，<b>源 MAC 换出口 MAC，目的 MAC 换本段下一跳入口（或终点）MAC</b>。④ <b>ARP 帧</b>：请求为<b>广播</b>（目的 MAC=<code>FF-FF-FF-FF-FF-FF</code>，跨网段时查的是<b>本段默认网关 IP</b> 而非远端终点 IP！），响应为<b>单播</b>；IP 首部无“下一跳 IP”字段，靠 ARP 换 MAC 填帧头。</p>
      <p><b>建议得分点与避坑：</b>m+1 次 ARP + 源目 IP 不变 + 源目 MAC 逐跳重封 + 过交换机不变。<span class="red">坑：</span>跨网段 ARP 错查终点 IP；经过交换机误改 MAC；把路由器左口/右口 MAC 写混。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.11</span><span class="tag-red">红字</span>CDMA 码片内积运算解码发送站与发送比特（含分组/合成）</div>
      <span class="ch-tag">第2章-6红 · 4分稳拿</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给多站 ±1 码片与合成序列 <code>R</code> 解码谁发了 1/0；或给各站发送比特正向合成 <code>R</code> 与验证正交性。</p>
      <p><b>核心步骤：</b>① 数清码片长 <code>m</code>（8 或 4）。② 逐站算规格化内积 <code>(S_i·R)/m</code>（遇 0 跳过加速）：<b>+1→发1，-1→发0，0→未发</b>；正向合成时“发 1 加原码片、发 0 减原码片、静默加 0”逐位叠加。③ 5 秒反向累加验算必严丝合缝等于 <code>R</code>！</p>
      <p><b>建议得分点与避坑：</b>逐站写出内积式 ÷m + 区分 -1(发0) 与 0(未发)。<span class="red">坑：</span>负负得正算错符号；4 位码片习惯性错除以 8！</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.12</span><span class="tag-red">红字</span>发送/传播时延计算及 CSMA/CD 争用期、有效帧长与退避时间</div>
      <span class="ch-tag">第2章-4 &amp; 第3章-4双红</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>求发送/传播时延、电路 vs 分组总时延、CSMA/CD 争用期 <code>2τ</code>、最短有效帧长 <code>L_min</code> / 最大缆长 <code>d_max</code>、退避集合与等待时间。</p>
      <p><b>核心步骤：</b>① 全换国际单位（B×8→bit, km×10³→m, k/M/G→10³/10⁶/10⁹）。② <code>t_send=L/R</code>，<code>τ=d/v</code>；CSMA/CD 争用期必乘 2 得 <code>2τ</code>，<code>L_min=2τ·R</code>，反推 <code>d_max=L_min·v/(2R)</code>。③ 退避：1 争用期 = <code>512/R</code>（10M 为 51.2μs，100M 为 5.12μs），第 c 次碰撞 <code>k=min(c,10)</code>，<code>r∈{{0..2^k-1}}</code>，满 16 次放弃报错。</p>
      <p><b>建议得分点与避坑：</b>单位换算+争用期乘2+分组中间节点 <code>k-1</code>。<span class="red">坑：</span>提高带宽不减传播时延；理论最短帧（如 250 bit）别强改成 64 B。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.13</span><span class="tag-red">红字</span>码元速率、数据速率、奈奎斯特定理与香农公式极限计算</div>
      <span class="ch-tag">第2章-1红 · 2.5分高频</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给带宽 <code>W</code>、信噪比（dB 或比值）或几进制电平 <code>V</code>，求最高波特率、最高比特率、最小带宽或最小信噪比。</p>
      <p><b>核心步骤：</b>① 先把 dB 转真实功率比：<code>S/N = 10^(dB/10)</code>（30dB→1000, 40dB→10000）。② 选公式：无噪给 <code>V</code> 用奈氏 <code>2W·log₂V</code>；有噪给 <code>S/N</code> 用香农 <code>W·log₂(1+S/N)</code>；<b>二者同给必须双算取较小值</b>！③ 换底速算：<code>log₂x = lg(x)/0.30103</code>。</p>
      <p><b>建议得分点与避坑：</b>dB 转倍率+移项换底+双限取小。<span class="red">坑：</span>直接把 40 dB 代成 40；2017 民间答案把 30000 漏 0 错算成 225.77 Hz（正解 2257.70 Hz）！</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill mid">No.14</span><span class="tag-red">红字新增</span>分层协议封装与传输效率计算（含反求载荷与分段/分片效率）</div>
      <span class="ch-tag">第1章-4红 · 作业1原题</span>
    </div>
    <div class="t-body">
      <p><b>识别信号：</b>给应用层数据长度与 TCP/UDP/IP/以太网首尾开销，求数据传输效率；或反求效率 ≥ 90%/95% 所需最小应用数据；或给大报文按 MSS 分段/MTU 分片求总效率。</p>
      <p><b>核心步骤：</b>① <b>无选项、不计填充和前导码</b>：TCP(20)+IP(20)+以太网(18)=<b>58 B</b>；UDP(8)+IP(20)+以太网(18)=<b>46 B</b>；n 层每层 h 字节 → <code>M/(M+nh)</code>。② <b>单帧直算</b>：<code>η = L_app / (L_app + H_total) × 100%</code>；反求 <code>L_app ≥ [η₀/(1-η₀)]·H_total</code>（小数向上取整）。③ <b>区分分段与分片</b>：<b>TCP 满段发送 k=⌈L_app/MSS⌉ 段</b>且每段一帧，每段加 58 B（总开销 <code>58k</code>）；<b>UDP 经 IP 按 MTU 分 k 片</b>则 UDP 8 B 只加 1 次，每片加 IP 20 + 以太网 18 = 38 B（总开销 <code>8+38k</code>），分子始终为纯应用数据 <code>L_app</code>！</p>
      <p><b>建议得分点与避坑：</b>开销求和+正确公式+区分分段/分片份数。<span class="red">坑：</span>分子错把 UDP 首部算进应用数据；分母漏加 <code>L_app</code>；以太网 18 B 已含 4 B FCS 勿重复加。</p>
    </div>
  </div>
  <div class="pfoot">第 5 页 / 共 6 页</div>
</div>

<!-- ==================== PAGE 6 ==================== -->
<div class="page">
  <div class="sec-h">15–17　默写与客观题</div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill blk">No.15</span><span class="tag-blk">黑字客观</span>全纲黑字概念、PDU/SDU、T1/E1、协议字段、端口、多播MAC与15词默写</div>
      <span class="ch-tag">第1–5章 · 约34分保底</span>
    </div>
    <div class="t-body">
      <p><b>核心速算与核查：</b>① <b>多播 IP → MAC</b>：首字节 224~239 → 前缀 <code>01-00-5E-</code> → 第 2 字节<b>若 ≥128 则减 128</b> 转 2 位十六进制（必 ≤ <code>7F</code>）→ 第 3、4 字节直转十六进制；丢弃中间 5 位故 <code>2⁵ = 32</code> 个 IP 对 1 个 MAC。② <b>UDP 十六进制首部</b>：每 4 位十六进制切为【源口/目口/总长/检验和】，<b>数据长 = 总长 - 8</b>。③ <b>S15 新增黑字速记</b>：T1=24路 1.544Mb/s、E1=30路 2.048Mb/s；半双工吉比特以太网载波延伸 512B/分组突发 1500B（全双工不用）；IP 协议字段 <code>1=ICMP, 2=IGMP, 6=TCP, 17=UDP, 89=OSPF</code>；必背名词解释精准锁定第 2 页 <b>15 词</b>！</p>
      <p><b>避坑：</b>多播 MAC 忘清第 2 字节最高位；0x40=64 别写 40；IP 填充添 0 非 1；SMTP 发/POP3 收别写反。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill blk">No.16</span><span class="tag-blk">黑字降级</span>海明码校验位数确定、偶校验编码与单比特纠错</div>
      <span class="ch-tag">第3章-3黑 · 小题/防备</span>
    </div>
    <div class="t-body">
      <p><b>核心步骤（PPT03/作业2约定）：</b>① 检 d 错 <code>d_min≥d+1</code>，纠 d 错 <code>2d+1</code>；由 <code>2^r ≥ k+r+1</code> 定最小 <code>r</code>，总长 <code>n=k+r</code>。② 位号<b>高位在左→低位在右（n..1）</b>，校验位放 <code>2^m</code>(8,4,2,1)，信息位顺填余格。③ 按 8/4/2/1 拆位号分组做<b>偶校验异或</b>填校验位。④ 接收端各组（含校验位）异或得 <code>S=S3S2S1S0</code>，十进制即错位号，取反并去校验位还原。<span class="red">避坑：</span>位号勿倒排；S 高位在左。</p>
    </div>
  </div>

  <div class="t-card">
    <div class="t-head">
      <div class="t-title"><span class="pill blk">No.17</span><span class="tag-blk">黑字小题</span>PPP 异步字节（字符）填充与同步 0 比特填充封装还原</div>
      <span class="ch-tag">第3章-1黑 · 1分小题</span>
    </div>
    <div class="t-body">
      <p><b>两套口诀：</b>① <b>字节填充</b>：发 <code>7E→7D 5E</code>、<code>7D→7D 5D</code>、<code>x&lt;0x20→7D (x⊕0x20)</code>，单独 <code>5E/5D</code> 不动；收删 <code>7D</code> 后一字节 <code>⊕0x20</code>。② <b>0 比特填充</b>：发逢<b>连 5 个 1</b> 必立刻插 0（后接 0 或串尾也插！）；收逢连 5 个 1 删紧跟的 0。</p>
    </div>
  </div>

  <div class="sec-h" style="border-left-color:#ea580c;background:#fff7ed;color:#9a3412;">五、三类画图题的检查步骤</div>
  <div class="grid3">
    <div class="box draw-box">
      <b style="color:#c2410c;">1. No.7 模拟与数字波形图</b>
      <ul class="compact">
        <li><b>必做</b>：尺打等宽竖虚线格，顶行对齐写 0/1，图旁写 1 句约定（曼彻斯特下跳=1；相对 PM 遇0翻180°）。</li>
        <li><b>数字查验</b>：差分曼彻斯特检查每格正中必有竖跳。</li>
        <li><b>模拟查验</b>：FM 统一 1画2周期/0画1周期；PM 先在格顶标 0°/180° 再下笔！</li>
      </ul>
    </div>
    <div class="box draw-box">
      <b style="color:#c2410c;">2. No.3 TCP 拥塞控制曲线</b>
      <ul class="compact">
        <li><b>必做</b>：横轴标“传输轮次(RTT)”、纵轴标“cwnd(MSS)”，画虚线标明各阶段 <code>ssthresh</code>。</li>
        <li><b>拐点标注</b>：标清慢开始(指数曲线)、拥塞避免(斜率+1直线)、3-ACK 折半点、超时掉回 1 点。</li>
        <li><b>截停防错</b>：慢开始翻倍遇门限精准停在门限！</li>
      </ul>
    </div>
    <div class="box draw-box">
      <b style="color:#c2410c;">3. No.4 TCP 连接/释放时序图</b>
      <ul class="compact">
        <li><b>必做</b>：画左右两条竖直时间轴（标客户端 A / 服务器 B），用斜向下箭头表示发送与接收。</li>
        <li><b>箭头标注</b>：每根箭头上方写全 <code>SYN/ACK/FIN、seq、ack</code>（数据段加注字节数与区间）。</li>
        <li><b>关键核查</b>：握手3纯ACK不占号；看清谁主动发第1个 FIN；两 FIN 各占 1 号！</li>
      </ul>
    </div>
  </div>

  <div class="box warn" style="margin-bottom:0;">
    <b style="color:#991b1c;">六、交卷前最后 3 分钟 · 6 维“救命自查清单”</b>
    <ul class="compact" style="font-size:7.2pt;">
      <li><b>1. 查单位与换算</b>：B→bit 乘 8 了吗？dB→S/N 用 <code>10^(dB/10)</code> 了吗？单程时延→RTT/争用期乘 2 了吗？波特率写 <code>Baud</code> 了吗？</li>
      <li><b>2. 查 IP 分片与传输效率</b>：非末片数据长是 8 的倍数吗？偏移除以 8 了吗？二次分片原 MF=1 末子片保 1 了吗？传输效率分子是纯应用数据 <code>L_app</code> 吗？</li>
      <li><b>3. 查子网与 ARP</b>：VLSM 从大到小且加上 WAN <code>/30</code> 了吗？跨路由 ARP 次数 = <code>m+1</code> 且跨网段查的是网关 IP、经过交换机 MAC 没改吗？</li>
      <li><b>4. 查 TCP 序号与拥塞</b>：握手 3 纯 ACK 没占号吗？两 FIN 各占 1 号吗？拥塞发生在第 k 轮之后则第 k 轮 ssthresh 未变吗？</li>
      <li><b>5. 查画图与表项</b>：波形图写明本课跳变/相位约定了吗？RIP 等距不同下一跳保留原项、未通告项没删吗？网桥/交换机只学了源 MAC 吗？</li>
      <li><b>6. 查 15 个必背默写词</b>：<code>OSPF</code> 尾词 <b>First</b>、<code>HTTP</code> 中词 <b>Transfer</b>、<code>IGMP</code> 中词 <b>Group Management</b> 拼写零失误吗？</li>
    </ul>
  </div>
  <div class="pfoot">第 6 页 / 共 6 页</div>
</div>

</body>
</html>
"""

SRC_PATH = os.path.join(BASE_DIR, "summary_source.html")
PDF_PATH = os.path.join(os.path.dirname(BASE_DIR), "全局总结.pdf")

with open(SRC_PATH, "w", encoding="utf-8") as f:
    f.write(SUMMARY_HTML)

cmd = [
    "google-chrome",
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--no-pdf-header-footer",
    f"--print-to-pdf={PDF_PATH}",
    f"file://{SRC_PATH}",
]
res = subprocess.run(cmd, capture_output=True, text=True)
if res.returncode != 0:
    print("Chrome stderr:", res.stderr)
    sys.exit(res.returncode)

print(f"SUCCESS: Wrote {PDF_PATH} ({os.path.getsize(PDF_PATH)/1024:.1f} KB)")
