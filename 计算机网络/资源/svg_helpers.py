# -*- coding: utf-8 -*-
"""Offline inline SVG generators for Computer Networks review workbook & summary PDF."""


import math


def svg_waveform(bits, modes=("NRZ", "MAN", "DIFF"), title="", init_high=True):
    """
    Generate crisp inline SVG baseband waveforms matching Prof. Liu Tong's PPT02 & HW1 conventions:
    - NRZ:  1 = High (+V), 0 = Low (-V)
    - NRZI: 1 = toggle level at bit start, 0 = keep previous level (HW1 Q7)
    - RZ:   1 = High first half then 0, 0 = Low first half then 0
    - MAN (Manchester, PPT02): 0 = Low->High (upward mid-bit transition), 1 = High->Low (downward mid-bit transition)
    - DIFF (Differential Manchester, PPT02): always mid-bit transition; bit-start transition = 0, no start transition = 1
    """
    n = len(bits)
    left = 88
    bw = 44
    w = left + n * bw + 20
    row_h = 62
    top = 34
    h = top + len(modes) * row_h + 14

    labels = {
        "NRZ": "不归零 (NRZ)",
        "NRZI": "不归零反转(NRZI)",
        "RZ": "归零码 (RZ)",
        "MAN": "曼彻斯特",
        "DIFF": "差分曼彻斯特",
    }
    colors = {
        "NRZ": "#2563eb",
        "NRZI": "#7c3aed",
        "RZ": "#0891b2",
        "MAN": "#059669",
        "DIFF": "#d97706",
    }

    parts = [
        f'<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="{title or bits} 编码波形图" xmlns="http://www.w3.org/2000/svg">',
        f'<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>',
    ]
    # Vertical grid & bit labels
    for i, b in enumerate(bits):
        x = left + i * bw
        parts.append(f'<line x1="{x}" y1="22" x2="{x}" y2="{h-10}" stroke="#cbd5e1" stroke-dasharray="3,3" stroke-width="1"/>')
        parts.append(f'<line x1="{x + bw/2}" y1="28" x2="{x + bw/2}" y2="{h-10}" stroke="#f1f5f9" stroke-width="1"/>')
        parts.append(f'<text x="{x + bw/2}" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">{b}</text>')
    parts.append(f'<line x1="{left + n*bw}" y1="22" x2="{left + n*bw}" y2="{h-10}" stroke="#cbd5e1" stroke-dasharray="3,3" stroke-width="1"/>')

    for r_idx, mode in enumerate(modes):
        y_hi = top + r_idx * row_h + 12
        y_mid = top + r_idx * row_h + 29
        y_lo = top + r_idx * row_h + 46
        parts.append(f'<text x="8" y="{y_mid+4}" font-size="11.5" font-weight="600" fill="#334155">{labels[mode]}</text>')
        parts.append(f'<line x1="{left}" y1="{y_mid}" x2="{left + n*bw}" y2="{y_mid}" stroke="#e2e8f0" stroke-width="1"/>')

        pts = []
        if mode == "NRZ":
            for i, b in enumerate(bits):
                x0, x1 = left + i * bw, left + (i + 1) * bw
                y = y_hi if b == "1" else y_lo
                pts.extend([(x0, y), (x1, y)])
        elif mode == "NRZI":
            cur_hi = init_high
            for i, b in enumerate(bits):
                x0, x1 = left + i * bw, left + (i + 1) * bw
                if b == "1":
                    cur_hi = not cur_hi
                y = y_hi if cur_hi else y_lo
                pts.extend([(x0, y), (x1, y)])
        elif mode == "RZ":
            for i, b in enumerate(bits):
                x0, xm, x1 = left + i * bw, left + i * bw + bw / 2, left + (i + 1) * bw
                y = y_hi if b == "1" else y_lo
                pts.extend([(x0, y), (xm, y), (xm, y_mid), (x1, y_mid)])
        elif mode == "MAN":
            for i, b in enumerate(bits):
                x0, xm, x1 = left + i * bw, left + i * bw + bw / 2, left + (i + 1) * bw
                if b == "1":  # High -> Low (downward mid-bit)
                    pts.extend([(x0, y_hi), (xm, y_hi), (xm, y_lo), (x1, y_lo)])
                else:  # Low -> High (upward mid-bit)
                    pts.extend([(x0, y_lo), (xm, y_lo), (xm, y_hi), (x1, y_hi)])
        elif mode == "DIFF":
            cur_hi = init_high  # level just before bit 0 starts
            for i, b in enumerate(bits):
                x0, xm, x1 = left + i * bw, left + i * bw + bw / 2, left + (i + 1) * bw
                if b == "0":
                    # transition at start boundary
                    prev_y = y_hi if cur_hi else y_lo
                    cur_hi = not cur_hi
                    start_y = y_hi if cur_hi else y_lo
                    if i == 0:
                        pts.append((x0, prev_y))
                    pts.append((x0, start_y))
                else:
                    # no transition at start boundary
                    start_y = y_hi if cur_hi else y_lo
                    pts.append((x0, start_y))
                # always transition at middle
                pts.append((xm, start_y))
                cur_hi = not cur_hi
                end_y = y_hi if cur_hi else y_lo
                pts.append((xm, end_y))
                pts.append((x1, end_y))

        d = "M " + " L ".join(f"{x:.1f},{y:.1f}" for x, y in pts)
        parts.append(f'<path d="{d}" fill="none" stroke="{colors[mode]}" stroke-width="2.4" stroke-linejoin="miter"/>')

    parts.append("</svg>")
    return "".join(parts)


def svg_cwnd_chart(cwnds, annotations=None, title="TCP 拥塞窗口 cwnd 变化曲线", max_y=None):
    """Generate clean SVG curve for TCP congestion window vs transmission round (1-based)."""
    n = len(cwnds)
    ymax = max_y or (max(cwnds) + 4)
    if ymax % 4 != 0:
        ymax = ((ymax // 4) + 1) * 4
    left, right, top, bottom = 46, 22, 28, 38
    plot_w = max(360, n * 20)
    plot_h = 180
    w = left + plot_w + right
    h = top + plot_h + bottom

    def px(r):
        return left + (r - 1) * (plot_w / max(1, n - 1))

    def py(v):
        return top + plot_h - (v / ymax) * plot_h

    parts = [
        f'<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="{title}" xmlns="http://www.w3.org/2000/svg">',
        f'<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>',
        f'<text x="{w/2}" y="18" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">{title}</text>',
    ]
    # Horizontal grid
    step_y = 4 if ymax <= 28 else (8 if ymax <= 48 else 10)
    for yv in range(0, ymax + 1, step_y):
        yy = py(yv)
        parts.append(f'<line x1="{left}" y1="{yy:.1f}" x2="{left+plot_w}" y2="{yy:.1f}" stroke="#e2e8f0" stroke-width="1"/>')
        parts.append(f'<text x="{left-6}" y="{yy+3.5:.1f}" text-anchor="end" font-size="10" fill="#64748b">{yv}</text>')

    # Vertical grid & x labels
    for r in range(1, n + 1):
        xx = px(r)
        parts.append(f'<line x1="{xx:.1f}" y1="{top}" x2="{xx:.1f}" y2="{top+plot_h}" stroke="#f1f5f9" stroke-width="1"/>')
        if r == 1 or r == n or r % 2 == 0:
            parts.append(f'<text x="{xx:.1f}" y="{top+plot_h+14}" text-anchor="middle" font-size="10" fill="#475569">{r}</text>')

    # Axes
    parts.append(f'<line x1="{left}" y1="{top}" x2="{left}" y2="{top+plot_h}" stroke="#334155" stroke-width="1.5"/>')
    parts.append(f'<line x1="{left}" y1="{top+plot_h}" x2="{left+plot_w}" y2="{top+plot_h}" stroke="#334155" stroke-width="1.5"/>')
    parts.append(f'<text x="{left+plot_w/2}" y="{h-6}" text-anchor="middle" font-size="11" fill="#334155">传输轮次 (RTT)</text>')
    parts.append(f'<text x="14" y="{top+plot_h/2}" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 14 {top+plot_h/2})">cwnd (MSS)</text>')

    # Polyline + dots
    pts = [(px(i + 1), py(v)) for i, v in enumerate(cwnds)]
    d = "M " + " L ".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    parts.append(f'<path d="{d}" fill="none" stroke="#2563eb" stroke-width="2.4"/>')
    for x, y in pts:
        parts.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3.2" fill="#1d4ed8" stroke="#ffffff" stroke-width="1"/>')

    if annotations:
        for r, label, color, dy in annotations:
            x, y = px(r), py(cwnds[r - 1])
            parts.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4.5" fill="{color}"/>')
            parts.append(f'<text x="{x:.1f}" y="{y + dy:.1f}" text-anchor="middle" font-size="10" font-weight="700" fill="{color}">{label}</text>')

    parts.append("</svg>")
    return "".join(parts)


def svg_frag_bars(total_data, frags, title="IP 数据报分片字节切分示意"):
    """
    frags: list of tuples (label, data_len, hdr_len, offset, mf)
    """
    w = 560
    h = 112
    left = 24
    bar_w = w - 48
    parts = [
        f'<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="{title}" xmlns="http://www.w3.org/2000/svg">',
        f'<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>',
        f'<text x="{w/2}" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">{title}（原IP数据部分共 {total_data} B）</text>',
    ]
    palette = ["#dbeafe", "#dcfce7", "#fef3c7", "#fce7f3", "#e0e7ff", "#f3e8ff"]
    borders = ["#2563eb", "#059669", "#d97706", "#db2777", "#4f46e5", "#7c3aed"]
    acc = 0
    for i, (lbl, dlen, hlen, off, mf) in enumerate(frags):
        x = left + (acc / total_data) * bar_w
        bw = max(56, (dlen / total_data) * bar_w)
        if x + bw > left + bar_w:
            bw = left + bar_w - x
        c_bg = palette[i % len(palette)]
        c_bd = borders[i % len(borders)]
        parts.append(f'<rect x="{x:.1f}" y="30" width="{bw-2:.1f}" height="46" rx="5" fill="{c_bg}" stroke="{c_bd}" stroke-width="1.5"/>')
        cx = x + (bw - 2) / 2
        parts.append(f'<text x="{cx:.1f}" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">{lbl}: {dlen}B</text>')
        parts.append(f'<text x="{cx:.1f}" y="61" text-anchor="middle" font-size="9.5" fill="#334155">总{dlen+hlen}B | 偏{off}</text>')
        parts.append(f'<text x="{cx:.1f}" y="73" text-anchor="middle" font-size="9" font-weight="700" fill="{c_bd}">MF={mf}</text>')
        parts.append(f'<text x="{x+2:.1f}" y="92" font-size="9" fill="#64748b">{acc}~{acc+dlen-1}</text>')
        acc += dlen
    parts.append(f'<text x="{left}" y="106" font-size="9.5" fill="#475569">注：片偏移 = 该片首字节编号 ÷ 8；非末片数据长度必须为 8 的整数倍。</text>')
    parts.append("</svg>")
    return "".join(parts)


def svg_bridge_topo(lan1_hosts, lan2_hosts, lan3_hosts, title="透明网桥串联三网段拓扑"):
    """Draw 3 LAN buses connected by 2 transparent bridges B1(1,2) and B2(1,2)."""
    w, h = 580, 155
    parts = [
        f'<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="{title}" xmlns="http://www.w3.org/2000/svg">',
        f'<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>',
        f'<text x="{w/2}" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">{title}</text>',
        # 3 LAN buses
        '<line x1="26" y1="84" x2="180" y2="84" stroke="#0f172a" stroke-width="3.2"/>',
        '<text x="103" y="75" text-anchor="middle" font-size="10" fill="#64748b">LAN1</text>',
        '<line x1="210" y1="84" x2="370" y2="84" stroke="#0f172a" stroke-width="3.2"/>',
        '<text x="290" y="75" text-anchor="middle" font-size="10" fill="#64748b">LAN2</text>',
        '<line x1="400" y1="84" x2="554" y2="84" stroke="#0f172a" stroke-width="3.2"/>',
        '<text x="477" y="75" text-anchor="middle" font-size="10" fill="#64748b">LAN3</text>',
        # Bridge B1
        '<rect x="165" y="34" width="60" height="26" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>',
        '<text x="195" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">网桥 B1</text>',
        '<polyline points="180,60 180,84" fill="none" stroke="#2563eb" stroke-width="2"/>',
        '<text x="169" y="75" font-size="10.5" font-weight="700" fill="#2563eb">1</text>',
        '<polyline points="210,60 210,84" fill="none" stroke="#2563eb" stroke-width="2"/>',
        '<text x="215" y="75" font-size="10.5" font-weight="700" fill="#2563eb">2</text>',
        # Bridge B2
        '<rect x="355" y="34" width="60" height="26" rx="5" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>',
        '<text x="385" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#064e3b">网桥 B2</text>',
        '<polyline points="370,60 370,84" fill="none" stroke="#059669" stroke-width="2"/>',
        '<text x="359" y="75" font-size="10.5" font-weight="700" fill="#059669">1</text>',
        '<polyline points="400,60 400,84" fill="none" stroke="#059669" stroke-width="2"/>',
        '<text x="405" y="75" font-size="10.5" font-weight="700" fill="#059669">2</text>',
    ]
    def draw_hosts(hosts, x_start, x_end):
        m = len(hosts)
        for idx, (hname, mac) in enumerate(hosts):
            cx = x_start + (idx + 1) * (x_end - x_start) / (m + 1)
            parts.append(f'<line x1="{cx:.1f}" y1="84" x2="{cx:.1f}" y2="106" stroke="#475569" stroke-width="1.8"/>')
            parts.append(f'<rect x="{cx-22:.1f}" y="106" width="44" height="24" rx="4" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>')
            parts.append(f'<text x="{cx:.1f}" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">{hname}</text>')
            parts.append(f'<text x="{cx:.1f}" y="144" text-anchor="middle" font-size="9.5" fill="#64748b">{mac}</text>')

    draw_hosts(lan1_hosts, 26, 172)
    draw_hosts(lan2_hosts, 218, 362)
    draw_hosts(lan3_hosts, 408, 554)
    parts.append("</svg>")
    return "".join(parts)


def svg_vlsm_campus():
    """Campus VLSM topology for P1-2 (2017-2018 七-2 / Textbook 4-26): 192.77.33.0/24."""
    w, h = 600, 210
    return f'''<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="教务处网络拓扑 192.77.33.0/24" xmlns="http://www.w3.org/2000/svg">
<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
<text x="300" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">教务处与三直属部门拓扑（总前缀 192.77.33.0/24）</text>
<!-- Left LAN1-4 -->
<rect x="20" y="34" width="110" height="30" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
<text x="75" y="53" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">LAN1 (50主机)</text>
<rect x="20" y="74" width="110" height="30" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
<text x="75" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">LAN2 (10主机)</text>
<rect x="20" y="114" width="110" height="30" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
<text x="75" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">LAN3 (30主机)</text>
<rect x="20" y="154" width="110" height="30" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
<text x="75" y="173" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">LAN4 (10主机)</text>
<!-- Lines to R1 -->
<line x1="130" y1="49" x2="178" y2="108" stroke="#64748b" stroke-width="1.6"/>
<line x1="130" y1="89" x2="178" y2="108" stroke="#64748b" stroke-width="1.6"/>
<line x1="130" y1="129" x2="178" y2="108" stroke="#64748b" stroke-width="1.6"/>
<line x1="130" y1="169" x2="178" y2="108" stroke="#64748b" stroke-width="1.6"/>
<!-- R1 -->
<circle cx="192" cy="108" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
<text x="192" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">R1</text>
<!-- LAN5 -->
<line x1="208" y1="108" x2="232" y2="108" stroke="#64748b" stroke-width="1.8"/>
<rect x="232" y="92" width="90" height="32" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
<text x="277" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">LAN5 (4主机)</text>
<line x1="322" y1="108" x2="346" y2="108" stroke="#64748b" stroke-width="1.8"/>
<!-- R2 -->
<circle cx="362" cy="108" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
<text x="362" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">R2</text>
<!-- WAN1-3 & R3-R5 & LAN6-8 -->
<line x1="376" y1="98" x2="432" y2="54" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2"/>
<text x="404" y="68" font-size="9.5" font-weight="700" fill="#dc2626">WAN1</text>
<circle cx="446" cy="50" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
<text x="446" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">R3</text>
<line x1="460" y1="50" x2="476" y2="50" stroke="#64748b" stroke-width="1.6"/>
<rect x="476" y="35" width="106" height="30" rx="14" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.4"/>
<text x="529" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">LAN6 (20主机)</text>

<line x1="378" y1="108" x2="432" y2="108" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2"/>
<text x="405" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">WAN2</text>
<circle cx="446" cy="108" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
<text x="446" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">R4</text>
<line x1="460" y1="108" x2="476" y2="108" stroke="#64748b" stroke-width="1.6"/>
<rect x="476" y="93" width="106" height="30" rx="14" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.4"/>
<text x="529" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">LAN7 (20主机)</text>

<line x1="376" y1="118" x2="432" y2="162" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2"/>
<text x="404" y="156" font-size="9.5" font-weight="700" fill="#dc2626">WAN3</text>
<circle cx="446" cy="166" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
<text x="446" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">R5</text>
<line x1="460" y1="166" x2="476" y2="166" stroke="#64748b" stroke-width="1.6"/>
<rect x="476" y="151" width="106" height="30" rx="14" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.4"/>
<text x="529" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">LAN8 (25主机)</text>
</svg>'''


def svg_tcp_ladder(arrows, title="TCP 连接建立、数据传送与连接释放时序图"):
    """
    arrows: list of tuples (dir 'R' or 'L', label, tag_color)
    """
    w = 540
    row_h = 30
    top = 46
    h = top + len(arrows) * row_h + 22
    xA, xB = 96, 444
    parts = [
        f'<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="{title}" xmlns="http://www.w3.org/2000/svg">',
        f'<defs><marker id="arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>'
        f'<marker id="arrL" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker></defs>',
        f'<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>',
        f'<text x="{w/2}" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">{title}</text>',
        f'<rect x="{xA-36}" y="26" width="72" height="22" rx="4" fill="#dbeafe" stroke="#2563eb"/>',
        f'<text x="{xA}" y="41" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">主机 A</text>',
        f'<rect x="{xB-36}" y="26" width="72" height="22" rx="4" fill="#dcfce7" stroke="#059669"/>',
        f'<text x="{xB}" y="41" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">主机 B</text>',
        f'<line x1="{xA}" y1="48" x2="{xA}" y2="{h-12}" stroke="#94a3b8" stroke-width="2"/>',
        f'<line x1="{xB}" y1="48" x2="{xB}" y2="{h-12}" stroke="#94a3b8" stroke-width="2"/>',
    ]
    for i, (direction, label, color) in enumerate(arrows):
        y1 = top + 16 + i * row_h
        y2 = y1 + 12
        if direction == "R":
            parts.append(f'<line x1="{xA}" y1="{y1}" x2="{xB-4}" y2="{y2}" stroke="{color}" stroke-width="1.8" marker-end="url(#arrR)"/>')
        else:
            parts.append(f'<line x1="{xB}" y1="{y1}" x2="{xA+4}" y2="{y2}" stroke="{color}" stroke-width="1.8" marker-end="url(#arrL)"/>')
        parts.append(f'<text x="{(xA+xB)/2}" y="{y1-2}" text-anchor="middle" font-size="10.5" font-weight="600" fill="{color}">{label}</text>')
    parts.append("</svg>")
    return "".join(parts)


def svg_waveform_reverse(bits, mode="MAN", title="给定曼彻斯特波形，反向读出比特流"):
    """Draw a baseband waveform with bit-slot numbers (位1..位n) instead of revealing 0/1, for reverse decoding."""
    n = len(bits)
    left = 88
    bw = 48
    w = left + n * bw + 20
    h = 96
    y_hi, y_mid, y_lo = 42, 59, 76
    parts = [
        f'<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="{title}" xmlns="http://www.w3.org/2000/svg">',
        f'<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>',
        f'<text x="{w/2}" y="17" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">{title}</text>',
        f'<text x="8" y="{y_mid+4}" font-size="11.5" font-weight="600" fill="#334155">曼彻斯特波形</text>',
        f'<line x1="{left}" y1="{y_mid}" x2="{left + n*bw}" y2="{y_mid}" stroke="#e2e8f0" stroke-width="1"/>',
    ]
    pts = []
    for i, b in enumerate(bits):
        x0, xm, x1 = left + i * bw, left + i * bw + bw / 2, left + (i + 1) * bw
        parts.append(f'<line x1="{x0}" y1="26" x2="{x0}" y2="86" stroke="#cbd5e1" stroke-dasharray="3,3"/>')
        parts.append(f'<line x1="{xm}" y1="34" x2="{xm}" y2="86" stroke="#f1f5f9"/>')
        parts.append(f'<text x="{xm}" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">位{i+1}</text>')
        if b == "1":
            pts.extend([(x0, y_hi), (xm, y_hi), (xm, y_lo), (x1, y_lo)])
        else:
            pts.extend([(x0, y_lo), (xm, y_lo), (xm, y_hi), (x1, y_hi)])
    parts.append(f'<line x1="{left + n*bw}" y1="26" x2="{left + n*bw}" y2="86" stroke="#cbd5e1" stroke-dasharray="3,3"/>')
    d = "M " + " L ".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    parts.append(f'<path d="{d}" fill="none" stroke="#059669" stroke-width="2.5"/>')
    parts.append("</svg>")
    return "".join(parts)


def svg_vlan_compare():
    """Compare Hub vs Switch vs Switch+2 VLANs collision & broadcast domains."""
    w, h = 580, 152
    return f'''<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="集线器、交换机与VLAN冲突域广播域对比" xmlns="http://www.w3.org/2000/svg">
<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
<text x="290" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">三种 100 Mb/s 组网方式的冲突域与广播域直观对比</text>
<!-- Box 1: Hub -->
<rect x="14" y="28" width="174" height="112" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-dasharray="4,2"/>
<text x="101" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">① 集线器 Hub（物理层）</text>
<rect x="58" y="54" width="86" height="22" rx="4" fill="#fee2e2" stroke="#dc2626"/>
<text x="101" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Hub 100M</text>
<line x1="72" y1="76" x2="45" y2="96" stroke="#64748b"/><line x1="101" y1="76" x2="101" y2="96" stroke="#64748b"/><line x1="130" y1="76" x2="157" y2="96" stroke="#64748b"/>
<rect x="28" y="96" width="34" height="16" rx="3" fill="#fff" stroke="#64748b"/><text x="45" y="108" text-anchor="middle" font-size="9">H1..H4</text>
<rect x="84" y="96" width="34" height="16" rx="3" fill="#fff" stroke="#64748b"/><text x="101" y="108" text-anchor="middle" font-size="9">H5..H7</text>
<rect x="140" y="96" width="34" height="16" rx="3" fill="#fff" stroke="#64748b"/><text x="157" y="108" text-anchor="middle" font-size="9">H8..10</text>
<text x="101" y="131" text-anchor="middle" font-size="9.5" fill="#991b1b">1冲突域 · 1广播域 · 共享100M</text>

<!-- Box 2: Switch -->
<rect x="203" y="28" width="174" height="112" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-dasharray="4,2"/>
<text x="290" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">② 普通交换机（链路层）</text>
<rect x="244" y="54" width="92" height="22" rx="4" fill="#dbeafe" stroke="#2563eb"/>
<text x="290" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Switch 100M</text>
<line x1="260" y1="76" x2="235" y2="96" stroke="#2563eb"/><line x1="290" y1="76" x2="290" y2="96" stroke="#2563eb"/><line x1="320" y1="76" x2="345" y2="96" stroke="#2563eb"/>
<rect x="218" y="96" width="34" height="16" rx="3" fill="#fff" stroke="#2563eb"/><text x="235" y="108" text-anchor="middle" font-size="9">口1(独立)</text>
<rect x="273" y="96" width="34" height="16" rx="3" fill="#fff" stroke="#2563eb"/><text x="290" y="108" text-anchor="middle" font-size="9">...</text>
<rect x="328" y="96" width="34" height="16" rx="3" fill="#fff" stroke="#2563eb"/><text x="345" y="108" text-anchor="middle" font-size="9">口10</text>
<text x="290" y="131" text-anchor="middle" font-size="9.5" fill="#1e40af">10冲突域 · 1广播域 · 独享100M</text>

<!-- Box 3: VLAN -->
<rect x="392" y="28" width="174" height="112" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/>
<text x="479" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">③ 交换机 + 2 个 VLAN</text>
<rect x="433" y="54" width="92" height="22" rx="4" fill="#d1fae5" stroke="#059669"/>
<text x="479" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#064e3b">802.1Q Switch</text>
<rect x="402" y="84" width="70" height="34" rx="4" fill="#fff" stroke="#059669" stroke-dasharray="3,2"/>
<text x="437" y="99" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">VLAN 10</text>
<text x="437" y="112" text-anchor="middle" font-size="8.5" fill="#475569">5 台主机</text>
<rect x="486" y="84" width="70" height="34" rx="4" fill="#fff" stroke="#7c3aed" stroke-dasharray="3,2"/>
<text x="521" y="99" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c3aed">VLAN 20</text>
<text x="521" y="112" text-anchor="middle" font-size="8.5" fill="#475569">5 台主机</text>
<text x="479" y="131" text-anchor="middle" font-size="9.5" fill="#065f46">10冲突域 · 2广播域 · 逻辑隔离</text>
</svg>'''


def svg_analog_modulation(bits, modes=("AM", "FM", "APM", "RPM"), title="", rpm_init_phase=0):
    """
    Generate smooth offline SVG waveforms for analog bandpass modulation (matching HW1 Q6):
    - AM (ASK):  1 = 2-cycle sine carrier, 0 = zero amplitude flat line
    - FM (FSK):  1 = high freq (2 cycles/bit), 0 = low freq (1 cycle/bit)
    - APM (Absolute PM/PSK): 1 = phase 0 deg (starts upward), 0 = phase 180 deg (starts downward)
    - RPM (Relative PM/DPSK, HW1 Q6 convention): 0 = invert phase by 180 deg, 1 = keep previous phase
    """
    n = len(bits)
    left = 92
    bw = 54
    w = left + n * bw + 20
    row_h = 64
    top = 38 if title else 28
    h = top + len(modes) * row_h + 14

    labels = {
        "AM": "调幅 (AM/ASK)",
        "FM": "调频 (FM/FSK)",
        "APM": "绝对调相(PM)",
        "RPM": "相对调相(DPSK)",
    }
    colors = {
        "AM": "#2563eb",
        "FM": "#0891b2",
        "APM": "#059669",
        "RPM": "#d97706",
    }

    parts = [
        f'<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="{title or bits} 模拟调制波形图" xmlns="http://www.w3.org/2000/svg">',
        f'<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>',
    ]
    if title:
        parts.append(f'<text x="{w/2}" y="17" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">{title}</text>')

    y_bit = top - 8
    for i, b in enumerate(bits):
        x = left + i * bw
        parts.append(f'<line x1="{x}" y1="{top-2}" x2="{x}" y2="{h-10}" stroke="#fca5a5" stroke-dasharray="3,2" stroke-width="1"/>')
        parts.append(f'<text x="{x + bw/2}" y="{y_bit}" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">{b}</text>')
    parts.append(f'<line x1="{left + n*bw}" y1="{top-2}" x2="{left + n*bw}" y2="{h-10}" stroke="#fca5a5" stroke-dasharray="3,2" stroke-width="1"/>')

    amp = 19.0
    samples = 28
    for r_idx, mode in enumerate(modes):
        y_mid = top + r_idx * row_h + row_h / 2
        parts.append(f'<text x="8" y="{y_mid+4}" font-size="11" font-weight="600" fill="#334155">{labels[mode]}</text>')
        parts.append(f'<line x1="{left}" y1="{y_mid}" x2="{left + n*bw}" y2="{y_mid}" stroke="#e2e8f0" stroke-width="1"/>')

        pts = []
        cur_phase = rpm_init_phase  # 0 or 1 (meaning 0 deg or 180 deg)
        for i, b in enumerate(bits):
            x0 = left + i * bw
            if mode == "RPM":
                if i == 0:
                    # First bit: 1 -> 0 deg (up), 0 -> 180 deg (down) relative to ref 0 deg if init=0
                    cur_phase = rpm_init_phase if b == "1" else (1 - rpm_init_phase)
                else:
                    if b == "0":
                        cur_phase = 1 - cur_phase
            for s in range(samples + 1):
                t = s / samples
                x = x0 + t * bw
                if mode == "AM":
                    val = math.sin(2 * math.pi * 2 * t) if b == "1" else 0.0
                elif mode == "FM":
                    cycles = 2.0 if b == "1" else 1.0
                    val = math.sin(2 * math.pi * cycles * t)
                elif mode == "APM":
                    sign = 1.0 if b == "1" else -1.0
                    val = sign * math.sin(2 * math.pi * 2 * t)
                elif mode == "RPM":
                    sign = 1.0 if cur_phase == 0 else -1.0
                    val = sign * math.sin(2 * math.pi * 2 * t)
                y = y_mid - amp * val
                pts.append((x, y))
        d = "M " + " L ".join(f"{x:.1f},{y:.1f}" for x, y in pts)
        parts.append(f'<path d="{d}" fill="none" stroke="{colors[mode]}" stroke-width="2.1" stroke-linejoin="round"/>')

    parts.append("</svg>")
    return "".join(parts)


def svg_arp_topo(variant="one_router", title="跨路由器通信与 ARP 逐跳拓扑图"):
    """Draw clean multi-hop IP/MAC network topologies for ARP & IP/MAC address tracking questions."""
    if variant == "one_router":
        w, h = 620, 142
        return f'''<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="{title}" xmlns="http://www.w3.org/2000/svg">
<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
<text x="{w/2}" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">{title}</text>
<rect x="16" y="34" width="250" height="96" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-dasharray="4,2"/>
<text x="141" y="49" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">LAN1：192.168.1.0/24（广播域 1）</text>
<rect x="354" y="34" width="250" height="96" rx="6" fill="#ecfdf5" stroke="#6ee7b7" stroke-dasharray="4,2"/>
<text x="479" y="49" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">LAN2：192.168.2.0/24（广播域 2）</text>
<line x1="126" y1="84" x2="270" y2="84" stroke="#2563eb" stroke-width="2.5"/>
<line x1="350" y1="84" x2="494" y2="84" stroke="#059669" stroke-width="2.5"/>
<rect x="26" y="60" width="102" height="54" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>
<text x="77" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">主机 A</text>
<text x="77" y="91" text-anchor="middle" font-size="9" fill="#334155">IP: 192.168.1.10</text>
<text x="77" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">MAC: M1</text>
<rect x="268" y="54" width="84" height="66" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
<text x="310" y="73" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">路由器 R1</text>
<text x="310" y="88" text-anchor="middle" font-size="8.5" fill="#475569">左口(E0) | 右口(E1)</text>
<text x="310" y="101" text-anchor="middle" font-size="8.5" fill="#334155">.1.1(M2) | .2.1(M3)</text>
<text x="310" y="114" text-anchor="middle" font-size="8" fill="#b45309">隔离广播 · 换MAC不换IP</text>
<rect x="492" y="60" width="102" height="54" rx="6" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>
<text x="543" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">主机 B</text>
<text x="543" y="91" text-anchor="middle" font-size="9" fill="#334155">IP: 192.168.2.20</text>
<text x="543" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">MAC: M4</text>
<text x="198" y="77" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">第 1 跳链路</text>
<text x="422" y="77" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">第 2 跳链路</text>
</svg>'''
    elif variant == "two_routers":
        w, h = 640, 146
        return f'''<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="{title}" xmlns="http://www.w3.org/2000/svg">
<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
<text x="{w/2}" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">{title}</text>
<line x1="108" y1="84" x2="188" y2="84" stroke="#2563eb" stroke-width="2.4"/>
<line x1="274" y1="84" x2="366" y2="84" stroke="#7c3aed" stroke-width="2.4"/>
<line x1="452" y1="84" x2="532" y2="84" stroke="#059669" stroke-width="2.4"/>
<rect x="14" y="56" width="96" height="58" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
<text x="62" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">主机 H1</text>
<text x="62" y="87" text-anchor="middle" font-size="8.8" fill="#334155">10.0.1.2</text>
<text x="62" y="102" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">MAC: A1</text>
<rect x="188" y="52" width="86" height="66" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
<text x="231" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">路由器 R1</text>
<text x="231" y="85" text-anchor="middle" font-size="8.2" fill="#334155">左:10.0.1.1(B1)</text>
<text x="231" y="99" text-anchor="middle" font-size="8.2" fill="#334155">右:10.0.2.1(B2)</text>
<text x="231" y="112" text-anchor="middle" font-size="7.8" fill="#b45309">LAN1 ↔ LAN2</text>
<rect x="366" y="52" width="86" height="66" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
<text x="409" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">路由器 R2</text>
<text x="409" y="85" text-anchor="middle" font-size="8.2" fill="#334155">左:10.0.2.2(C1)</text>
<text x="409" y="99" text-anchor="middle" font-size="8.2" fill="#334155">右:10.0.3.1(C2)</text>
<text x="409" y="112" text-anchor="middle" font-size="7.8" fill="#b45309">LAN2 ↔ LAN3</text>
<rect x="530" y="56" width="96" height="58" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
<text x="578" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">主机 H2</text>
<text x="578" y="87" text-anchor="middle" font-size="8.8" fill="#334155">10.0.3.9</text>
<text x="578" y="102" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">MAC: D1</text>
<text x="148" y="76" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">链1 (LAN1)</text>
<text x="320" y="76" text-anchor="middle" font-size="8.8" font-weight="700" fill="#6d28d9">链2 (LAN2)</text>
<text x="492" y="76" text-anchor="middle" font-size="8.8" font-weight="700" fill="#047857">链3 (LAN3)</text>
<text x="320" y="135" text-anchor="middle" font-size="9.2" fill="#475569">铁律：经 m=2 台路由器 → m+1=3 段链路（3次ARP），源/目的IP全程不变，源/目的MAC逐跳重写</text>
</svg>'''
    else:  # switch_and_router
        w, h = 640, 148
        return f'''<svg viewBox="0 0 {w} {h}" class="cn-svg" role="img" aria-label="{title}" xmlns="http://www.w3.org/2000/svg">
<rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
<text x="{w/2}" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">{title}</text>
<rect x="12" y="32" width="332" height="96" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-dasharray="4,2"/>
<text x="178" y="47" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">同一广播域 LAN1（172.16.1.0/24）：ARP 广播可穿过交换机 S1</text>
<rect x="434" y="32" width="194" height="96" rx="6" fill="#ecfdf5" stroke="#6ee7b7" stroke-dasharray="4,2"/>
<text x="531" y="47" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">广播域 LAN2（172.16.2.0/24）</text>
<line x1="112" y1="86" x2="180" y2="86" stroke="#2563eb" stroke-width="2.4"/>
<line x1="258" y1="86" x2="348" y2="86" stroke="#2563eb" stroke-width="2.4"/>
<line x1="432" y1="86" x2="518" y2="86" stroke="#059669" stroke-width="2.4"/>
<rect x="20" y="60" width="94" height="54" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>
<text x="67" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">主机 H1</text>
<text x="67" y="90" text-anchor="middle" font-size="8.6" fill="#334155">172.16.1.11</text>
<text x="67" y="103" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">MAC: AA</text>
<rect x="180" y="64" width="78" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
<text x="219" y="83" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">交换机 S1</text>
<text x="219" y="98" text-anchor="middle" font-size="8.2" fill="#1d4ed8">不改IP/不改MAC</text>
<rect x="348" y="54" width="84" height="64" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
<text x="390" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">路由器 R1</text>
<text x="390" y="87" text-anchor="middle" font-size="8.2" fill="#334155">左:.1.1 (BB)</text>
<text x="390" y="100" text-anchor="middle" font-size="8.2" fill="#334155">右:.2.1 (CC)</text>
<text x="390" y="112" text-anchor="middle" font-size="7.8" fill="#b45309">隔离广播·改MAC</text>
<rect x="518" y="60" width="100" height="54" rx="6" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>
<text x="568" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">主机 H2</text>
<text x="568" y="90" text-anchor="middle" font-size="8.6" fill="#334155">172.16.2.22</text>
<text x="568" y="103" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">MAC: DD</text>
<text x="146" y="79" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">段①</text>
<text x="302" y="79" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">段②(同帧!)</text>
<text x="475" y="79" text-anchor="middle" font-size="8.5" font-weight="700" fill="#047857">段③(新MAC!)</text>
<text x="320" y="140" text-anchor="middle" font-size="9" fill="#475569">关键辨析：经过交换机 S1 前后（段①与段②）帧的源/目的 MAC 完全不变；只有穿过路由器 R1 后（段③）MAC 才重封！</text>
</svg>'''
