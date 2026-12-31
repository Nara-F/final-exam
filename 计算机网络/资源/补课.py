from pathlib import Path

def enrich(types):
    lines = Path(__file__).with_name("入门.txt").read_text().splitlines()
    for t,line in zip(types,lines,strict=True):
        t['intro'] = line.split('|')
        assert len(t['intro']) == 5
    q = types[13]['train'][1]
    q['source']='自拟综合题（分层开销、UDP 分片与 TCP 分段对照）'
    q['stem']+='<br>（3）改发 1800 B 正文，TCP 每段最多装 1000 B 正文，尽量装满。每段 TCP 首部 20 B，IP 和以太网开销同上，无 IP 分片。求总字节和效率。'
    q['reading_table'].append(['TCP 先拆正文','每段上限 MSS','1000 B','每段各加三层开销'])
    q['walkthrough'].append(dict(title='改用 TCP，先拆正文再分别加首部', body='1800 = 1000 + 800，需两段。与上一问先加 UDP 首部再拆不同，这里每段都要独立编号，因此各带 TCP 首部。每段开销 20 + 20 + 18 = 58 B。两帧分别是 1000 + 58 = 1058 B、800 + 58 = 858 B，共 1058 + 858 = 1916 B。效率 1800 ÷ 1916 × 100% ≈ 93.95%。'))
    q['answer']+='<p>（3）两段分别承载 1000 B、800 B，总量 1800 + 2 × 58 = 1916 B，效率约 93.95%。</p>'
    q['rubric']+=['拆成 1000 B 和 800 B 两段，各加 58 B','以 1916 B 为分母算得约 93.95%']
    q['pitfall']+=' TCP 的第二段即使没装满也要加完整首部。'
    t=types[14]
    t['concept_lesson']="""<h4>一条消息交给下一层，长度会变吗？</h4>
<p>应用交给运输层 12 字节（B）正文。运输层采用 UDP，加上 8 B 控制信息，也叫首部。猜一猜网络层收到多少字节？</p>
<details><summary>核对长度，认识两种叫法</summary>12 + 8 = 20 B。从两端的 UDP 看，这 20 B 是它们按协议交换的整体，叫运输层协议数据单元（PDU）。沿本机向下交给网络层，同一份 20 B 是请它运送的内容，叫网络层服务数据单元（SDU）。IPv4 再加 20 B 首部，共 40 B。两端同层约定格式是水平的协议，本机下层替上层运送是垂直的服务。</details>""" + t['concept_lesson']
    t['concept_lesson']+="""
<h4>同一次通信，为什么有时数出七层，有时只有四层？</h4>
<p>从上往下读。把相邻任务合并就能对照不同模型。比如格式转换归到 OSI 表示层，在五层模型中随应用层一起讨论。</p>
<table class="ans-tbl"><tr><th>OSI 七层</th><th>教材五层</th><th>TCP/IP 四层</th></tr>
<tr><td>应用、表示、会话</td><td>应用</td><td>应用</td></tr><tr><td>运输</td><td>运输</td><td>运输</td></tr><tr><td>网络</td><td>网络</td><td>网际</td></tr><tr><td>数据链路、物理</td><td>数据链路、物理</td><td>网络接口</td></tr></table>
<h4>两段链路接力，一条消息传完每段需 6 秒。忽略传播和额外开销，拆成两等份会怎样？</h4>
<p>电路交换先建立专用通路，空闲也占资源。报文交换要在中间站收齐整条再发，用 6 + 6 = 12 秒。分组交换每份只需 3 秒。第 3 至 6 秒，中间站转发第一份，同时源站发送第二份。再用 3 秒转发第二份，共 9 秒。两段链路能同时工作，这就是流水线。</p>
<h4>多路信号合用一条线路，接收方靠什么区分？</h4>
<table class="ans-tbl"><tr><th>复用方法</th><th>识别线索</th></tr><tr><td>频分 FDM</td><td>同时占不同频带，如不同广播电台</td></tr><tr><td>波分 WDM</td><td>光纤中用不同波长的光</td></tr><tr><td>时分 TDM</td><td>轮流使用固定时隙，空闲也留位</td></tr><tr><td>统计时分 STDM</td><td>有数据才分配时隙，须标明来源</td></tr><tr><td>码分 CDM</td><td>同频同时，用不同码序列分辨，见第 11 类</td></tr></table>"""
    import json
    extra=Path(__file__).with_name('变式.json')
    if extra.exists():
        for key,body in json.loads(extra.read_text()).items():
            topic=next(t for t in types if t['id']==key)
            topic['train'][-1]['walkthrough'].append(dict(title='换个条件再试一次',body=body))
    prompts={}
    for line in Path(__file__).with_name('预测.txt').read_text().splitlines():
        qid,items=line.split(' ',1)
        prompts[qid]=items.split('|')
    for t,line in zip(types,Path(__file__).with_name('前置.txt').read_text().splitlines(),strict=True):
        prev,t['context'],_,_=line.split('|')
        t['before']=int(prev)
        for q in t['train']:
            steps=[s for s in q['walkthrough'] if s['title']!='换个条件再试一次']
            for s,prompt in zip(steps,prompts[q['qid']],strict=True):
                s['predict']=prompt
    q=types[10]['test'][1]
    q['source']='自拟题 [合成记录核查与解码]'
    q['stem']=q['stem'].split('：<br>（1）')[0]+'。无噪声，记录员把合成信号抄成 (+1,−1,−1,−1)，其中恰好一项抄错。<br>（1）找出错误位置、正确值及抄录值减真实值的差。<br>（2）用修正后的信号分别解码四站，核对发送日志。'
    q['answer']=q['answer'].replace('。<br>（2）','。与抄录逐项对比，只有第 3 项不同，应将 −1 改为 −3，差为 −1 − (−3) = +2。<br>（2）')
    q['steps'][0]+=' 逐项对照记录并按指定方向相减。'
    q['rubric'].append('定位第 3 项并算出抄录值比实际高 2')
    q['pitfall']='先修正记录再解码。差值按抄录减真实，不能把两数的次序颠倒。'
    q=types[16]['test'][0]
    q['source']='自拟题 [异步链路转义记录排错]'
    q['stem']=q['stem'].split('。请写出')[0]+'。本链路要求所有低于 0x20 的控制字符均转义。发送器输出的数据区为 <code>7D 5E 15 7D 5D 7D 23 7D 5E 7D 5E</code>。先按接收规则逐组核查，指出哪两个原始字节处理有误、各自原因，再写出修正后的完整数据区。'
    q['answer']='按原数据顺序分组为 [7D 5E] [15] [7D 5D] [7D 23] [7D 5E] [7D 5E]。第 2 组的 15 是未转义的控制字符。第 5 组会被还原为 7E，与所需的 5E 不同。<br>'+q['answer']
    q['steps'].insert(0,'以 7D 和其后一个字节为一组，对照原始输入定位第 2、5 组。')
    q['rubric'].append('解释两处错误，一处漏转义，另一处误转义')
    for i,body in [(10,'设两站用 (+1,+1) 和 (+1,−1)，都发 1，记录写成 (2,2)，哪一项不对？先自行合成。<details><summary>核对抄录</summary>真实值 (1+1,1−1)=(2,0)。第 2 项多记 2−0=2，改回 0 后再解码，两站都得到 (2+0)/2=1。</details>'),(16,'原始字节 5D 7D 被写成 7D 5D 7D 5D，哪组多做了转义？<details><summary>核对分组</summary>两个 [7D 5D] 都会还原成 7D，第一组应保留普通字节 5D，故改成 5D 7D 5D。</details>')]:
        types[i]['train'][1 if i==10 else 0]['walkthrough'].append(dict(title='如何核查一份有误的记录',body=body))
