// 猫国倍速 v1.0 · 本地书签脚本。只增加前台游戏的原生 tick，不改全局计时器或存档字段。
(() => {
  'use strict';
  const hrefOK = () => location.origin === 'https://lolitalibrary.com' &&
    ['/maomao/', '/maomao/index.html'].includes(location.pathname);
  if (!hrefOK() || window.top !== window) {
    alert('请先打开猫国建设者的游戏标签页，再点「猫国倍速」书签。\nhttps://lolitalibrary.com/maomao/#');
    return;
  }
  const id = 'mmspeed-local-panel-v1';
  const reveal = 'mmspeed-local-show';
  const existing = document.getElementById(id);
  if (existing) { existing.dispatchEvent(new Event(reveal)); return; }

  const host = document.createElement('div');
  host.id = id;
  const shadow = host.attachShadow({mode: 'open'});
  const cat = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3 11.4 3.7 4l5.6 3a11 11 0 0 1 5.4 0l5.6-3 .4 7.4c.4 5.4-2.6 9.1-8.7 9.1s-9.1-3.7-8.7-9.1Z"/><path d="M12 10v3.3l2.4 1.4"/></svg>';
  shadow.innerHTML = `<style>
    :host {all:initial!important;position:fixed!important;right:12px!important;bottom:14px!important;z-index:2147483646!important;display:block!important;width:max-content!important;max-width:calc(100vw - 24px)!important;color-scheme:light!important;direction:ltr!important}
    *,*::before,*::after{box-sizing:border-box} [hidden]{display:none!important}
    .panel,.pill{font:14px/1.45 system-ui,"Microsoft YaHei",sans-serif;color:#192f29;letter-spacing:0;text-align:left;background:#fbfcf8;border:1px solid #aab8a9;box-shadow:0 6px 24px #182c2830;border-radius:15px}
    .panel{width:274px;max-width:calc(100vw - 24px);max-height:calc(100vh - 30px);overflow:auto;padding:15px}
    button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}button:focus-visible{outline:3px solid #b86d16;outline-offset:2px}button:disabled{cursor:not-allowed;opacity:.45}
    header,.meta,.reading,.foot,.brand,.pill{display:flex;align-items:center}header,.meta,.reading,.foot{justify-content:space-between}.brand{gap:9px}.icon{background:#dbe9da;display:grid;place-items:center;width:33px;height:33px;border-radius:10px;color:#295041}
    h2{font:700 18px/1.25 system-ui,"Microsoft YaHei",sans-serif;letter-spacing:.02em;margin:0}.mini{border:1px solid #d3dbd0;border-radius:8px;background:transparent;width:29px;height:29px;display:grid;place-items:center}.mini:hover,.quit:hover{background:#e9eee6}
    .meta{font-size:12px;margin:15px 0 7px;color:#4c6056}.status{color:#355f50;font-weight:650;display:inline-flex;align-items:center;gap:5px}.status::before,.dot{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#87968b}.on .status::before,.on .dot{background:#247552}.waiting .status::before,.waiting .dot{background:#b37830}
    .speeds{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.speeds button{border:1px solid #c6d1c5;border-radius:9px;background:#f1f4ee;height:38px;font:bold 17px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums}.speeds button:not(:disabled):hover{border-color:#617c69}.speeds button[aria-pressed=true]{background:#224b3d;color:#fff;border-color:#224b3d}
    .reading{border-top:1px solid #dce2d8;margin-top:13px;padding-top:10px;font-size:12px;color:#56665c}.reading output{color:#27483b;font:700 16px/1.2 system-ui,sans-serif;font-variant-numeric:tabular-nums}
    .note{margin:6px 0 12px;color:#4c6056;font-size:12px;overflow-wrap:anywhere}.foot{border-top:1px solid #dce2d8;padding-top:8px}.foot small{font-size:11px;color:#5a6b61}.quit{border:0;padding:5px;border-radius:5px;background:none;font-size:12px;font-weight:650;color:#285140}
    .pill{padding:7px 12px 7px 9px;gap:7px;font-weight:650;font-size:13px}.pill svg{height:19px;width:19px}.pill:hover{background:#eef4e9}
    @media(max-height:290px){.panel{padding:10px}.meta{margin-top:6px}.note{margin-bottom:5px}.reading{margin-top:6px}}
  </style><section class="panel" role="region" aria-label="猫国倍速控制面板">
    <header><div class="brand"><span class="icon">${cat}</span><h2>猫国倍速</h2></div><button class="mini" type="button" title="收起面板（保留所选倍速）" aria-label="收起面板"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14"><path d="M2 7h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></header>
    <div class="meta"><span>目标速度</span><span class="status" role="status"></span></div>
    <div class="speeds" role="group" aria-label="目标速度"></div>
    <div class="reading"><span title="最近几秒的实际游戏步数 ÷ 原速应有步数">实测速度 · 近 4 秒</span><output aria-live="off">—</output></div>
    <p class="note"></p><div class="foot"><small>仅当前标签页</small><button type="button" class="quit">恢复原速并关闭</button></div>
  </section><button type="button" class="pill" hidden aria-label="展开猫国倍速面板">${cat}<span>猫国倍速</span><i class="dot"></i><b>1×</b></button>`;
  const el = (selector) => shadow.querySelector(selector);
  const panel = el('.panel'), pill = el('.pill'), buttons = [];
  const text = (node, value) => { if (node.textContent !== value) node.textContent = value; };
  const oldFocus = document.activeElement;
  let speed = 1, owner = null, timer = null, pulse = null, due = 0, finished = false;
  let fault = false, lastState = '', samples = [];

  // Keep the native worker / timer alive. At N× add only (N−1) * base ticks/s.
  // Never accumulate missed steps: after tab throttling, sleep or lag, drop the debt.
  function stopExtra() { if (timer !== null) clearTimeout(timer); timer = null; }
  const clearSamples = () => { samples = []; text(el('output'), '—'); };
  function resetSpeed() { speed = 1; owner = null; stopExtra(); clearSamples(); }
  function state() {
    const g = window.gamePage;
    if (!hrefOK() || new URLSearchParams(location.search).has('saveId') || g?.previewMode || g?.isReadOnly?.()) return 'readonly';
    if (!g || !g.calendar || !g.timer || !(g.worker || g._mainTimer)) return 'loading';
    if (typeof g.tick !== 'function' || !Number.isFinite(g.ticks) || !Number.isFinite(g.ticksPerSecond) || g.ticksPerSecond <= 0 || g.ticksPerSecond > 60) return 'unsupported';
    if (document.hidden) return 'hidden';
    if (g.isPaused) return 'paused';
    return 'ready';
  }
  const period = (g) => 1000 / (g.ticksPerSecond * (speed - 1));
  function queue(delay) { timer = setTimeout(step, Math.max(1, Math.ceil(delay))); }
  function step() {
    timer = null;
    try {
      if (finished || !host.isConnected) { closeTool(); return; }
      if (speed === 1 || owner !== window.gamePage || state() !== 'ready') { refresh(); return; }
      const delta = period(owner);
      owner.tick(); // The game's normal single simulation step, including its ordinary save rules.
      if (finished || speed === 1) return;
      const now = performance.now();
      due += delta;
      if (due <= now) due = now + delta;
      queue(due - now);
    } catch (err) { fail(err); }
  }
  function fail(err) {
    resetSpeed(); fault = true;
    console.warn('[猫国倍速] 已停止额外游戏步。', err);
    paint('error');
  }
  const messages = {
    loading:['等游戏载入','等游戏界面载入后再选择倍速。'],
    unsupported:['版本不兼容','未识别游戏时钟，未启动加速。'],
    readonly:['只读页面','仅可加速自己的本地游戏，不更改预览。'],
    hidden:['后台待机','回到这个标签页后恢复，不补跑后台时间。'],
    paused:['游戏已暂停','尊重游戏暂停；继续游戏后恢复所选速度。'],
    error:['已停止加速','运行遇到异常。请关闭工具并刷新游戏。']
  };
  function paint(s) {
    const [status, note] = messages[s] || (speed === 1
      ? ['原速运行','先试 2×，看日历或资源的变化。']
      : ['加速中','资源生产与消耗一起加快，留意猫薄荷库存。']);
    const klass = s !== 'ready' ? 'waiting' : speed > 1 ? 'on' : '';
    panel.className = 'panel ' + klass; pill.className = 'pill ' + klass;
    text(el('.status'),status); text(el('.note'),note); text(el('.pill b'),speed + '×');
    pill.title = status + ' · 展开控制面板';
    for (const b of buttons) {
      b.disabled = b.value !== '1' && !['ready','paused'].includes(s);
      b.setAttribute('aria-pressed', String(+b.value === speed));
    }
  }
  function sample(g) {
    const now = performance.now(), last = samples[samples.length - 1];
    if (last && (now - last.t > 1600 || last.k > g.ticks)) clearSamples();
    const recent = samples[samples.length - 1];
    if (!recent || now - recent.t >= 300) samples.push({t:now, k:g.ticks});
    while (samples.length > 1 && now - samples[0].t > 4150) samples.shift();
    const a = samples[0];
    if (now - a.t >= 1850) {
      const m = (g.ticks - a.k) * 1000 / ((now - a.t) * g.ticksPerSecond);
      text(el('output'), m.toFixed(1) + '×');
    }
  }
  function refresh() {
    if (finished) return;
    if (!host.isConnected) { closeTool(); return; }
    if (fault) return;
    try {
      const g = window.gamePage, s = state();
      if (owner && (owner !== g || ['readonly','loading','unsupported'].includes(s))) resetSpeed();
      if (s !== lastState) { clearSamples(); lastState = s; }
      if (s !== 'ready') stopExtra();
      else {
        if (speed > 1 && timer === null) {
          const delay = period(g); due = performance.now() + delay; queue(delay);
        }
        sample(g);
      }
      paint(s);
    } catch (err) { fail(err); }
  }
  function choose(n) {
    try {
      if (fault || (n > 1 && !['ready','paused'].includes(state()))) { refresh(); return; }
      resetSpeed(); speed = n; owner = n > 1 ? window.gamePage : null; refresh();
    } catch (err) { fail(err); }
  }
  function openPanel() { panel.hidden = false; pill.hidden = true; refresh(); if (!finished) (buttons.find(b => +b.value === speed) || buttons[0]).focus({preventScroll:true}); }
  function fold() { panel.hidden = true; pill.hidden = false; pill.focus({preventScroll:true}); }
  function onVisible() { stopExtra(); clearSamples(); refresh(); }
  function closeTool() {
    if (finished) return;
    finished = true; stopExtra(); clearInterval(pulse);
    document.removeEventListener('visibilitychange',onVisible);
    window.removeEventListener('pagehide',closeTool); host.removeEventListener(reveal,openPanel);
    const restoreFocus = document.activeElement === host;
    host.remove();
    if (restoreFocus && oldFocus?.isConnected) oldFocus.focus?.({preventScroll:true});
  }
  for (const n of [1,2,5,10]) {
    const b = document.createElement('button'); b.type='button'; b.value=String(n); b.textContent=n+'×';
    b.title = n === 1 ? '恢复游戏原速' : '目标：游戏原速的 '+n+' 倍';
    b.addEventListener('click',()=>choose(n)); el('.speeds').append(b); buttons.push(b);
  }
  el('.mini').addEventListener('click',fold); pill.addEventListener('click',openPanel);
  el('.quit').addEventListener('click',closeTool);
  shadow.addEventListener('keydown',e=>{ if (e.key === 'Escape' && !panel.hidden) { e.preventDefault(); e.stopPropagation(); fold(); } });
  host.addEventListener(reveal,openPanel); window.addEventListener('pagehide',closeTool);
  document.addEventListener('visibilitychange',onVisible);
  (document.body || document.documentElement).append(host);
  pulse = setInterval(refresh,500); openPanel();
})();
