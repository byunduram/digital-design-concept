'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- 자료 ---------- */
const V = {
  focus:{t:'专注力是如何被慢慢偷走的？',u:'岛屿生活实验室',d:'18:06',i:'desk',k:'专注力 效率工具 知识 年轻人的独居生活 提高专注力的方法',c:['Knowledge']},
  desk:{t:'下班后的 3 小时，如何真正属于自己？',u:'岛屿生活实验室',d:'12:48',i:'desk_big',o:'LIFE',w:'因为你看过「独处与生活」',g:'独处与生活',k:'生活 vlog 居家办公好物 效率工具 下班后的 3 小时 年轻人的独居生活 独处与生活',c:['Home','Original']},
  radio:{t:'为什么好设计总是看起来很简单',u:'一页设计史',d:'18:06',i:'radio',o:'LESS',w:'设计区近期高质量内容',g:'设计',k:'设计灵感 为什么好设计看起来很简单',c:['Tech','Craft','Knowledge'],chip:'设计'},
  kyoto:{t:'没有旁白的京都清晨｜4K 漫步',u:'Walk Slowly',d:'24:15',i:'kyoto_big',s:'kyoto',o:'07:10',w:'与你收藏的旅行视频相似',g:'旅行',k:'城市漫步 旅行 vlog 纪录片 周末散步路线 京郊清晨 4K 漫步 城市里的周末去处',c:['Documentary','Travel','Outdoor'],chip:'纪录片'},
  tea:{t:'停止内耗：把注意力还给小事',u:'简单心理',d:'09:32',i:'tea',o:'07:10',w:'本周新发布',g:'知识',k:'专注力 生活 提高专注力的方法 知识',c:['Knowledge','Food']},
  night:{t:'为什么我们总在深夜想明白很多事？',u:'思维实验室',d:'12:34',i:'night',o:'B',at:'看到 04:21',k:'纪录片 专注力 年轻人的独居生活',c:['Documentary','Knowledge'],chip:'纪录片'},
  bauhaus:{t:'一口气看懂包豪斯设计',u:'一页设计史',d:'18:07',i:'bauhaus',o:'LESS',k:'设计灵感 纪录片',c:['Documentary','Painting'],chip:'设计'},
  sax:{t:'雨天爵士｜适合工作的下午',u:'Blue Note',d:'52:16',i:'sax',o:'B',k:'音乐与放松 居家办公好物',c:['Music']},
  walk:{t:'东京散步：代官山到中目黑',u:'City Walks',d:'24:42',i:'walk',o:'LESS',k:'城市漫步 周末散步路线 旅行 vlog 城市里的周末去处',c:['Travel','Outdoor']}
};
const CATS = 'Anime:tv Original:spark Documentary:docu Movie:clap TV_drama:drama Variety:wand Film:film Entertainment:ent Music:music Dance:dance Animation:layers Painting:paint MAD:mad Game:game Information:news Knowledge:book AI:spark Tech:chip Car:car Fashion:shirt Home:house Outdoor:mount Fitness:gym Sports:ball Craft:cut Food:food Short_clips:clip Travel:plane'.split(' ').map(x => x.replace('_', ' ').split(':'));
const CICON = Object.fromEntries(CATS);
const S = {
  chip:'为你推荐', hidden:new Set, feed:'all', range:0, editing:false, quick:['Anime','Game','Music'],
  folders:[{id:'weekend',n:'周末片单',i:'night',v:['night','bauhaus','sax','walk']},{id:'design',n:'设计灵感',i:'radio',v:['radio']},{id:'city',n:'城市漫步',i:'kyoto',v:['kyoto']}],
  saved:['night','bauhaus','sax','walk'], savedTotal:128, sel:new Set(['night','sax']), fsel:new Set(['night','sax']),
  followed:new Set, liked:new Set, faved:new Set, play:true, time:402, muted:false, smart:true, jumped:true, vid:'focus',
  file:null, cover:'', title:'', desc:'', posts:[], q:'', filtered:false
};
const secs = d => d.split(':').reduce((a, b) => a * 60 + +b, 0), mm = n => String(n / 60 | 0).padStart(2, '0') + ':' + String(Math.floor(n % 60)).padStart(2, '0');

/* ---------- 조각 ---------- */
const thumb = (id, o = '') => `<span class="thumb"><img src="img/${V[id].s && !o.big ? V[id].s : V[id].i}.jpg" alt="" draggable="false">${o.word && V[id].o ? `<i>${V[id].o}</i>` : ''}${o.nodur ? '' : `<b>${V[id].d}</b>`}</span>`;
const play = id => `data-go="player/${id}"`;
const sbar = `<button class="sbar" data-go="search">${ic('search', 17)}<span>搜索视频或 UP 主</span></button>`;
const head = on => `<div class="top"><button data-open="drawer" aria-label="个人菜单"><img class="avatar" src="img/avatar.jpg" alt=""></button>${sbar}<div class="icons"><button data-go="messages" aria-label="私信">${ic('mail', 20)}</button><button data-go="messages" aria-label="通知">${ic('bell', 20)}</button></div></div>
<div class="tabs" role="tablist">${[['home','推荐'],['follow','关注'],['hot','热门']].map(([r, n]) => `<button role="tab" aria-selected="${on === r}" class="${on === r ? 'on' : ''}" data-go="${r}">${n}</button>`).join('')}</div>`;
const bar = (t, act = '') => `<div class="bar"><button class="back" data-back aria-label="返回">${ic('back', 24)}</button><h1>${t}</h1>${act}</div>`;
const banner = go => `<button class="banner" data-go="${go}"><span><strong>发现好内容</strong><span>探索推荐、收藏与观看进度</span></span>${ART}</button>`;
const menu = rows => `<div class="card ml">${rows.map(([i, n, a]) => `<button ${a}><i class="ico">${ic(i, 18)}</i><span>${n}</span>${ic('next', 17)}</button>`).join('')}</div>`;
const soon = 'data-do="soon"';
const services = () => `<h2 class="lab">常用功能</h2>${menu([['clock','观看历史','data-open="timeline"'],['star','我的收藏','data-go="folders"'],['later','稍后再看','data-go="saved"']])}
<h2 class="lab">推荐服务</h2>${menu([['compass','发现好内容','data-go="discover"'],['flame','热门视频','data-go="hot"'],['film','影视推荐','data-open="category"']])}
<h2 class="lab">更多服务</h2>${menu([['download','离线缓存',soon],['bell','消息中心','data-go="messages"'],['sliders','设置',soon],['help','帮助与反馈',soon]])}`;
const me = `<div class="card me"><strong>个人中心</strong><div><img src="img/avatar.jpg" alt=""><span><h2>林小岛</h2><span class="sub">示例账号</span></span></div></div>`;
const find = q => { const k = q.trim().toLowerCase(); return Object.keys(V).filter(id => (V[id].t + ' ' + V[id].u + ' ' + V[id].k).toLowerCase().includes(k)); };
const resultList = ids => ids.map(id => `<button class="li" ${play(id)}>${thumb(id)}<span><h3>${V[id].t}</h3><span class="sub">${V[id].u} · 46.8万播放</span></span></button>`).join('');

/* ---------- 화면 ---------- */
const R = {
  home:{tab:'home',dock:1,html(){
    let ids = ['desk','radio','kyoto','tea'];
    if (S.chip !== '为你推荐') ids = Object.keys(V).filter(i => V[i].chip === S.chip);
    ids = ids.filter(i => !S.hidden.has(i));
    const more = i => `<button class="more" data-open="rec/${i}" aria-label="更多：${V[i].t}">${ic('more', 18)}</button>`, why = i => `<span class="why">${V[i].w || V[i].chip + '频道精选'}</span>`, meta = i => `<span class="meta">${V[i].u} · 46.8万播放</span>`;
    return head('home') + `<div class="chips">${['为你推荐','设计','纪录片'].map(c => `<button class="chip ${S.chip === c ? 'on' : ''}" aria-pressed="${S.chip === c}" data-chip="${c}">${c}</button>`).join('')}<button class="menu" data-open="category" aria-label="频道导航">${ic('menu', 20)}</button></div>` +
      ids.map((i, n) => `<div class="item">${n ? `<button class="line" ${play(i)}>${thumb(i, {word:1})}<span><h3>${V[i].t}</h3>${why(i)}${meta(i)}</span></button>` : `<button class="hero" ${play(i)}>${thumb(i, {word:1,big:1})}<h2>${V[i].t}</h2>${why(i)}${meta(i)}</button>`}${more(i)}</div>`).join('') + (ids.length ? '' : '<div class="empty"><strong>暂无推荐</strong>换个频道看看吧。</div>') + banner('discover');
  }},
  follow:{tab:'home',html:() => head('follow') + `<div class="sec"><h1>关注动态</h1><p class="sub">你关注的 UP 主发布了新视频</p></div><p style="margin-bottom:9px;font-weight:700">岛屿生活实验室 <span class="tag">新投稿</span></p>
    <button class="big" ${play('desk')}>${thumb('desk', {big:1})}<h2>${V.desk.t}</h2><span class="sub">生活 · 最新投稿</span></button><div class="between sec"><h2>更多更新</h2><span class="sub">最新投稿</span></div>${['radio','kyoto','tea'].map(i => `<button class="li" ${play(i)}>${thumb(i)}<span><h3>${V[i].t}</h3><span class="sub">${V[i].u}</span><br><strong class="teal">${V[i].g} · 新投稿</strong></span></button>`).join('')}`},
  hot:{tab:'home',html:() => head('hot') + `<div class="sec between"><div><h1>热门榜</h1><p class="sub">看看大家都在看什么</p></div><span class="tag">热门推荐</span></div>
    <button class="big" ${play('kyoto')}><span class="thumb"><img src="img/kyoto_big.jpg" alt=""><b style="right:auto;bottom:auto;left:10px;top:10px;padding:4px 9px">01 / 热门榜首</b><b>24:15</b></span><h2>${V.kyoto.t}</h2><span class="sub">Walk Slowly · 46.8万播放</span></button><div class="between sec"><h2>更多热门视频</h2><span class="sub">按热度排序</span></div>${['desk','radio','tea'].map((i, n) => `<button class="li" ${play(i)}><b class="num">0${n + 2}</b>${thumb(i)}<span><h3>${V[i].t}</h3><span class="sub">${V[i].u} · 46.8万播放</span></span></button>`).join('')}`},
  player:{dock:1,low:1,html(a){
    const id = V[a] ? a : 'focus', v = V[id];
    if (S.vid !== id) { S.vid = id; S.time = 0; S.jumped = false; S.play = true; } if (id === 'focus' && S.time === 0) { S.time = 402; S.jumped = true; }
    const fo = S.followed.has(v.u);
    return `<div class="player ${S.play ? '' : 'paused'}" id="pl"><img src="img/${v.i}.jpg" alt=""><div class="shade"></div><div class="dm ${S.smart ? 'smart' : ''}"><span>这个画面好舒服</span><span>先收藏再看</span><span>前排报到</span><span>有被说中</span></div>
      <div class="ptop"><button class="ib" data-back aria-label="返回">${ic('back', 23)}</button><h1>${v.t}</h1><button class="ib" data-open="playtip" aria-label="播放提示">${ic('dots', 20)}</button></div>
      <button class="pp" data-do="play" aria-label="播放或暂停">${ic(S.play ? 'pause' : 'play', 22)}</button>${S.jumped ? `<button class="jump" data-do="jump">${ic('undo', 15)}已跳转 <em>回到 04:12</em></button>` : ''}
      <div class="pbot"><button class="ib" data-do="play" aria-label="播放或暂停">${ic(S.play ? 'pause' : 'play', 16)}</button><time id="tm"></time><button class="ib" data-do="mute" aria-label="声音">${ic(S.muted ? 'mute' : 'sound', 18)}</button><button class="ib" data-do="full" aria-label="全屏">${ic('full', 17)}</button></div><input class="seek" id="seek" type="range" min="0" max="${secs(v.d)}" aria-label="播放进度"></div>
      <h2 class="ptitle">${v.t}</h2><p class="sub">46.8万播放 · 3小时前</p>
      <div class="who"><span class="dot">${v.u[0]}</span><div><strong>${v.u}</strong><span class="sub">126.8万粉丝</span></div><button class="follow ${fo ? 'on' : ''}" data-do="follow">${fo ? '已关注' : '+ 关注'}</button></div>
      <div class="acts"><button class="${S.liked.has(id) ? 'on' : ''}" aria-pressed="${S.liked.has(id)}" data-do="like">${ic('like')}${S.liked.has(id) ? '已点赞' : '5.8万'}</button><button class="${S.faved.has(id) ? 'on' : ''}" aria-pressed="${S.faved.has(id)}" data-do="fav">${ic('star')}${S.faved.has(id) ? '已收藏' : '收藏'}</button><button data-do="share">${ic('share')}分享</button></div>
      <div class="opt"><span class="sq">弹</span><span><strong>智能防挡弹幕</strong><span class="sub">${S.smart ? '已减少 72% 画面遮挡' : '已关闭，显示全部弹幕'}</span></span><button class="sw" role="switch" aria-checked="${S.smart}" data-do="smart" aria-label="智能防挡弹幕"></button></div>
      <h2 style="margin-top:14px">评论 <span class="sub" style="font-weight:400;font-size:16px">1.2万</span></h2><div class="cm"><i>M</i><div><span class="sub">Moonriver_</span><p>重新找回自己的节奏，是最近最重要的事。</p></div></div>
      <div class="tip"><span class="sq">${ic(S.smart ? 'check' : 'minus', 18)}</span><div><h2>播放反馈</h2><span class="sub">${S.smart ? '智能防挡已开启 · 已减少 72% 画面遮挡' : '智能防挡已关闭'}</span><br><button data-open="playtip">查看播放提示</button></div></div>`;
  },after:tick},
  saved:{dock:1,low:1,bottom:() => `<button data-open="move/saved" ${S.sel.size ? '' : 'disabled'}>${ic('folderGo', 20)}移动到</button><button class="del" data-open="trash/saved" ${S.sel.size ? '' : 'disabled'}>${ic('trash', 20)}移除收藏</button>`,html(){
    const all = S.saved.length && S.sel.size === S.saved.length;
    return bar(`<span style="font-weight:500">${S.sel.size ? `已选择 ${S.sel.size} 项` : '稍后再看'}</span>`, '<button class="act teal" style="font-size:17px" data-do="done">完成</button>') + `<div class="box"><span class="sq" style="width:34px">${ic('folder', 19)}</span><span><strong>稍后再看</strong><span class="sub">${S.savedTotal} 个内容 · 仅自己可见</span></span><button class="cancel" data-do="clear">取消</button></div>
    <div class="all"><button role="checkbox" aria-checked="${!!all}" data-all="saved"><span class="ck">${ic('check', 13)}</span>全选</button><span class="sub">最近收藏</span></div>${S.saved.map(i => `<button class="sv" role="checkbox" aria-checked="${S.sel.has(i)}" data-sel="saved/${i}"><span class="ck">${ic('check', 13)}</span>${thumb(i, {word:1})}<span><h3>${V[i].t}</h3><span class="sub">${V[i].u}</span>${V[i].at ? `<br><span class="teal" style="font-size:12px">${V[i].at}</span>` : ''}</span></button>`).join('') || '<div class="empty"><strong>这里已经整理好了</strong>新收藏的视频会出现在这里。</div>'}
    <div class="tl"><h2>观看时间线</h2><span class="sub">查看进度与最近收藏</span><div class="seg">${['今天','本周','本月','今年'].map((x, n) => `<button class="${n ? '' : 'on'}" data-open="timeline/${n}">${x}</button>`).join('')}</div><div class="steps"><div><strong>继续观看 · 04:21</strong>${V.night.t}</div><div><strong>最近收藏</strong>稍后再看 · 仅自己可见</div></div></div>`;
  }},
  dynamics:{tab:'dynamics',html(){
    const post = (i, av, g) => `<article class="card post"><header><img src="img/${av}.png" alt=""><span><strong>${V[i].u}</strong><span class="sub">发布了视频</span></span></header><button ${play(i)}>${thumb(i, {big:1})}<h2>${V[i].t}</h2><span class="sub">${g} · 46.8万播放</span></button></article>`;
    return `<h1 class="pt">动态</h1><div class="chips" style="padding:0 0 14px">${[['all','全部动态'],['video','视频']].map(([k, n]) => `<button class="chip ${S.feed === k ? 'on' : ''}" aria-pressed="${S.feed === k}" style="border-radius:8px;padding:5px 11px;font-size:14px" data-feed="${k}">${n}</button>`).join('')}</div>` + (S.feed === 'all' ? S.posts.map(p => `<article class="card post"><header><img src="img/avatar.jpg" alt=""><span><strong>林小岛</strong><span class="sub">刚刚 · 发布了视频</span></span></header>${p.c ? `<span class="thumb"><img src="${p.c}" alt=""></span>` : ''}<h2>${esc(p.t)}</h2><span class="sub">${esc(p.d || '示例投稿，仅保存在当前页面')}</span></article>`).join('') : '') + post('desk', 'ch_island', '独处与生活') + post('kyoto', 'ch_walk', '城市漫步');
  }},
  discover:{tab:'discover',html:() => `<h1 class="pt">发现</h1><button class="sbar" style="width:100%;margin-bottom:14px" data-open="search">${ic('search', 17)}<span>搜索视频或 UP 主</span></button>${banner('hot')}<h2 class="lab">主题探索</h2><div class="grid2">${[['设计灵感','radio'],['城市漫步','walk'],['音乐与放松','sax'],['独处与生活','desk']].map(([n, i]) => `<button class="card topic" data-q="${n}"><img src="img/${i}.jpg" alt=""><strong>${n}</strong></button>`).join('')}</div><h2 class="lab">热门视频</h2><div class="card rank">${['radio','kyoto','tea'].map((i, n) => `<button class="li" ${play(i)}><b class="num">0${n + 1}</b>${thumb(i, {nodur:1})}<span><h3>${V[i].t}</h3><span class="sub">${V[i].u}</span></span></button>`).join('')}</div>`},
  mine:{tab:'mine',tint:1,html:() => `<h1 class="pt">我的</h1>${me}${services()}`},
  folders:{tab:'mine',tint:1,html:() => bar('我的收藏夹') + `<div class="card hi"><span><h2>我的收藏</h2><span class="sub">把想留住的视频收进收藏夹</span></span><i class="ico l">${ic('folder', 28)}</i></div><div class="between lab"><span>我创建的</span><span class="sub" style="font-weight:400">${S.folders.length} 个收藏夹</span></div>${S.folders.map(f => `<button class="card fold" data-go="folder/${f.id}"><span class="thumb"><img src="img/${f.i}.jpg" alt=""></span><span><strong>${f.n}</strong><span class="sub">${f.v.length} 个视频</span></span>${ic('next', 20)}</button>`).join('')}<button class="setrow" style="border:0;margin-top:18px" data-go="folder/weekend"><i class="ico">${ic('folderGo', 18)}</i><span><strong>整理收藏</strong><span class="sub">打开收藏夹，可批量移动或移除视频。</span></span></button>`},
  folder:{tab:'mine',tint:1,html(a){
    const f = S.folders.find(x => x.id === a) || S.folders[0]; S.fid = f.id; S.fsel = new Set([...S.fsel].filter(i => f.v.includes(i)));
    const n = S.fsel.size;
    return bar('收藏管理', `<button class="act" style="color:#B3264A" data-open="trash/folder" aria-label="移除所选" ${n ? '' : 'disabled'}>${ic('trash', 20)}</button>`) + `<div class="card box" style="background:var(--pale)"><i class="ico" style="width:42px;height:42px;background:#DDF3FC">${ic('folder', 21)}</i><span><strong style="font-size:17px">${f.n}</strong><span class="sub">${f.v.length} 个视频</span></span></div><p class="sub" style="margin:12px 0 14px">勾选视频后，可批量移动或移除。</p><div class="all" style="margin-bottom:16px"><button role="checkbox" aria-checked="${!!f.v.length && n === f.v.length}" data-all="folder" style="font-weight:700;font-size:15px"><span class="ck">${ic('check', 13)}</span>全选</button><strong class="teal" style="font-size:14px">已选 ${n} 项</strong></div>${f.v.map(i => `<button class="fitem" role="checkbox" aria-checked="${S.fsel.has(i)}" data-sel="folder/${i}"><span class="ck">${ic('check', 13)}</span>${thumb(i)}<span><h3>${V[i].t}</h3><span class="sub">${V[i].u}</span></span></button>`).join('') || '<div class="empty"><strong>收藏夹是空的</strong>去发现页找找想看的视频吧。</div>'}<div style="height:70px"></div>`;
  },foot:() => `<button class="btn" data-open="move/folder" ${S.fsel.size ? '' : 'disabled'}>${ic('folderGo', 19)}移动到</button>`},
  messages:{html(){
    const m = (i, n, c, rows) => `<div class="card msg"><header><i class="ico" style="${c}">${ic(i, 18)}</i>${n}</header>${rows.map(([t, s, w, v]) => `<button ${v ? play(v) : soon}><span class="between"><strong>${t}</strong><span class="sub" style="font-size:12px">${w}</span></span><span class="sub">${s}</span></button>`).join('')}</div>`;
    return bar('消息中心') + `<div class="card hi"><span><h2>互动消息</h2><span class="sub">查看回复、点赞和新关注</span></span><i class="ico l">${ic('mail', 27)}</i></div><div class="between lab"><span>最近互动</span><span class="sub" style="background:var(--soft);padding:3px 8px;border-radius:7px;font-weight:400;font-size:12px">示例消息</span></div>` + m('chat', '回复与提及', '', [['纸飞机 回复了你的评论','这个片段我也反复看了好几次。','10 分钟前','focus'],['南风 在评论中提到了你','@林小岛 这段京都街景是你说的那条路吗？','今天','kyoto']]) + m('heart', '收到的赞', 'background:#FCE4EC;color:#B3264A', [['一颗橙子 点赞了你的评论','来自《下班后的 3 小时，如何真正属于自己？》','今天','desk']]) + m('userPlus', '新关注', 'background:#E2F3E9;color:#27734C', [['山间来信 关注了你','你的关注者有了新成员','昨天','']]);
  }},
  submit:{html:() => bar('视频投稿') + `<h1 style="margin-top:20px">创建视频投稿</h1><p class="sub">添加视频，填写信息后即可发布。</p><h2 class="lab">视频素材</h2><button class="pick" data-do="pick"><i class="ico">${ic(S.file ? 'check' : 'upload', 23)}</i>${S.file ? esc(S.file) : '选择视频'}<small>${S.file ? '点击可重新选择' : '从相册选择要投稿的视频'}</small></button><input type="file" id="file" accept="video/*" hidden><h2 class="lab">作品信息</h2><div class="card form"><label>标题<input class="field" id="ft" maxlength="80" placeholder="为视频填写标题" value="${esc(S.title)}"></label><label>简介（选填）<textarea class="field" id="fd" rows="2" maxlength="250" placeholder="介绍一下你的视频">${esc(S.desc)}</textarea></label><button class="cover" data-do="cover">${S.cover ? `<img class="pic" src="${S.cover}" alt="">` : `<i class="ico" style="width:36px;height:36px;background:var(--soft);color:var(--mute)">${ic('image', 20)}</i>`}<span><strong>封面</strong><small>${S.cover ? '已选择封面，点击更换' : '选择视频后可设置封面'}</small></span>${ic('next', 18)}</button></div><input type="file" id="cov" accept="image/*" hidden><div class="pub"><p id="hint"></p><button class="btn" id="pubBtn" data-do="publish">发布投稿</button></div>`,after:checkForm},
  search:{html(a){
    let q = ''; try { q = decodeURIComponent(a || ''); } catch {}
    const cat = q.startsWith('频道:') ? q.slice(3) : ''; S.q = cat ? '' : q; const ids = cat ? Object.keys(V).filter(i => V[i].c.includes(cat)) : q ? find(q) : [];
    const chips = l => l.map(x => `<button data-q="${x}">${x}</button>`).join('');
    return `<form class="top" id="sf" style="gap:4px;margin-bottom:22px"><button type="button" data-back aria-label="返回" style="width:34px;height:36px;margin-left:-8px">${ic('back', 24)}</button><label class="sbar" style="height:38px">${ic('search', 17)}<input id="sq" type="search" enterkeyhint="search" autocomplete="off" placeholder="搜索视频或 UP 主" aria-label="搜索视频或 UP 主" value="${esc(cat || q)}"></label></form>` +
    (q ? `<div class="between"><h2>${cat ? `${esc(cat)} 频道` : `“${esc(q)}” 的搜索结果`}</h2><span class="sub">示例结果 · ${ids.length} 条</span></div>${resultList(ids) || '<div class="empty"><strong>没有找到相关视频</strong>换个关键词试试，例如「专注力」。</div>'}<button class="btn ghost" style="margin-top:14px" data-go="search">返回搜索首页</button>` :
    `<h2 class="lab" style="margin-top:0">搜索历史</h2><div class="wrap">${chips(['专注力','设计灵感','纪录片','城市漫步','效率工具'])}</div><h2 class="lab">搜索发现</h2><div class="wrap b">${chips(['周末散步路线','下班后的 3 小时','居家办公好物','旅行 Vlog'])}</div><div class="top10"><div class="between" style="margin-bottom:8px"><h2>哔哩哔哩热搜</h2><span class="sub" style="font-size:12px">示例榜单</span></div>${['下班后的 3 小时','为什么好设计看起来很简单','京郊清晨 4K 漫步','年轻人的独居生活','剪辑入门实用技巧','城市里的周末去处','完结动画补番指南','天文纪录片推荐','提高专注力的方法','自制咖啡入门'].map((x, n) => `<button class="${n < 3 ? 'h' : ''}" data-q="${x}"><b>${n + 1}</b>${x}</button>`).join('')}</div>`);
  }}
};

/* ---------- 겹치는 창 ---------- */
const sh = (t, s) => `<div class="sh"><span><h2>${t}</h2><span class="sub">${s}</span></span><button class="x" data-close aria-label="关闭">${ic('close', 17)}</button></div>`;
const jmp = (l, on = 0) => `<div class="jmp">${l.map(([n, i], k) => `<button data-card="${k}" class="${k === on ? 'on' : ''}">${i ? ic(i, 17) : ''}${n}</button>`).join('')}</div>`;
const sc = (n, t, b) => `<section class="sc"><small>${n}</small><h3>${t}</h3>${b}</section>`;
const O = {
  quick:['sheet', () => sh('快捷菜单', '左右滑动查看功能 · 点击空白处关闭') + jmp([['播放','play'],['收藏','star'],['推荐','search']]) + `<div class="row-x">${sc('01 / 播放', '沉浸播放', thumb('focus', {nodur:1}) + '<button class="btn" data-go="player">进入沉浸播放</button>')}${sc('02 / 收藏', '收藏管理', '<p>继续管理稍后再看的视频。</p><button class="btn" data-go="saved">进入收藏管理</button>')}${sc('03 / 发现', '轻量推荐', `<div class="between"><p>按主题挑选想看的视频。</p>${ART}</div><button class="btn" data-go="discover">进入轻量推荐</button>`)}</div><p class="note">左右滑动还可以返回上一张卡片</p>`],
  search:['sheet', () => { const ids = S.q ? find(S.q) : ['focus'], q = S.q || '专注力', one = ids[0];
    return sh('搜索视频', '输入关键词，或从示例开始 · 支持左右滑动') + jmp([['搜索'],['结果'],['筛选']]) + `<div class="row-x">${sc('01 / 搜索', '输入关键词', `<form id="shf" style="display:contents"><label style="font-weight:700;font-size:13.5px">关键词<input class="fi" id="shq" autocomplete="off" placeholder="视频标题或 UP 主" value="${esc(S.q)}" style="font-weight:400"></label><p style="font-size:13px;margin-bottom:8px">试试下方示例关键词。</p><div class="two"><button type="button" class="btn light" data-do="try">试用“专注力”</button><button class="btn">搜索</button></div></form>`)}${sc(S.filtered ? '04 / 已筛选' : '02 / 结果', `“${esc(q)}” 的搜索结果`, one ? `<p class="teal" style="font-size:13px;margin-bottom:8px">示例结果 · ${ids.length} 条${S.filtered ? ' · 今天' : ''}</p><button class="mini" ${play(one)}>${thumb(one, {nodur:1})}<span><strong>${V[one].t}</strong><span class="sub">${V[one].u} · 46.8万播放</span></span></button><div class="two"><button class="btn light" data-do="${S.filtered ? 'unfilter' : 'tofilter'}">${S.filtered ? '清除筛选' : '调整筛选'}</button>${ids.length > 1 ? `<button class="btn" data-q="${esc(q)}">查看全部</button>` : ''}</div>` : '<p>没有找到相关视频，换个关键词试试。</p>')}${sc('03 / 筛选', '筛选结果', `<strong style="font-size:14px">发布时间</strong><button class="setrow" style="margin:8px 0" role="switch" aria-checked="${S.filtered}" data-do="today"><i class="ico">${ic('clock', 18)}</i><span><strong>今天</strong><span class="sub">仅显示当天发布的视频。</span></span><i class="sw"></i></button><button class="btn" data-do="apply">应用筛选</button>`)}</div><p class="note">示例关键词和筛选用于演示搜索流程。</p>`; }],
  hint:['sheet', () => sh('请输入搜索关键词', '左右滑动查看错误原因与解决方法') + `<div style="width:220px">${jmp([['错误原因'],['解决方法']])}</div><div class="row-x"><section class="sc err"><i>!</i><div><h3>关键词不能为空</h3><input class="fi" id="hq" placeholder="视频标题或 UP 主" aria-label="关键词"><p>输入视频标题或 UP 主名称后再试。</p></div></section><section class="sc" style="min-height:146px"><h3 class="teal" style="font-size:17px">解决方法</h3><p style="font-size:13px;margin-bottom:8px">返回搜索后，可用视频标题或 UP 主名称。</p><button class="btn ghost" data-q="专注力">示例关键词：专注力</button></section></div><button class="btn" style="margin:20px 0 30px" data-do="retry">返回搜索</button>`],
  timeline:['sheet', () => sh('观看时间线', '按时段查看 · 左右滑动切换') + jmp([['今天'],['本周'],['本月'],['今年']]) + `<div class="row-x">${sc('01 / 观看记录', '今天', `<button class="mini" ${play('night')}>${thumb('night', {nodur:1})}<span><strong>继续观看 · 04:21</strong><span class="sub">${V.night.t}</span></span></button><button class="btn" data-do="resume">前往播放</button>`)}${['本周','本月','今年'].map((x, n) => sc(`0${n + 2} / 观看记录`, x, '<strong style="margin:6px 0">暂无此时段的示例记录</strong><p style="font-size:13.5px">切换到「今天」查看现有观看进度。</p>')).join('')}</div>`],
  playtip:['sheet', () => sh('播放提示', '当前视频 · 优先显示与你相关的反馈') + jmp([['弹幕'],['进度']]) + `<div class="row-x">${sc('01 / 弹幕', S.smart ? '智能防挡已开启' : '智能防挡已关闭', `<p>${S.smart ? '已减少 72% 画面遮挡。' : '当前显示全部弹幕。'}</p><button class="btn" data-close>知道了</button>`)}${sc('02 / 进度', `已跳转至 ${mm(S.time)}`, '<p>上一处观看位置为 04:12。</p><button class="btn" data-close>知道了</button>')}</div>`],
  rec:['sheet', a => `<h2 style="font-size:21px">推荐设置</h2><p class="sub" style="margin-bottom:14px">调整此视频的推荐反馈</p><button class="setrow" data-less="${a}"><i class="ico" style="width:36px;height:36px;background:#DDF3FC">${ic('minus', 20)}</i><span><strong>减少相似内容</strong><span class="sub">少推荐与此视频相似的内容</span></span>${ic('next', 18)}</button><button class="btn ghost" data-close>取消</button>`],
  move:['sheet', a => sh('移动到', `已选 ${(a === 'saved' ? S.sel : S.fsel).size} 项 · 选择目标收藏夹`) + S.folders.filter(f => a === 'saved' || f.id !== S.fid).map(f => `<button class="card fold" data-move="${a}/${f.id}"><span class="thumb"><img src="img/${f.i}.jpg" alt=""></span><span><strong>${f.n}</strong><span class="sub">${f.v.length} 个视频</span></span>${ic('next', 20)}</button>`).join('')],
  trash:['alert', a => `<div class="b"><h2>移入回收站？</h2><p>所选视频将从当前收藏夹移入回收站。</p><p class="sub" style="margin-top:8px">已选 ${(a === 'saved' ? S.sel : S.fsel).size} 项</p></div><div class="f"><button data-close>No</button><button data-trash="${a}">Yes</button></div>`],
  drawer:['left', () => me + services()],
  category:['right', () => `<div class="sh"><span><h2>频道导航</h2><span class="sub">按兴趣探索内容</span></span><button class="x r" data-close aria-label="关闭">${ic('close', 18)}</button></div><div class="quick"><div class="between"><h2 style="font-size:15.5px">快捷访问</h2><button class="e" data-do="edit">${ic(S.editing ? 'check' : 'edit', 13)}${S.editing ? '完成' : '编辑'}</button></div><div class="qs">${S.quick.map(c => `<button data-cat="${c}" data-q1>${ic(CICON[c], 18)}${c}${S.editing ? '<em>−</em>' : ''}</button>`).join('')}</div><span class="sub" style="font-size:11px">${S.editing ? '点击下方频道添加，最多 4 个' : '常用频道，可随时编辑'}</span></div><div class="between"><h2 style="font-size:17px">全部分类</h2><span class="sub" style="font-size:12px">28 个频道</span></div><div class="cats">${CATS.map(([n, i]) => `<button class="${S.editing && S.quick.includes(n) ? 'on' : ''}" data-cat="${n}"><i class="ico">${ic(i, 20)}</i>${n}</button>`).join('')}</div>`]
};

/* ---------- 이동 ---------- */
const vp = $('#viewport'), layer = $('#layer'), panel = $('#panel');
let hist = [], cur = null, busy = null, lastFocus = null, ov = null;
const parse = () => { const [n, ...r] = location.hash.slice(1).split('/'); return R[n] ? [n, r.join('/')] : ['home', '']; };
const go = h => { closeOv(); if (location.hash.slice(1) === h) return paint(); location.hash = h; };
const back = () => { closeOv(); if (hist.length > 1) { hist.pop(); const p = hist.pop(); dir = 'pop'; location.hash = p; if (location.hash.slice(1) === cur) route(); } else { hist = []; dir = 'pop'; location.hash = 'home'; } };
let dir = '';
function chrome(r, a) {
  $('#tabbar').hidden = !r.tab;
  $('#tabbar').innerHTML = [['home','首页','home'],['dynamics','动态','clock'],['submit','',''],['discover','发现','search'],['mine','我的','user']].map(([g, n, i]) => i ? `<button class="${r.tab === g ? 'on' : ''}" ${r.tab === g ? 'aria-current="page"' : ''} data-go="${g}">${ic(i, 20)}${n}</button>` : `<button class="add" data-go="submit" aria-label="投稿"><span>${ic('plus', 18)}</span></button>`).join('');
  const d = $('#dock'); d.hidden = !r.dock; const n = parse()[0];
  if (r.dock) d.innerHTML = `<div class="pill">${[['home','Home'],['player','沉浸播放'],['saved','收藏管理']].map(([g, t]) => `<button class="${n === g ? 'on' : ''}" data-go="${g}">${t}</button>`).join('')}</div><button class="dots" data-open="quick" aria-label="快捷菜单">${ic('dots', 26)}</button>`;
  $$('.savebar,.foot').forEach(x => x.remove());
  const extra = (c, h) => { const e = document.createElement('div'); e.className = c; e.innerHTML = h; d.before(e); };
  if (r.bottom) extra('savebar', r.bottom()); if (r.foot) extra('foot', r.foot());
}
const cls = r => 'screen' + (r.tint ? ' tint' : '') + (r.dock ? ' docked' : '') + (!r.tab && !r.dock ? ' notab' : '');
function route() {
  const [n, a] = parse(), r = R[n], key = location.hash.slice(1) || 'home', old = vp.lastElementChild;
  const tabs = ['home','follow','hot','dynamics','discover','mine','saved','player'], fade = tabs.includes(n) && tabs.includes((cur || '').split('/')[0]);
  hist.push(key); if (hist.length > 60) hist.shift(); clearTimeout(busy); [...vp.children].slice(0, -1).forEach(x => x.remove());
  const el = document.createElement('div'); el.className = cls(r); el.innerHTML = r.html(a); vp.append(el);
  if (old && cur !== null) { if (fade) { el.classList.add('in-fade'); old.remove(); } else { const m = dir || 'push'; el.classList.add('in-' + m); old.classList.add('out-' + m); old.inert = true; busy = setTimeout(() => { old.remove(); el.classList.remove('in-' + m); }, 380); } } else if (old) old.remove();
  dir = ''; cur = key; chrome(r, a); r.after && r.after();
}
function paint() { const [n, a] = parse(), r = R[n], el = vp.lastElementChild, y = el.scrollTop; el.className = cls(r); el.innerHTML = r.html(a); el.scrollTop = y; chrome(r, a); r.after && r.after(); }
function openOv(spec, card) {
  const [n, a = ''] = spec.split('/'), [k, h] = O[n]; if (!ov) lastFocus = document.activeElement; const same = ov && ov.startsWith(n); ov = spec;
  layer.hidden = false; layer.className = 'layer k-' + k; panel.innerHTML = h(a); if (!same) { panel.style.animation = 'none'; panel.offsetWidth; panel.style.animation = ''; panel.focus({preventScroll:true}); }
  const row = $('.row-x', panel); if (row) { row.addEventListener('scroll', () => mark(row)); drag(row); if (card || n === 'timeline') slide(+card || +a || 0, false); }
}
function closeOv() { if (!ov) return; ov = null; layer.hidden = true; S.editing = false; lastFocus && lastFocus.isConnected && lastFocus.focus({preventScroll:true}); }
function slide(i, smooth = true) { const row = $('.row-x', panel), c = row && row.children[i]; if (c) row.scrollTo({left:c.offsetLeft - row.firstElementChild.offsetLeft, behavior:smooth ? 'smooth' : 'instant'}); }
function mark(row) { const max = row.scrollWidth - row.clientWidth, i = row.scrollLeft >= max - 4 ? row.children.length - 1 : Math.round(row.scrollLeft / 334); $$('.jmp button', panel).forEach((b, k) => b.classList.toggle('on', k === i)); }
function drag(row) { let x = null, s = 0, moved = false; row.onpointerdown = e => { if (e.pointerType !== 'mouse' || e.target.closest('input')) return; x = e.clientX; s = row.scrollLeft; moved = false; };
  row.onpointermove = e => { if (x === null) return; if (Math.abs(e.clientX - x) > 5) { moved = true; row.style.scrollSnapType = 'none'; row.scrollLeft = s - (e.clientX - x); } };
  const end = () => { if (x === null) return; x = null; if (moved) { const d = row.scrollLeft - s, b = Math.round(s / 334); row.style.scrollSnapType = ''; slide(Math.max(0, Math.min(row.children.length - 1, b + (d > 40 ? 1 : d < -40 ? -1 : 0)))); } };
  row.onpointerup = end; row.onpointerleave = end; row.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true); }
let tt; function toast(m, undo) { const t = $('#toast'); t.textContent = m; if (undo) { const b = document.createElement('button'); b.textContent = '撤销'; b.onclick = () => { undo(); t.classList.remove('on'); paint(); }; t.append(b); } t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), undo ? 5000 : 2200); }

/* ---------- 동작 ---------- */
function tick() { const t = $('#tm'), s = $('#seek'); if (!t) return; const d = secs(V[S.vid].d); t.textContent = `${mm(S.time)} / ${V[S.vid].d}`; s.value = S.time; s.style.setProperty('--p', S.time / d * 100 + '%'); }
setInterval(() => { if (S.play && $('#tm')) { const d = secs(V[S.vid].d); S.time = Math.min(d, S.time + 1); if (S.time >= d) { S.play = false; paint(); } tick(); } }, 1000);
function checkForm() { const ok = S.file && S.title.trim(); if (!$('#pubBtn')) return; $('#pubBtn').disabled = !ok; $('#hint').textContent = ok ? '可以发布了' : !S.file && !S.title.trim() ? '请添加视频并填写标题' : S.file ? '请填写标题' : '请添加视频'; }
const snap = () => { const a = [...S.saved], t = S.savedTotal, s = new Set(S.sel), fs = new Set(S.fsel), f = S.folders.map(x => [...x.v]); return () => { S.saved = a; S.savedTotal = t; S.sel = s; S.fsel = fs; S.folders.forEach((x, i) => x.v = f[i]); }; };
function take(from) { if (from === 'saved') { const x = [...S.sel]; S.saved = S.saved.filter(i => !S.sel.has(i)); S.savedTotal -= x.length; S.sel.clear(); return x; } const f = S.folders.find(x => x.id === S.fid), x = [...S.fsel]; f.v = f.v.filter(i => !S.fsel.has(i)); S.fsel.clear(); return x; }
const search = q => { q = q.trim(); if (!q) { openOv('hint'); return; } go('search/' + encodeURIComponent(q)); };
const A = {
  soon:() => toast('示例原型暂未开放此功能'),
  play:() => { if (!S.play && S.time >= secs(V[S.vid].d)) S.time = 0; S.play = !S.play; const p = $('#pl'); p.classList.toggle('paused', !S.play); $('.pp', p).innerHTML = ic(S.play ? 'pause' : 'play', 22); $('.pbot .ib', p).innerHTML = ic(S.play ? 'pause' : 'play', 16); tick(); },
  jump:() => { S.time = 252; S.jumped = false; paint(); toast('已回到 04:12'); }, mute:() => { S.muted = !S.muted; paint(); toast(S.muted ? '已静音' : '已打开声音'); },
  full:() => { const p = $('#pl'); document.fullscreenElement ? document.exitFullscreen() : p.requestFullscreen ? p.requestFullscreen().catch(A.soon) : A.soon(); },
  follow:() => { const u = V[S.vid].u, h = S.followed.has(u); S.followed[h ? 'delete' : 'add'](u); paint(); toast(h ? '已取消关注' : '已关注 ' + u); },
  like:() => { S.liked[S.liked.has(S.vid) ? 'delete' : 'add'](S.vid); paint(); },
  fav:() => { const i = S.vid, h = S.faved.has(i), had = S.saved.includes(i); S.faved[h ? 'delete' : 'add'](i); if (!h && !had) { S.saved.unshift(i); S.savedTotal++; } else if (h && had) { S.saved = S.saved.filter(x => x !== i); S.sel.delete(i); S.savedTotal--; } paint(); toast(h ? '已取消收藏' : '已加入「稍后再看」'); },
  share:async () => { try { await navigator.clipboard.writeText(location.href); toast('链接已复制'); } catch { toast('请复制浏览器地址栏中的链接'); } },
  smart:() => { S.smart = !S.smart; paint(); }, clear:() => { S.sel.clear(); paint(); }, done:() => { S.sel.clear(); go('home'); },
  pick:() => $('#file').click(), cover:() => S.file ? $('#cov').click() : toast('请先选择视频'),
  publish:() => { S.posts.unshift({t:S.title.trim(), d:S.desc.trim(), c:S.cover}); S.file = null; S.title = S.desc = S.cover = ''; S.feed = 'all'; go('dynamics'); toast('投稿已发布（示例）'); },
  try:() => { S.q = '专注力'; openOv('search'); setTimeout(() => slide(1), 60); }, tofilter:() => slide(2),
  today:() => { S.filtered = !S.filtered; openOv('search', 2); }, apply:() => { openOv('search', 2); setTimeout(() => slide(1), 60); }, unfilter:() => { S.filtered = false; openOv('search', 1); },
  retry:() => { const q = $('#hq').value; if (q.trim()) search(q); else { closeOv(); const i = $('#sq'); i && i.focus(); } },
  resume:() => { S.vid = 'night'; S.time = 261; S.jumped = false; S.play = true; go('player/night'); },
  edit:() => { S.editing = !S.editing; openOv('category'); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-close]'); if (!b) return; const d = b.dataset;
  if ('back' in d) return back(); if ('close' in d) return closeOv();
  if (d.do) return A[d.do](); if (d.go) return go(d.go); if (d.open) return openOv(d.open); if (d.q) return search(d.q); if (d.card) return slide(+d.card);
  if (d.chip) { S.chip = d.chip; return paint(); } if (d.feed) { S.feed = d.feed; return paint(); }
  if (d.sel) { const [k, i] = d.sel.split('/'), s = k === 'saved' ? S.sel : S.fsel; s[s.has(i) ? 'delete' : 'add'](i); return paint(); }
  if (d.all) { const l = d.all === 'saved' ? S.saved : S.folders.find(f => f.id === S.fid).v, s = d.all === 'saved' ? S.sel : S.fsel, full = s.size === l.length; s.clear(); if (!full) l.forEach(i => s.add(i)); return paint(); }
  if (d.less) { const i = d.less; S.hidden.add(i); closeOv(); paint(); return toast('将减少相似内容', () => S.hidden.delete(i)); }
  if (d.trash) { const u = snap(), n = take(d.trash).length; closeOv(); paint(); return toast(`已将 ${n} 项移入回收站`, u); }
  if (d.move) { const [k, t] = d.move.split('/'), u = snap(), x = take(k), f = S.folders.find(v => v.id === t); x.forEach(i => f.v.includes(i) || f.v.push(i)); closeOv(); paint(); return toast(`已移动到「${f.n}」`, u); }
  if (d.cat) { const c = d.cat; if (!S.editing) return go('search/' + encodeURIComponent('频道:' + c)); const k = S.quick.indexOf(c); if (k >= 0) S.quick.splice(k, 1); else if (S.quick.length < 4) S.quick.push(c); else return toast('最多添加 4 个频道'); const y = panel.scrollTop; openOv('category'); panel.scrollTop = y; }
});
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'sf') search($('#sq').value); if (e.target.id === 'shf') { const q = $('#shq').value.trim(); if (!q) return openOv('hint'); S.q = q; S.filtered = false; openOv('search'); setTimeout(() => slide(1), 60); } });
document.addEventListener('input', e => { const t = e.target; if (t.id === 'ft') S.title = t.value; if (t.id === 'fd') S.desc = t.value; if (t.id === 'ft') checkForm(); if (t.id === 'seek') { S.time = +t.value; tick(); } });
document.addEventListener('change', e => { const f = e.target.files && e.target.files[0]; if (!f) return; if (e.target.id === 'file') S.file = f.name; if (e.target.id === 'cov') { if (S.cover) URL.revokeObjectURL(S.cover); S.cover = URL.createObjectURL(f); } paint(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') return closeOv(); if (e.key === 'Enter' && e.target.id === 'hq') return A.retry();
  if (e.key === 'Tab' && ov) { const f = $$('button,input', panel).filter(x => !x.disabled); if (!f.length) return; if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === panel)) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } } });
addEventListener('hashchange', () => { closeOv(); route(); });
route();
