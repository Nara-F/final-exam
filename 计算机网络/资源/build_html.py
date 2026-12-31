# -*- coding: utf-8 -*-
"""Build the standalone, 100% offline interactive HTML workbook meeting the Zero-Background Gate spec."""

import json
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE_DIR)
from data.types_01_03 import TYPES_01_03
from data.types_04_06 import TYPES_04_06
from data.types_07_10 import TYPES_07_10
from data.types_11_15 import TYPES_11_15
from data.types_new_red import TYPES_NEW_RED

ALL_TYPES = TYPES_01_03 + TYPES_04_06 + TYPES_07_10 + TYPES_11_15 + TYPES_NEW_RED
ALL_TYPES.sort(key=lambda x: x["rank"])

from 补课 import enrich
enrich(ALL_TYPES)

# Strict structural gate checks before emitting HTML
assert len(ALL_TYPES) == 17, f"Expected 17 types, got {len(ALL_TYPES)}"
ranks = [t["rank"] for t in ALL_TYPES]
assert ranks == list(range(1, 18)), f"ranks must be 1..17, got {ranks}"
learn_orders = sorted(t["learn_order"] for t in ALL_TYPES)
assert learn_orders == list(range(1, 18)), f"learn_order must be 1..17, got {learn_orders}"

total_train, total_test = 0, 0
seen_qids = set()
for t in ALL_TYPES:
    assert t.get("concept_lesson"), f"{t['id']} missing concept_lesson"
    assert 2 <= len(t.get("warmups", [])) <= 3, f"{t['id']} warmups count invalid"
    assert 2 <= len(t["train"]) <= 3, f"{t['id']} train count {len(t['train'])}"
    assert 2 <= len(t["test"]) <= 3, f"{t['id']} test count {len(t['test'])}"
    assert 4 <= len(t["train"]) + len(t["test"]) <= 6
    total_train += len(t["train"])
    total_test += len(t["test"])
    for q in t["train"]:
        assert q["qid"] not in seen_qids, f"Duplicate qid {q['qid']}"
        seen_qids.add(q["qid"])
        assert q.get("reading_table"), f"{q['qid']} missing reading_table"
        assert len(q.get("walkthrough", [])) >= 1, f"{q['qid']} missing walkthrough"
        assert len(q.get("rubric", [])) >= 1, f"{q['qid']} missing rubric"
    for q in t["test"]:
        assert q["qid"] not in seen_qids, f"Duplicate qid {q['qid']}"
        seen_qids.add(q["qid"])

DATA_JSON = json.dumps(ALL_TYPES, ensure_ascii=False).replace("</script>", "<\\/script>")

HTML_TEMPLATE = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>计算机网络期末题型汇编（零基础概念课 + 手把手带做 + 闭卷自测）</title>
<style>
:root {{
  --bg: #f4f6f5;
  --surface: #ffffff;
  --surface-alt: #f1f5f9;
  --border: #d5e1dc;
  --text: #19363b;
  --text-muted: #50666a;
  --primary: #14685f;
  --primary-soft: #edf5f0;
  --primary-dark: #09584f;
  --green: #059669;
  --green-soft: #ecfdf5;
  --amber: #d97706;
  --amber-soft: #fffbeb;
  --red: #dc2626;
  --red-soft: #fef2f2;
  --purple: #126a61;
  --purple-soft: #edf5f0;
  --teal: #0f766e;
  --teal-soft: #f0fdfa;
  --radius: 12px;
  --shadow: 0 1px 3px rgba(15,23,42,0.06), 0 4px 12px rgba(15,23,42,0.04);
}}
* {{ box-sizing: border-box; }}
body {{
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}}
code {{
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  background: #f1f5f9;
  color: #19363b;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 0.92em;
  word-break: break-word;
}}
pre.code-div {{
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  background: #19363b;
  color: #d5e1dc;
  padding: 12px 14px;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.5;
  margin: 8px 0;
}}
/* Top bar */
.topbar {{
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(255,255,255,0.96);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border);
  padding: 10px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}}
.brand {{
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}}
.brand-badge {{
  background: #103f40;
  color: #fff;
  font-weight: 800;
  font-size: 13px;
  padding: 5px 9px;
  border-radius: 8px;
}}
.brand h1 {{ margin: 0; font-size: 16px; font-weight: 700; }}
.brand small {{ display: block; font-size: 11.5px; color: var(--text-muted); }}
.top-actions {{ display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }}
.btn {{
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}}
.btn:hover {{ background: var(--surface-alt); border-color: #cbd5e1; }}
.btn.primary {{ background: var(--primary); color: #fff; border-color: var(--primary); }}
.btn.primary:hover {{ background: var(--primary-dark); }}
.btn.green {{ background: var(--green); color: #fff; border-color: var(--green); }}
.btn.green:hover {{ background: #047857; }}
.btn.amber {{ background: var(--amber-soft); color: #92400e; border-color: #fcd34d; }}
.btn.danger {{ background: var(--red-soft); color: var(--red); border-color: #fecaca; }}
.btn.sm {{ padding: 4px 9px; font-size: 12px; }}

/* Layout */
.layout {{
  max-width: 1380px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 20px;
  padding: 18px;
  align-items: start;
}}
.sidebar {{
  position: sticky;
  top: 70px;
  max-height: calc(100vh - 88px);
  overflow-y: auto;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 12px;
  box-shadow: var(--shadow);
}}
.sidebar-header {{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 6px 10px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 8px;
}}
.sidebar-header h2 {{ margin: 0; font-size: 13.5px; }}
.toc-item {{
  display: block;
  width: 100%;
  text-align: left;
  border: 1px solid transparent;
  background: transparent;
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
  margin-bottom: 4px;
  transition: background 0.12s;
}}
.toc-item:hover {{ background: var(--surface-alt); }}
.toc-item.active {{ background: var(--primary-soft); border-color: #bcd9ce; }}
.toc-row {{ display: flex; align-items: baseline; gap: 6px; }}
.rank-pill {{
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 99px;
  background: #d5e1dc;
  color: #334155;
}}
.rank-pill.top {{ background: #fee2e2; color: #b91c1c; }}
.rank-pill.mid {{ background: #fef3c7; color: #b45309; }}
.learn-pill {{
  font-size: 10.5px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 99px;
  background: var(--teal-soft);
  color: var(--teal);
  border: 1px solid #99f6e4;
}}
.toc-title {{ font-size: 12.5px; font-weight: 600; color: var(--text); line-height: 1.4; }}
.toc-meta {{ display: flex; justify-content: space-between; margin-top: 4px; font-size: 11px; color: var(--text-muted); gap: 4px; }}
.mini-bar {{ height: 4px; background: #d5e1dc; border-radius: 99px; overflow: hidden; margin-top: 4px; }}
.mini-bar > span {{ display: block; height: 100%; background: var(--green); transition: width 0.25s; }}

/* Main content */
.main {{ min-width: 0; }}
.card {{
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px 20px;
  box-shadow: var(--shadow);
  margin-bottom: 16px;
}}
.stats-grid {{
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}}
.stat-box {{
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 14px 16px;
  box-shadow: var(--shadow);
}}
.stat-box .lbl {{ font-size: 12px; color: var(--text-muted); }}
.stat-box .val {{ font-size: 24px; font-weight: 800; margin-top: 2px; }}
.stat-box .sub {{ font-size: 11.5px; color: var(--text-muted); margin-top: 2px; }}

/* Zero-background Learning Path Panel */
.path-card {{
  background: #edf5f0;
  border: 1px solid #99f6e4;
  border-radius: var(--radius);
  padding: 16px 18px;
  margin-bottom: 16px;
  box-shadow: var(--shadow);
}}
.path-stages {{
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 10px;
}}
.stage-box {{
  background: rgba(255,255,255,0.88);
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 10px 12px;
}}
.stage-box h4 {{ margin: 0 0 6px; font-size: 12.5px; color: var(--teal); }}
.stage-chips {{ display: flex; flex-wrap: wrap; gap: 6px; }}
.path-chip {{
  border: 1px solid #cbd5e1;
  background: #fff;
  color: var(--text);
  border-radius: 8px;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}}
.path-chip:hover {{ border-color: var(--primary); background: var(--primary-soft); }}
.path-chip.done {{ background: var(--green-soft); border-color: #6ee7b7; color: #065f46; }}

/* Home directory grid */
.home-grid {{
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
  gap: 14px;
}}
.type-card {{
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}}
.type-card h3 {{ margin: 6px 0 4px; font-size: 15px; line-height: 1.45; }}
.type-card .reason {{ font-size: 12.5px; color: var(--text-muted); margin: 0; }}
.type-card .card-foot {{
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px dashed var(--border);
  flex-wrap: wrap;
}}

/* Concept lesson + Warmups */
.concept-card {{
  background: #edf5f0;
  border: 1px solid #99f6e4;
  border-radius: var(--radius);
  padding: 16px 18px;
  margin-bottom: 16px;
  box-shadow: var(--shadow);
}}
.concept-card h3 {{ margin: 0 0 10px; font-size: 16px; color: #115e59; }}
.concept-body {{ font-size: 13.5px; overflow-x: auto; }}
.decision-box {{
  background: #fffbeb;
  border: 1px solid #fcd34d;
  border-radius: 8px;
  padding: 10px 12px;
  margin-top: 10px;
  font-size: 13px;
  color: #78350f;
}}
.warmup-sec {{
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px dashed #cbd5e1;
}}
.warmup-sec h4 {{ margin: 0 0 8px; font-size: 14px; color: #0f766e; }}
.warmup-item {{
  background: #f4f6f5;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 9px 12px;
  margin-bottom: 8px;
  font-size: 13px;
}}
.warmup-ans {{
  margin-top: 6px;
  padding: 7px 10px;
  background: #ecfdf5;
  border-left: 3px solid var(--green);
  border-radius: 4px;
  color: #065f46;
}}

/* Guide panels */
.guide-grid {{
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 14px;
}}
.guide-box {{
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 12px 14px;
  background: #f4f6f5;
}}
.guide-box h4 {{ margin: 0 0 6px; font-size: 13.5px; display: flex; align-items: center; gap: 6px; }}
.guide-box ul {{ margin: 0; padding-left: 18px; font-size: 13px; }}
.guide-box li {{ margin-bottom: 4px; }}
.guide-box.warn {{ background: var(--red-soft); border-color: #fecaca; }}
.guide-box.warn h4 {{ color: #991b1b; }}
.guide-box.blue {{ background: var(--primary-soft); border-color: #bcd9ce; }}
.guide-box.blue h4 {{ color: #1e40af; }}

/* Mode tabs */
.mode-bar {{
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
}}
.tabs {{ display: flex; gap: 8px; flex-wrap: wrap; }}
.tab-btn {{
  padding: 8px 16px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
}}
.tab-btn.active.train {{ background: var(--primary); color: #fff; border-color: var(--primary); }}
.tab-btn.active.test {{ background: var(--purple); color: #fff; border-color: var(--purple); }}

/* Question card */
.q-card {{
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px 20px;
  margin-bottom: 16px;
  box-shadow: var(--shadow);
}}
.q-card.is-wrong {{ border-left: 4px solid var(--red); }}
.q-card.is-done {{ border-left: 4px solid var(--green); }}
.q-head {{
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}}
.q-badges {{ display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }}
.badge {{ font-size: 11.5px; font-weight: 700; padding: 2px 8px; border-radius: 99px; }}
.badge.train {{ background: var(--primary-soft); color: var(--primary-dark); }}
.badge.test {{ background: var(--purple-soft); color: var(--purple); }}
.badge.src {{ background: #f1f5f9; color: #334155; font-weight: 600; }}
.badge.done {{ background: var(--green-soft); color: var(--green); }}
.badge.wrong {{ background: var(--red-soft); color: var(--red); }}
.q-stem {{ font-size: 14.5px; margin: 8px 0 12px; overflow-x: auto; }}
.svg-wrap {{ margin: 12px 0; overflow-x: auto; text-align: center; }}
.cn-svg {{ max-width: 100%; height: auto; display: inline-block; }}

/* 4-element Training Blocks */
.elem-label {{
  font-size: 13px;
  font-weight: 800;
  color: #103f40;
  margin: 12px 0 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}}
.walk-controls {{
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}}
.step-panel {{
  border: 1px solid #bcd9ce;
  background: #f8fbff;
  border-radius: 9px;
  margin: 7px 0;
  overflow: hidden;
}}
.step-toggle {{
  width: 100%;
  text-align: left;
  background: #edf5f0;
  border: none;
  padding: 9px 13px;
  font-size: 13.5px;
  font-weight: 700;
  color: #1e40af;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}}
.step-toggle:hover {{ background: #dcefe8; }}
.step-body {{
  padding: 11px 14px;
  font-size: 13.5px;
  border-top: 1px solid #dcefe8;
  overflow-x: auto;
}}

/* Answer / Rubric / Pitfall */
.ans-block {{
  border: 1px solid #a7f3d0;
  background: #f0fdf4;
  border-radius: 10px;
  padding: 14px 16px;
  margin-top: 10px;
  font-size: 13.5px;
  overflow-x: auto;
}}
.ans-block h5 {{ margin: 0 0 8px; font-size: 14px; color: #065f46; }}
.pitfall-box {{
  border: 1px solid #fecaca;
  background: #fef2f2;
  border-radius: 8px;
  padding: 10px 12px;
  margin-top: 10px;
  font-size: 13px;
  color: #991b1b;
}}
.rubric-box {{
  border: 1px solid var(--border);
  background: #ffffff;
  border-radius: 8px;
  padding: 10px 12px;
  margin-top: 10px;
}}
.rubric-box h6 {{ margin: 0 0 6px; font-size: 12.5px; color: var(--text-muted); }}
.rubric-item {{
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  margin-bottom: 4px;
  cursor: pointer;
}}
.rubric-item input {{ margin-top: 3px; accent-color: var(--green); }}

/* Test mode */
.test-banner {{
  background: var(--purple-soft);
  border: 1px solid #ddd6fe;
  color: #5b21b6;
  border-radius: 10px;
  padding: 11px 14px;
  margin-bottom: 14px;
  font-size: 13px;
}}
.test-input {{
  width: 100%;
  min-height: 92px;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-family: inherit;
  font-size: 13.5px;
  resize: vertical;
  margin: 8px 0;
}}
.test-input:focus {{ outline: 2px solid #c4b5fd; border-color: var(--purple); }}
.test-lock-note {{
  background: var(--purple-soft);
  border: 1px dashed #c4b5fd;
  color: #5b21b6;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 13px;
  margin: 8px 0;
}}

/* Tables */
.tbl-scroll {{ overflow-x: auto; margin: 6px 0; }}
table.ans-tbl {{
  border-collapse: collapse;
  width: 100%;
  margin: 6px 0;
  font-size: 12.5px;
  background: #fff;
}}
table.ans-tbl th, table.ans-tbl td {{
  border: 1px solid #cbd5e1;
  padding: 5px 8px;
  text-align: left;
  vertical-align: top;
}}
table.ans-tbl th {{ background: #f1f5f9; font-weight: 700; }}

/* Mobile */
.mobile-toc-btn {{ display: none; }}
@media (max-width: 960px) {{
  .layout {{ grid-template-columns: 1fr; padding: 12px; }}
  .sidebar {{
    display: none;
    position: fixed;
    left: 10px; right: 10px; top: 64px;
    z-index: 50;
    max-height: 75vh;
  }}
  .sidebar.open {{ display: block; }}
  .mobile-toc-btn {{ display: inline-flex; }}
  .stats-grid {{ grid-template-columns: repeat(2, 1fr); }}
  .guide-grid {{ grid-template-columns: 1fr; }}
  .path-stages {{ grid-template-columns: 1fr; }}
}}
/* S15 Red Exam & Drawing Badges + Filter Bar */
.badge.red-exam {{ background: #fee2e2; color: #b91c1c; border: 1px solid #fca5a5; font-weight: 800; }}
.badge.black-exam {{ background: #f1f5f9; color: #50666a; border: 1px solid #cbd5e1; font-weight: 700; }}
.badge.draw-must {{ background: #fff7ed; color: #c2410c; border: 1.5px solid #fb923c; font-weight: 800; }}
.badge.chart-topo {{ background: #eef2ff; color: #4338ca; border: 1px solid #c7d2fe; font-weight: 700; }}
.type-card.is-draw-card {{ border-left: 4px solid #f97316; }}
.filter-bar {{ display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }}
.filter-pill {{
  padding: 5px 12px; border-radius: 999px; border: 1px solid var(--border);
  background: #fff; color: var(--text-muted); font-size: 12.5px; font-weight: 700;
  cursor: pointer; transition: all 0.15s;
}}
.filter-pill:hover {{ border-color: var(--primary); color: var(--primary); }}
.filter-pill.active {{ background: var(--primary); color: #fff; border-color: var(--primary); }}
.filter-pill.draw-f.active {{ background: #ea580c; border-color: #ea580c; color: #fff; }}
.filter-pill.red-f.active {{ background: #dc2626; border-color: #dc2626; color: #fff; }}
.draw-alert {{
  background: #fff7ed;
  border: 1.5px solid #fb923c; border-radius: 10px;
  padding: 10px 14px; margin-bottom: 12px; font-size: 13px; color: #9a3412;
}}
.vocab15-card {{
  background: #fff7ed;
  border: 1.5px solid #fcd34d; border-radius: var(--radius);
  padding: 13px 16px; margin-bottom: 14px;
}}
.vocab15-grid {{
  display: grid; grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));
  gap: 6px; margin-top: 8px; font-size: 12.2px;
}}
.vocab15-item {{
  background: #fff; border: 1px solid #fde68a; border-radius: 6px; padding: 5px 8px;
}}

body {{ font:16px/1.75 system-ui; overflow-wrap:anywhere }}
:root {{ --shadow:none; --radius:10px }}
.topbar {{ background:#123445; color:white; position:static }}
.brand h1 {{ font-size:21px }}
.brand small {{ color:#b5e4d4; font-size:13px }}
.brand-badge {{ background:#14685f }}
.btn,.nav-btn,.tab-btn,.mode-tab {{ font:inherit; font-size:15px; padding:7px 13px }}
.btn.sm,.rank-reason,.type-card .reason {{ font-size:14px }}
.type-card {{ padding:17px; box-shadow:none }}
.type-card h3,.type-name {{ font-size:17px }}
summary {{ cursor:pointer; font-weight:650; color:#11685b }}
details[open]>summary {{ margin-bottom:12px }}
@media(max-width:640px){{
  .brand h1 {{font-size:17px}}
  .type-card {{padding:13px}}
}}

.topbar {{ padding:20px max(24px,calc(50% - 566px)) }}
.top-actions {{ color:var(--text) }}
.layout {{ max-width:1180px; gap:24px }}
.sidebar {{ top:12px; max-height:calc(100vh - 24px) }}
.home-grid {{ grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr)) }}
@media(min-width:961px){{
  .layout {{ grid-template-columns:290px minmax(0,1fr); padding:24px }}
}}
@media(max-width:960px){{
  .layout {{grid-template-columns:minmax(0,1fr)}}
}}
#predict {{background:#edf6f1;border:1px solid #abd2c2;border-radius:12px;padding:15px;margin:16px 0}}
#predict div {{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}}
#guess {{font:inherit;min-width:0;width:140px;padding:6px;border:1px solid #94bcb1;border-radius:8px}}
#predict p:empty {{display:none}}
.concept-body,.step-body {{font-size:16px;line-height:1.8}}
.start {{background:#deede5;border-radius:12px;padding:16px;margin-bottom:14px}}
.start p {{margin:6px 0 12px}}
.brand h1 {{font-size:30px;margin:3px 0}}
.brand small {{letter-spacing:2px}}
.toc-item {{display:flex;justify-content:space-between;padding:7px 10px;font-size:14px;margin:3px 0}}
.toc-item.active {{background:#09695e;color:white}}
.top-actions a {{background:white;color:#14685f}}
.topbar,.brand,.top-actions {{flex-wrap:wrap}}
</style>
</head>
<body>
<header class="topbar">
  <div class="brand" id="goHomeBrand">
    <div>
      <small>2026.12　/　期末复习</small>
      <h1>计算机网络</h1>
      17 类题型　训练 {total_train}　测试 {total_test}
    </div>
  </div>
  <div class="top-actions">
    <a href="全局总结.pdf" class="btn" style="text-decoration:none">速记 PDF ↗</a>
    <button class="btn mobile-toc-btn" id="toggleTocBtn">☰ 题型目录</button>
    <button class="btn" id="navHomeBtn"> 首页总览</button>
    <button class="btn amber" id="navWrongBtn"> 错题本 (<span id="wrongCountBadge">0</span>)</button>
    <button class="btn danger" id="resetAllBtn">↺ 重置进度</button>
  </div>
</header>

<div class="layout">
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-header">
      <h2>按重要性排名目录</h2>
      <span style="font-size:11px;color:#64748b;">No.1→17</span>
    </div>
    <div id="tocList"></div>
  </aside>
  <main class="main" id="mainArea"></main>
</div>

<script>
const TYPES_DATA = {DATA_JSON};
const STORAGE_KEY = "cn_final_exam_v3";

function loadState() {{
  try {{
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {{
      const parsed = JSON.parse(raw);
      return {{
        view: parsed.view || "home",
        typeId: parsed.typeId || "T01",
        mode: parsed.mode || "train",
        homeFilter: parsed.homeFilter || "all",
        done: parsed.done || {{}},
        wrong: parsed.wrong || {{}},
        openSteps: parsed.openSteps || {{}},     // qid -> array of open step indices (0..len-1)
        openAns: parsed.openAns || {{}},         // qid -> bool (answer panel open in train mode)
        openWarmups: parsed.openWarmups || {{}}, // "tid_idx" -> bool
        testDraft: parsed.testDraft || {{}},
        testSubmitted: parsed.testSubmitted || {{}},
        rubricChecked: parsed.rubricChecked || {{}}
      }};
    }}
  }} catch (e) {{}}
  return {{
    view: "home",
    typeId: "T01",
    mode: "train",
    homeFilter: "all",
    done: {{}},
    wrong: {{}},
    openSteps: {{}},
    openAns: {{}},
    openWarmups: {{}},
    testDraft: {{}},
    testSubmitted: {{}},
    rubricChecked: {{}}
  }};
}}

let state = loadState();
function saveState() {{
  try {{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }} catch (e) {{}}
}}

function allQuestions() {{
  const res = [];
  for (const t of TYPES_DATA) {{
    for (const q of t.train) res.push({{ ...q, mode: "train", type: t }});
    for (const q of t.test) res.push({{ ...q, mode: "test", type: t }});
  }}
  return res;
}}

function getTypeStats(t) {{
  const trTotal = t.train.length, teTotal = t.test.length;
  const trDone = t.train.filter(q => state.done[q.qid]).length;
  const teDone = t.test.filter(q => state.done[q.qid] || state.testSubmitted[q.qid]).length;
  const wrongCnt = [...t.train, ...t.test].filter(q => state.wrong[q.qid]).length;
  return {{ trTotal, teTotal, trDone, teDone, total: trTotal + teTotal, done: trDone + teDone, wrongCnt }};
}}

function isAllExpanded(q) {{
  const arr = state.openSteps[q.qid] || [];
  return arr.length >= q.walkthrough.length && !!state.openAns[q.qid];
}}

function tagBadgesHtml(t) {{
  const redHtml = t.is_red
    ? `<span class="badge red-exam" title="${{t.s15_ref || ''}}"> 红字大题</span>`
    : `<span class="badge black-exam" title="${{t.s15_ref || ''}}"> 黑字客观/小题</span>`;
  let drawHtml = "";
  if (t.draw_tag === "draw") drawHtml = `<span class="badge draw-must"> 必考画图</span>`;
  else if (t.draw_tag === "chart") drawHtml = `<span class="badge chart-topo"> 图表/拓扑</span>`;
  return redHtml + drawHtml;
}}

const titles="子网划分与路由聚合|IP 分片与再分片|TCP 拥塞窗口曲线|TCP 时序与流量控制|交换机自学习与 VLAN|CRC 校验|调制与编码波形|RIP 更新路由表|最长前缀匹配|逐跳地址与 ARP|CDMA 解码|时延与碰撞检测|奈氏与香农公式|封装效率|分层与协议辨析|海明码纠错|PPP 填充与还原".split("|");
function renderSidebar() {{
  const list = document.getElementById("tocList");
  list.innerHTML = TYPES_DATA.map(t => {{
    const st = getTypeStats(t);
    const pct = Math.round((st.done / st.total) * 100);
    const pillCls = t.rank <= 4 ? "top" : (t.rank <= 14 ? "mid" : "");
    const isAct = state.view === "type" && state.typeId === t.id;
    const iconTag = (t.draw_tag === "draw" ? " " : (t.draw_tag === "chart" ? " " : "")) + (t.is_red ? "" : "");
    return `
      <button class="toc-item ${{isAct ? "active" : ""}}" data-tid="${{t.id}}">
        <span>${{t.rank}}　${{titles[t.rank-1]}}</span>
        <span>${{st.done}}/${{st.total}}</span>
      </button>`;
  }}).join("");

  list.querySelectorAll(".toc-item").forEach(btn => {{
    btn.addEventListener("click", () => {{
      state.view = "type";
      state.typeId = btn.dataset.tid;
      saveState();
      document.getElementById("sidebar").classList.remove("open");
      render();
      window.scrollTo({{ top: 0, behavior: "smooth" }});
    }});
  }});

  const wrongTotal = Object.keys(state.wrong).filter(k => state.wrong[k]).length;
  document.getElementById("wrongCountBadge").textContent = wrongTotal;
}}

  const vocab15 = [
    ["MAC", "Medium Access Control", "媒体接入控制"],
    ["IP", "Internet Protocol", "网际协议"],
    ["UDP", "User Datagram Protocol", "用户数据报协议"],
    ["TCP", "Transmission Control Protocol", "传输控制协议"],
    ["ICMP", "Internet Control Message Protocol", "网际控制报文协议"],
    ["IGMP", "Internet Group Management Protocol", "网际组管理协议"],
    ["ARP", "Address Resolution Protocol", "地址解析协议"],
    ["CDMA", "Code Division Multiple Access", "码分多址"],
    ["CSMA/CD", "Carrier Sense Multiple Access with Collision Detection", "载波监听多点接入/碰撞检测"],
    ["RIP", "Routing Information Protocol", "路由信息协议"],
    ["OSPF", "Open Shortest Path First", "开放最短路径优先"],
    ["BGP", "Border Gateway Protocol", "边界网关协议"],
    ["CIDR", "Classless Inter-Domain Routing", "无分类域间路由选择"],
    ["DNS", "Domain Name System", "域名系统"],
    ["HTTP", "HyperText Transfer Protocol", "超文本传送协议"],
  ];

function renderHome() {{
  const allQ = allQuestions();
  const trAll = allQ.filter(q => q.mode === "train");
  const teAll = allQ.filter(q => q.mode === "test");
  const trDone = trAll.filter(q => state.done[q.qid]).length;
  const teDone = teAll.filter(q => state.done[q.qid] || state.testSubmitted[q.qid]).length;
  const wrongCnt = allQ.filter(q => state.wrong[q.qid]).length;
  const totalPct = Math.round(((trDone + teDone) / allQ.length) * 100);

  // Build 4-stage zero-background learning path sorted by learn_order 1..17
  const byLearn = [...TYPES_DATA].sort((a, b) => a.learn_order - b.learn_order);
  const stageMap = new Map();
  for (const t of byLearn) {{
    if (!stageMap.has(t.learn_stage)) stageMap.set(t.learn_stage, []);
    stageMap.get(t.learn_stage).push(t);
  }}
  const stagesHtml = [...stageMap.entries()].map(([stageName, items]) => `
    <div class="stage-box">
      <h4>${{stageName}}</h4>
      <div class="stage-chips">
        ${{items.map(t => {{
          const st = getTypeStats(t);
          const finished = st.trDone === st.trTotal;
          const shortName = titles[t.rank-1];
          const drawMark = t.draw_tag === "draw" ? "" : "";
          return `<button class="path-chip ${{finished ? "done" : ""}}" data-go-type="${{t.id}}" data-go-mode="train" title="${{t.title}}">
            <span>${{t.learn_order}}.</span> <b>No.${{t.rank}}</b>${{drawMark}} <span>${{shortName.slice(0, 11)}}${{shortName.length > 11 ? "…" : ""}}</span>
          </button>`;
        }}).join("")}}
      </div>
    </div>`).join("");

  const redCount = TYPES_DATA.filter(t => t.is_red).length;
  const drawOnlyCount = TYPES_DATA.filter(t => t.draw_tag === "draw").length;
  const chartAllCount = TYPES_DATA.filter(t => t.draw_tag === "draw" || t.draw_tag === "chart").length;

  const filteredTypes = TYPES_DATA.filter(t => {{
    if (state.homeFilter === "red") return t.is_red;
    if (state.homeFilter === "draw") return t.draw_tag === "draw";
    if (state.homeFilter === "chart") return t.draw_tag === "draw" || t.draw_tag === "chart";
    return true;
  }});

  const html = `
    <div class="start">
      <b>零基础建议学习顺序</b>
      <p>${{byLearn.map(t=>t.rank).join(" → ")}}</p>
      <button class="btn primary" data-go-type="T15" data-go-mode="train">从第 15 类开始学习</button>
      <span>　已完成 ${{trDone + teDone}} / ${{allQ.length}} 题</span>
    </div>
    <details class="vocab15-card"><summary>考前默写 · 15 个必背概念与英文全称</summary>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <h2 style="margin:0;font-size:15px;color:#92400e;"> 老师锁定必背 15 个概念默写清单（中英文全称，名词解释考前必过）</h2>
        <button class="btn sm amber" data-go-type="T15" data-go-mode="train">前往 No.15 默写自测 →</button>
      </div>
      <div class="vocab15-grid">
        ${{vocab15.map(([abbr, en, zh], i) => `<div class="vocab15-item"><b>${{i+1}}. <code>${{abbr}}</code></b> · ${{zh}}<br><span style="color:#64748b;font-size:11px;">${{en}}</span></div>`).join("")}}
      </div>
    </details>

    <details class="path-card"><summary>零基础建议学习顺序 · 4 个阶段，17 类题</summary>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div>
          
          <p style="margin:0;font-size:12.5px;color:#334155;">下方总目录按<b>最新课堂划重点（No.1→14 全部为红字大题，No.15→17 黑字客观/小题）</b>排列；零基础可按 4 阶段 17 站顺序学习（带  为必考亲手画图题）：</p>
        </div>
      </div>
      <div class="path-stages">${{stagesHtml}}</div>
    </details>

    <div class="card">
      <h2 style="margin:0;font-size:18px">题型目录 · 按重要性排序</h2>
      <div class="filter-bar">
        <button class="filter-pill ${{state.homeFilter === "all" ? "active" : ""}}" data-home-filter="all">全部题型 (17)</button>
        <button class="filter-pill red-f ${{state.homeFilter === "red" ? "active" : ""}}" data-home-filter="red"> 仅看红字大题 (${{redCount}})</button>
        <button class="filter-pill draw-f ${{state.homeFilter === "draw" ? "active" : ""}}" data-home-filter="draw"> 仅看必考亲手画图题 (${{drawOnlyCount}})</button>
        <button class="filter-pill ${{state.homeFilter === "chart" ? "active" : ""}}" data-home-filter="chart"> 全部画图与图表/拓扑题 (${{chartAllCount}})</button>
      </div>
    </div>

    <div class="home-grid">
      ${{filteredTypes.map(t => {{
        const st = getTypeStats(t);
        const pillCls = t.rank <= 4 ? "top" : (t.rank <= 14 ? "mid" : "");
        const drawCardCls = t.draw_tag === "draw" ? "is-draw-card" : "";
        return `
          <div class="type-card ${{drawCardCls}}">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">
                  <span class="rank-pill ${{pillCls}}">重要性第 ${{t.rank}} 名</span>
                  ${{tagBadgesHtml(t)}}
                  <span class="learn-pill">零基础第 ${{t.learn_order}} 站</span>
                </div>
                <span class="badge src">${{t.chapter}}</span>
              </div>
              <h3>${{t.title}}</h3>
              <p class="reason"><b>排序依据：</b>${{t.rank_reason}}</p>
            </div>
            <div class="card-foot">
              <span style="font-size:12px;color:var(--text-muted);">
                训练 ${{st.trDone}}/${{st.trTotal}} · 测试 ${{st.teDone}}/${{st.teTotal}}
              </span>
              <div style="display:flex;gap:6px;">
                <button class="btn sm primary" data-go-type="${{t.id}}" data-go-mode="train">概念课与带做</button>
                <button class="btn sm" data-go-type="${{t.id}}" data-go-mode="test">闭卷测试</button>
              </div>
            </div>
          </div>`;
      }}).join("")}}
    </div>`;

  const main = document.getElementById("mainArea");
  main.innerHTML = html;
  main.querySelectorAll("[data-home-filter]").forEach(btn => {{
    btn.addEventListener("click", () => {{
      state.homeFilter = btn.dataset.homeFilter;
      saveState();
      renderHome();
    }});
  }});
  main.querySelectorAll("[data-go-type]").forEach(btn => {{
    btn.addEventListener("click", () => {{
      state.view = "type";
      state.typeId = btn.dataset.goType;
      state.mode = btn.dataset.goMode;
      saveState();
      render();
      window.scrollTo({{ top: 0, behavior: "smooth" }});
    }});
  }});
}}

function renderTrainCard(q, idx) {{
  const totalSteps = q.walkthrough.length;
  const openSet = new Set(state.openSteps[q.qid] || []);
  const ansOpen = !!state.openAns[q.qid];
  const allOpen = isAllExpanded(q);
  const isDone = !!state.done[q.qid];
  const isWrong = !!state.wrong[q.qid];

  // Next unopened step index (or 'ans' if all steps open but ans closed)
  let nextIdx = -1;
  for (let i = 0; i < totalSteps; i++) {{
    if (!openSet.has(i)) {{ nextIdx = i; break; }}
  }}

  const readingHtml = `
    <div class="tbl-scroll">
      <table class="ans-tbl">
        <tr><th>题干原话 / 条件</th><th>对应符号 / 对象</th><th>统一单位 / 标准口径</th><th>关键备注</th></tr>
        ${{q.reading_table.map(row => `<tr>${{row.map(c => `<td>${{c}}</td>`).join("")}}</tr>`).join("")}}
      </table>
    </div>`;

  const stepsHtml = q.walkthrough.map((s, si) => {{
    const isOpen = openSet.has(si);
    return `
      <div class="step-panel">
        <button class="step-toggle" data-toggle-step="${{q.qid}}" data-sidx="${{si}}" aria-expanded="${{isOpen}}">
          <span>${{isOpen || !s.predict ? s.title : `先试第 ${{si+1}} 步 · ${{s.predict}}`}}</span>
          <span style="font-size:12px;flex-shrink:0;">${{isOpen ? "▾ 收起" : "▸ 展开"}}</span>
        </button>
        ${{isOpen ? `<div class="step-body">${{s.body}}</div>` : ""}}
      </div>`;
  }}).join("");

  const rubricHtml = q.rubric.map((r, ri) => {{
    const key = `${{q.qid}}_${{ri}}`;
    return `<label class="rubric-item"><input type="checkbox" data-rubric="${{key}}" ${{state.rubricChecked[key] ? "checked" : ""}}><span>${{r}}</span></label>`;
  }}).join("");

  return `
    <article class="q-card ${{isWrong ? "is-wrong" : (isDone ? "is-done" : "")}}" id="card_${{q.qid}}">
      <div class="q-head">
        <div class="q-badges">
          <span class="badge train">训练 ${{idx + 1}} · ${{q.qid}}</span>
          <span class="badge src">${{q.source}}</span>
          <span class="badge src">${{q.ans_type}}</span>
          ${{isDone ? '<span class="badge done">✓ 已掌握</span>' : ""}}
          ${{isWrong ? '<span class="badge wrong"> 错题</span>' : ""}}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn sm ${{isDone ? "green" : ""}}" data-toggle-done="${{q.qid}}">${{isDone ? "✓ 已掌握" : "标记已掌握"}}</button>
          <button class="btn sm ${{isWrong ? "danger" : ""}}" data-toggle-wrong="${{q.qid}}">${{isWrong ? " 移出错题" : "☆ 加入错题"}}</button>
          <button class="btn sm" data-reset-q="${{q.qid}}">↺ 重练</button>
        </div>
      </div>

      <div class="q-stem">${{q.stem}}</div>
      ${{q.svg ? `<div class="svg-wrap">${{q.svg}}</div>` : ""}}

      <div class="elem-label"><span>① 读题翻译（拆已知量、符号、统一单位与待求量）</span></div>
      ${{readingHtml}}

      <div class="elem-label">
        <span>② 定制零跳步分步带做（可逐点击展开，也可点单步开关）</span>
        <div class="walk-controls">
          ${{!allOpen ? `<button class="btn primary sm" data-next-step="${{q.qid}}">${{nextIdx !== -1 ? `▶ 展开第 ${{nextIdx + 1}} 步` : "▶ 展开考场标准作答"}}</button>` : ""}}
          <button class="btn sm" data-toggle-all="${{q.qid}}">${{allOpen ? "▴ 全部收起" : "▾ 全部展开"}}</button>
        </div>
      </div>
      ${{stepsHtml}}

      <div class="step-panel" style="border-color:#a7f3d0;background:#f0fdf4;">
        <button class="step-toggle" style="background:#dcfce7;color:#065f46;" data-toggle-ans="${{q.qid}}" aria-expanded="${{ansOpen}}">
          <span>③ 考场标准作答 + ④ 逐条建议得分点与本题专属避坑</span>
          <span style="font-size:12px;flex-shrink:0;">${{ansOpen ? "▾ 收起" : "▸ 展开"}}</span>
        </button>
        ${{ansOpen ? `
          <div class="ans-block" style="border:none;margin-top:0;border-radius:0;">
            <div>${{q.answer}}</div>
            <div class="rubric-box">
              <h6>建议得分点（逐条勾选自查）</h6>
              ${{rubricHtml}}
            </div>
            <div class="pitfall-box"><b> 本题专属避坑：</b>${{q.pitfall}}</div>
          </div>` : ""}}
      </div>
    </article>`;
}}

function renderTestCard(q, idx) {{
  const submitted = !!state.testSubmitted[q.qid];
  const isDone = !!state.done[q.qid];
  const isWrong = !!state.wrong[q.qid];
  const draft = state.testDraft[q.qid] || "";
  const rubricHtml = q.rubric.map((r, ri) => {{
    const key = `${{q.qid}}_${{ri}}`;
    return `<label class="rubric-item"><input type="checkbox" data-rubric="${{key}}" ${{state.rubricChecked[key] ? "checked" : ""}}><span>${{r}}</span></label>`;
  }}).join("");

  return `
    <article class="q-card ${{isWrong ? "is-wrong" : ((submitted || isDone) ? "is-done" : "")}}" id="card_${{q.qid}}">
      <div class="q-head">
        <div class="q-badges">
          <span class="badge test">独立测试 ${{idx + 1}} · ${{q.qid}}</span>
          <span class="badge src">${{q.source}}</span>
          ${{submitted ? `<span class="badge src">${{q.ans_type}}</span>` : ""}}
          ${{submitted ? '<span class="badge done">✓ 已交卷</span>' : '<span class="badge src">闭卷作答中</span>'}}
          ${{isWrong ? '<span class="badge wrong"> 错题</span>' : ""}}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn sm ${{isWrong ? "danger" : ""}}" data-toggle-wrong="${{q.qid}}">${{isWrong ? " 移出错题" : "☆ 加入错题"}}</button>
          <button class="btn sm" data-reset-q="${{q.qid}}">↺ 重新作答</button>
        </div>
      </div>

      <div class="q-stem">${{q.stem}}</div>
      ${{q.svg ? `<div class="svg-wrap">${{q.svg}}</div>` : ""}}

      <label style="font-size:12.5px;font-weight:700;color:var(--text-muted);display:block;margin-top:6px;">独立作答区（输入关键步骤/结果，或纸上写完后直接交卷）：</label>
      <textarea class="test-input" data-test-input="${{q.qid}}" placeholder="在此写下你的思路、计算过程和最终结果..." ${{submitted ? "readonly" : ""}}>${{draft.replace(/</g,"&lt;")}}</textarea>

      ${{!submitted ? `
        <div class="test-lock-note">
           <b>测试模式已彻底隐藏概念讲解、提示、步骤与答案</b>。独立作答完成后点击「交卷查看解析与得分点」。
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn primary" data-submit-test="${{q.qid}}">✔ 交卷查看解析与得分点</button>
          <button class="btn" data-toggle-done="${{q.qid}}">${{isDone ? "✓ 已标记完成" : "仅标记已完成"}}</button>
        </div>
      ` : `
        <div class="ans-block">
          <h5>参考答案</h5>
          <div>${{q.answer}}</div>
          <div style="margin-top:10px;">
            <b>关键解题步骤：</b>
            <ol style="margin:6px 0 0;padding-left:20px;">
              ${{q.steps.map(s => `<li style="margin-bottom:4px;">${{s}}</li>`).join("")}}
            </ol>
          </div>
          <div class="rubric-box">
            <h6>建议得分点核对（逐条勾选答对项）</h6>
            ${{rubricHtml}}
          </div>
          <div class="pitfall-box"><b> 本题易错复盘：</b>${{q.pitfall}}</div>
        </div>
      `}}
    </article>`;
}}

function renderTypeView() {{
  const t = TYPES_DATA.find(x => x.id === state.typeId) || TYPES_DATA[0];
  const st = getTypeStats(t);
  const pillCls = t.rank <= 4 ? "top" : (t.rank <= 9 ? "mid" : "");

  const prevT = TYPES_DATA.find(x => x.rank === t.rank - 1);
  const nextT = TYPES_DATA.find(x => x.rank === t.rank + 1);
  const nextLearnT = TYPES_DATA.find(x => x.learn_order === t.learn_order + 1);

  // Train-only前置概念课 + 热身自测 + 4大思路模块；Test mode hides ALL of them!
  const warmupsHtml = t.warmups.map((w, wi) => {{
    const wkey = `${{t.id}}_${{wi}}`;
    const isOpen = !!state.openWarmups[wkey];
    return `
      <div class="warmup-item">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
          <div><b>热身 ${{wi + 1}}：</b>${{w.q}}</div>
          <button class="btn sm" data-toggle-warmup="${{wkey}}" style="flex-shrink:0;">${{isOpen ? "收起答案" : "核对答案"}}</button>
        </div>
        ${{isOpen ? `<div class="warmup-ans">${{w.a}}</div>` : ""}}
      </div>`;
  }}).join("");

  const [task,example,prompt,expected,why]=t.intro;
  const trainPrependHtml = `
    <section class="concept-card" id="conceptLessonPanel">
      <h3>从一个小问题开始 · 自拟示范</h3>
      <p>${{t.context}}</p>
      ${{t.before ? `<button class="btn sm" data-jump-type="${{TYPES_DATA[t.before-1].id}}">回顾第 ${{t.before}} 类 · ${{titles[t.before-1]}}</button>` : ""}}
      <p>${{task}}</p><p>${{example}}</p>
      <form id="predict">
        <label for="guess"><b>自己试一步</b>　${{prompt}}</label>
        <div><input id="guess" autocomplete="off"><button class="btn primary">核对</button>
        <button class="btn" type="button" id="reveal">看解法</button></div>
        <p role="status"></p>
      </form>
      <h3>概念课 · 从示范到考题</h3>
      <div class="concept-body">${{t.concept_lesson}}</div>
      ${{t.rank===15 ? `<h4>反向默写 · 先写缩写和英文全称，再逐项核对</h4>${{vocab15.map(([a,e,z])=>`<details><summary>${{z}}</summary>${{a}} · ${{e}}</details>`).join("")}}` : ""}}
      <div class="warmup-sec">
        <h4> 进题前 10 秒热身自测（口算后点核对）</h4>
        ${{warmupsHtml}}
      </div>
    </section>
    <section class="card" id="guidePanels" style="padding-top:14px;">
      <div class="guide-grid" style="margin-top:0;">
        <div class="guide-box blue">
          <h4> 题型识别信号</h4>
          <ul>${{t.signals.map(s => `<li>${{s}}</li>`).join("")}}</ul>
        </div>
        <div class="guide-box">
          <h4> 适用条件与核心公式</h4>
          <ul>${{t.conditions.map(c => `<li>${{c}}</li>`).join("")}}</ul>
        </div>
        <div class="guide-box">
          <h4> 通用解题步骤</h4>
          <ul>${{t.steps.map(s => `<li>${{s}}</li>`).join("")}}</ul>
        </div>
        <div class="guide-box warn">
          <h4> 常见陷阱</h4>
          <ul>${{t.pitfalls.map(p => `<li>${{p}}</li>`).join("")}}</ul>
        </div>
      </div>
    </section>`;

  const testPrependHtml = `
    <div class="test-banner" id="testClosedBookBanner">
       <b>当前为闭卷测试模式</b>：已自动隐藏概念讲解、热身题、识别信号、适用条件、解题步骤与常见陷阱。独立完成后请点击每题下方的「交卷查看解析与得分点」。
    </div>`;

  const questionsHtml = state.mode === "train"
    ? t.train.map((q, i) => renderTrainCard(q, i)).join("")
    : t.test.map((q, i) => renderTestCard(q, i)).join("");

  const main = document.getElementById("mainArea");
  main.innerHTML = `
    <section class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="rank-pill ${{pillCls}}">重要性第 ${{t.rank}} 名</span>
          ${{tagBadgesHtml(t)}}
          <span class="learn-pill">零基础第 ${{t.learn_order}} 站 · ${{t.learn_stage}}</span>
          <span class="badge src">${{t.chapter}}</span>
          <span class="badge done">本类进度 ${{st.done}} / ${{st.total}}</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${{prevT ? `<button class="btn sm" data-jump-type="${{prevT.id}}">← 排名 No.${{prevT.rank}}</button>` : ""}}
          ${{nextT ? `<button class="btn sm" data-jump-type="${{nextT.id}}">排名 No.${{nextT.rank}} →</button>` : ""}}
          ${{nextLearnT ? `<button class="btn sm amber" data-jump-type="${{nextLearnT.id}}">零基础下一站 (第${{nextLearnT.learn_order}}站) →</button>` : ""}}
        </div>
      </div>
      <h2 style="margin:10px 0 6px;font-size:19px;line-height:1.4;">${{t.title}}</h2>
      <p style="margin:0;font-size:13px;color:var(--text-muted);"><b>排名依据：</b>${{t.rank_reason}}</p>
    </section>

    <div class="mode-bar">
      <div class="tabs">
        <button class="tab-btn ${{state.mode === "train" ? "active train" : ""}}" id="switchTrainBtn">
           训练模式 · 概念课与零跳步带做 (${{st.trDone}}/${{st.trTotal}})
        </button>
        <button class="tab-btn ${{state.mode === "test" ? "active test" : ""}}" id="switchTestBtn">
           测试模式 · 闭卷独立交卷 (${{st.teDone}}/${{st.teTotal}})
        </button>
      </div>
      <button class="btn sm" id="resetTypeBtn">↺ 重练本题型全部题目</button>
    </div>

    ${{state.mode === "train" ? trainPrependHtml : testPrependHtml}}
    ${{questionsHtml}}
  `;

  const form=main.querySelector("#predict");
  if(form) {{
    const out=form.querySelector("p");
    form.onsubmit=e=>{{
      e.preventDefault();
      const value=form.querySelector("input").value.normalize("NFKC").replaceAll(" ","").trim().toUpperCase();
      out.textContent=value===expected ? "答对了。"+why : "再检查一次，也可以点「看解法」核对推导。";
    }};
    form.querySelector("#reveal").onclick=()=>out.textContent=expected+"。"+why;
  }}
  document.getElementById("switchTrainBtn").addEventListener("click", () => {{
    state.mode = "train"; saveState(); render();
  }});
  document.getElementById("switchTestBtn").addEventListener("click", () => {{
    state.mode = "test"; saveState(); render();
  }});
  document.getElementById("resetTypeBtn").addEventListener("click", () => {{
    for (const q of [...t.train, ...t.test]) {{
      delete state.done[q.qid];
      delete state.openSteps[q.qid];
      delete state.openAns[q.qid];
      delete state.testSubmitted[q.qid];
      delete state.testDraft[q.qid];
    }}
    saveState(); render();
  }});
  main.querySelectorAll("[data-jump-type]").forEach(b => {{
    b.addEventListener("click", () => {{
      state.typeId = b.dataset.jumpType; saveState(); render();
      window.scrollTo({{ top: 0, behavior: "smooth" }});
    }});
  }});
  main.querySelectorAll("[data-toggle-warmup]").forEach(b => {{
    b.addEventListener("click", () => {{
      const k = b.dataset.toggleWarmup;
      state.openWarmups[k] = !state.openWarmups[k];
      saveState(); render();
    }});
  }});
  bindQuestionEvents(main);
}}

function renderWrongView() {{
  const wrongQs = allQuestions().filter(q => state.wrong[q.qid]);
  const main = document.getElementById("mainArea");
  if (!wrongQs.length) {{
    main.innerHTML = `
      <div class="card" style="text-align:center;padding:42px 20px;">
        <h2 style="margin:0 0 8px;">错题本目前为空 🎉</h2>
        <p style="color:var(--text-muted);font-size:13.5px;">在训练或测试过程中点击「☆ 加入错题」，即可在此集中复习与重练。</p>
        <button class="btn primary" id="backHomeEmpty">返回题型总览</button>
      </div>`;
    document.getElementById("backHomeEmpty").addEventListener("click", () => {{
      state.view = "home"; saveState(); render();
    }});
    return;
  }}

  main.innerHTML = `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <h2 style="margin:0 0 4px;font-size:18px;"> 我的错题本（共 ${{wrongQs.length}} 题）</h2>
          <p style="margin:0;font-size:13px;color:var(--text-muted);">按题型重要性顺序汇总，可直接重练或移出错题本。</p>
        </div>
        <button class="btn sm" id="clearWrongBtn">清空错题本</button>
      </div>
    </div>
    ${{wrongQs.map((q, i) => `
      <div style="margin-bottom:6px;font-size:12.5px;font-weight:700;color:var(--primary);">
        所属题型：No.${{q.type.rank}} ${{q.type.title}}
      </div>
      ${{q.mode === "train" ? renderTrainCard(q, i) : renderTestCard(q, i)}}
    `).join("")}}`;

  document.getElementById("clearWrongBtn").addEventListener("click", () => {{
    state.wrong = {{}}; saveState(); render();
  }});
  bindQuestionEvents(main);
}}

function findQuestion(qid) {{
  for (const t of TYPES_DATA) {{
    for (const q of [...t.train, ...t.test]) if (q.qid === qid) return q;
  }}
  return null;
}}

function bindQuestionEvents(root) {{
  // Individual step toggle
  root.querySelectorAll("[data-toggle-step]").forEach(btn => {{
    btn.addEventListener("click", () => {{
      const qid = btn.dataset.toggleStep;
      const si = parseInt(btn.dataset.sidx, 10);
      const set = new Set(state.openSteps[qid] || []);
      if (set.has(si)) set.delete(si); else set.add(si);
      state.openSteps[qid] = [...set].sort((a, b) => a - b);
      saveState(); render();
    }});
  }});
  // Progressive next step
  root.querySelectorAll("[data-next-step]").forEach(btn => {{
    btn.addEventListener("click", () => {{
      const qid = btn.dataset.nextStep;
      const q = findQuestion(qid);
      if (!q) return;
      const set = new Set(state.openSteps[qid] || []);
      let opened = false;
      for (let i = 0; i < q.walkthrough.length; i++) {{
        if (!set.has(i)) {{ set.add(i); opened = true; break; }}
      }}
      if (opened) state.openSteps[qid] = [...set].sort((a, b) => a - b);
      else state.openAns[qid] = true;
      saveState(); render();
    }});
  }});
  // Synced expand-all / collapse-all toggle
  root.querySelectorAll("[data-toggle-all]").forEach(btn => {{
    btn.addEventListener("click", () => {{
      const qid = btn.dataset.toggleAll;
      const q = findQuestion(qid);
      if (!q) return;
      if (isAllExpanded(q)) {{
        state.openSteps[qid] = [];
        state.openAns[qid] = false;
      }} else {{
        state.openSteps[qid] = q.walkthrough.map((_, i) => i);
        state.openAns[qid] = true;
      }}
      saveState(); render();
    }});
  }});
  // Answer panel toggle
  root.querySelectorAll("[data-toggle-ans]").forEach(btn => {{
    btn.addEventListener("click", () => {{
      const qid = btn.dataset.toggleAns;
      state.openAns[qid] = !state.openAns[qid];
      saveState(); render();
    }});
  }});
  // Mark done / wrong (preserves openSteps & openAns completely!)
  root.querySelectorAll("[data-toggle-done]").forEach(btn => {{
    btn.addEventListener("click", () => {{
      const qid = btn.dataset.toggleDone;
      state.done[qid] = !state.done[qid];
      saveState(); render();
    }});
  }});
  root.querySelectorAll("[data-toggle-wrong]").forEach(btn => {{
    btn.addEventListener("click", () => {{
      const qid = btn.dataset.toggleWrong;
      state.wrong[qid] = !state.wrong[qid];
      if (!state.wrong[qid]) delete state.wrong[qid];
      saveState(); render();
    }});
  }});
  // Single question reset
  root.querySelectorAll("[data-reset-q]").forEach(btn => {{
    btn.addEventListener("click", () => {{
      const qid = btn.dataset.resetQ;
      delete state.done[qid];
      delete state.openSteps[qid];
      delete state.openAns[qid];
      delete state.testSubmitted[qid];
      delete state.testDraft[qid];
      Object.keys(state.rubricChecked).forEach(k => {{
        if (k.startsWith(qid + "_")) delete state.rubricChecked[k];
      }});
      saveState(); render();
    }});
  }});
  root.querySelectorAll("[data-test-input]").forEach(ta => {{
    ta.addEventListener("input", () => {{
      state.testDraft[ta.dataset.testInput] = ta.value;
      saveState();
    }});
  }});
  root.querySelectorAll("[data-submit-test]").forEach(btn => {{
    btn.addEventListener("click", () => {{
      const qid = btn.dataset.submitTest;
      state.testSubmitted[qid] = true;
      state.done[qid] = true;
      saveState(); render();
    }});
  }});
  root.querySelectorAll("[data-rubric]").forEach(cb => {{
    cb.addEventListener("change", () => {{
      state.rubricChecked[cb.dataset.rubric] = cb.checked;
      saveState();
    }});
  }});
}}

function render() {{
  const scrollY = window.scrollY;
  renderSidebar();
  if (state.view === "home") renderHome();
  else if (state.view === "wrong") renderWrongView();
  else renderTypeView();
  window.scrollTo(0, scrollY);
}}

document.getElementById("goHomeBrand").addEventListener("click", () => {{
  state.view = "home"; saveState(); render(); window.scrollTo(0, 0);
}});
document.getElementById("navHomeBtn").addEventListener("click", () => {{
  state.view = "home"; saveState(); render(); window.scrollTo(0, 0);
}});
document.getElementById("navWrongBtn").addEventListener("click", () => {{
  state.view = "wrong"; saveState(); render(); window.scrollTo(0, 0);
}});
document.getElementById("resetAllBtn").addEventListener("click", () => {{
  if (confirm("确定清空所有完成进度、交卷记录与错题标记吗？")) {{
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    render();
  }}
}});
document.getElementById("toggleTocBtn").addEventListener("click", () => {{
  document.getElementById("sidebar").classList.toggle("open");
}});

render();
</script>
</body>
</html>
"""

OUT_PATH = os.path.join(os.path.dirname(BASE_DIR), "题型汇编.html")
with open(OUT_PATH, "w", encoding="utf-8") as f:
    f.write(HTML_TEMPLATE)

print(f"SUCCESS: Wrote {OUT_PATH}")
print(f"Stats: {len(ALL_TYPES)} types, {total_train} training, {total_test} test, {total_train+total_test} total, {len(HTML_TEMPLATE)/1024:.1f} KB")
