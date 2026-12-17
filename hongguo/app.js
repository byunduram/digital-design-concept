(()=>{
const $=s=>document.querySelector(s),V=$("#view"),A=$("#app"),KEY="hongguo-v1";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ic=k=>`<svg aria-hidden="true"><use href="#i-${k}"/></svg>`,nf=n=>n.toLocaleString("en-US"),by=id=>D.find(d=>d.id===id);
const today=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const P0=()=>({type:[],theme:[],cat:[],lean:50,bType:[],bTheme:[],bCat:[]});
const S0=()=>({coins:12580,sign:0,signDay:"",video:"",log:[],like:[],fav:["d18"],fol:[],his:["d18"],cmt:{},name:"橙子汽水",pic:"",note:[true,false],pref:P0()});
let S;try{S=Object.assign(S0(),JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){S=S0()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}};
// 断签后重新从第 1 天开始；签满 7 天后次日开始新一轮
const signed=()=>S.signDay===today(),streak=()=>signed()?S.sign:(S.signDay===today(-1)&&S.sign<7?S.sign:0);
const pic=()=>S.pic||"img/avatar.jpg",UID="170618";
let F={theme:0,type:0,state:0},sort=0,draft=null,tmp=null,lastFocus=null,at=0,cur="";
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),pf=()=>draft||(draft=JSON.parse(JSON.stringify(S.pref)));

/* ---------- 提示与弹层 ---------- */
let tt;const toast=(m,ok=1)=>{const t=$("#toast");t.innerHTML=(ok?ic("tick"):"")+esc(m);t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2000)};
const sheet=(t,h,side)=>{if($("#layer").hidden)lastFocus=document.activeElement;const s=$("#sheet");s.className="sheet"+(side?" side":"");s.innerHTML=`<div class="sh"><h2 id="sheetT">${t}</h2><button class="ib" data-do="close" aria-label="关闭"><i>${ic("x")}</i></button></div>`+h;$("#layer").hidden=false;V.inert=$("#tabs").inert=true;s.scrollTop=0;s.focus()};
const close=()=>{if($("#layer").hidden)return;$("#layer").hidden=true;V.inert=$("#tabs").inert=false;tmp=null;if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});lastFocus=null};

/* ---------- 搜索与推荐规则 ---------- */
const isT=(d,l)=>l.includes(d.ai?"AI漫剧":"真人剧");
const find=q=>{q=q.trim().toLowerCase();if(!q)return LIST.map(by);let w=WORDS.filter(x=>q.includes(x));w=w.flatMap(x=>[x,...(SAME[x]||[])]);
 return LIST.map(by).filter(d=>{const h=(d.t+d.x+d.tag.join()+(d.k||"")).toLowerCase();return h.includes(q)||w.some(x=>h.includes(x))})};
const filt=l=>l.filter(d=>(!F.theme||FM[FG.theme[F.theme]].some(x=>d.tag.includes(x)))&&(!F.type||!!d.ai===(F.type===2))&&(!F.state||!!d.end===(F.state===2)));
const feedOf=k=>{const p=S.pref;let l=FEED.map(by);if(k==="ai")return l.filter(d=>d.ai);if(k==="real")return l.filter(d=>!d.ai);if(k==="follow")return l.filter(d=>S.fol.includes(d.id));
 l=l.filter(d=>!isT(d,p.bType)&&!d.tag.some(x=>p.bTheme.includes(x)||p.bCat.includes(x)));
 const w=d=>d.tag.filter(x=>p.theme.includes(x)||p.cat.includes(x)).length+(p.type.includes(d.ai?"AI剧":"真人剧")?1:0),s=p.lean>=50?-1:1;
 return l.map((d,i)=>[d,i]).sort((a,b)=>s*(w(a[0])-w(b[0]))||a[1]-b[1]).map(x=>x[0])};

/* ---------- 组件 ---------- */
const tags=d=>`<span class="tags">${d.tag.map(x=>`<span>${x}</span>`).join("")}</span>`,eps=d=>(d.end?"":"更新至 ")+d.n+"集";
const item=(d,s)=>`<a class="it${s?" s":""}" href="#play-${d.id}"><img src="img/${d.id}-s.jpg" alt="" loading="lazy"><span><b>${d.t}</b>${s?"":`<p>${d.x}</p>`}${tags(d)}<em>${eps(d)} ·<i>${d.end?"已完结":"连载中"}</i></em></span></a>`;
const head=(t,up)=>`<div class="hd"><button class="ib" data-do="back" data-up="${up}" aria-label="返回">${ic("back")}</button><h1>${t}</h1></div>`;
const num=(d,k)=>k==="like"?"1.2万":nf((k==="cmt"?368+(S.cmt[d.id]||[]).length:952+(S.fav.includes(d.id)?1:0)));
const slide=d=>`<section class="sl" data-id="${d.id}" aria-label="${d.t}"><img src="img/${d.id}.jpg" alt="${d.t} 剧照"><button class="hit" data-do="pause" aria-label="播放或暂停">${ic("go")}</button>
<div class="tx"><div class="ep"><span>第 1 集</span><button class="fo${S.fol.includes(d.id)?" on":""}" data-do="fol" data-id="${d.id}" aria-pressed="${S.fol.includes(d.id)}">${S.fol.includes(d.id)?"已关注主演":"＋ 关注主演"}</button></div><h2>${d.t}</h2>${tags(d)}<p>${d.x}</p></div>
<div class="act"><button data-do="like" data-id="${d.id}" class="${S.like.includes(d.id)?"on":""}" aria-pressed="${S.like.includes(d.id)}" aria-label="点赞"><i>${ic("like")}</i><span>1.2万</span></button><button data-do="cmt" data-id="${d.id}" aria-label="评论"><i>${ic("cmt")}</i><span>${num(d,"cmt")}</span></button><button data-do="fav" data-id="${d.id}" class="${S.fav.includes(d.id)?"on":""}" aria-pressed="${S.fav.includes(d.id)}" aria-label="收藏"><i>${ic("fav")}</i><span>${num(d,"fav")}</span></button><button data-do="share" data-id="${d.id}" aria-label="分享"><i>${ic("share")}</i><span>分享</span></button></div><div class="pr"><i></i></div></section>`;
const TB=[["ai","AI漫剧"],["real","真人剧"],["follow","关注"],["home","推荐"]];
const empty=(i,t,p,b)=>`<div class="none"><div class="ic">${ic(i)}${i==="user"?"<em>+</em>":""}</div><b>${t}</b><p>${p}</p>${b||""}</div>`;
const feed=k=>{const l=feedOf(k);return{tab:"home",dark:1,html:`<div class="feed"><div class="top"><button class="ib" data-do="menu" aria-label="打开个人主页">${ic("menu")}</button><nav aria-label="频道">${TB.map(([h,n])=>`<a href="#${h}"${h===k?' class="on" aria-current="page"':""}>${n}</a>`).join("")}</nav><a class="ib" href="#search" aria-label="搜索">${ic("searchb")}</a></div>
${l.length?`<div class="reel" tabindex="0" aria-label="短剧，上下滑动切换">${l.map(slide).join("")}</div>`:k==="follow"?empty("user","还没有关注任何人","关注喜欢的演员，及时发现他们的新作品",`<a class="btn" href="#home">去发现</a>`):empty("slid","没有可推荐的短剧","屏蔽的内容较多，调整后就能看到推荐",`<a class="btn" href="#pref">调整偏好</a>`)}</div>`}};
const bar=(q,r)=>`<form class="sb" id="sf" role="search"><button type="button" class="ib" data-do="back" data-up="${r?"search":"home"}" aria-label="返回">${ic("back")}</button><label class="fld">${ic("search")}<input id="q" type="search" enterkeyhint="search" autocomplete="off" maxlength="30" aria-label="搜索短剧" placeholder="输入剧名、剧情、题材或人物关键词" value="${esc(q)}"><button type="button" data-do="clear" aria-label="清空"${q?"":" hidden"}>${ic("clear")}</button></label><button class="btn">搜索</button></form>`;
const row=(i,t,p,h,c="d")=>`<a class="li${p?"":" m"}" href="${h}"><i class="sq ${c}">${ic(i)}</i><span><b>${t}</b>${p?`<p>${p}</p>`:""}</span>${ic("chev")}</a>`;
const fcount=()=>(F.theme?1:0)+(F.type?1:0)+(F.state?1:0);
const pv=k=>pf()[k].join("、");

/* ---------- 页面 ---------- */
const PG={
 home:()=>feed("home"),ai:()=>feed("ai"),real:()=>feed("real"),follow:()=>feed("follow"),
 play(id){const d=by(id);return d&&{tab:"home",dark:1,html:`<div class="feed"><div class="top"><button class="ib" data-do="back" data-up="home" aria-label="返回">${ic("back")}</button><a class="ib" href="#search" aria-label="搜索">${ic("searchb")}</a></div><div class="reel">${slide(d)}</div></div>`}},
 search:()=>({tab:"home",nob:1,html:bar("")+`<div class="sc"><div class="rw"><h2>热门搜索${ic("fire")}</h2><small>大家都在搜</small></div><div class="chips">${HOT.map(h=>`<a class="chip" style="display:inline-flex;align-items:center" href="#result-${encodeURIComponent(h)}">${h}</a>`).join("")}</div><div class="rw"><h2>分类找剧</h2></div><button class="ent" data-do="filter"><i class="sq">${ic("filter")}</i><span><b>筛选条件</b><small class="mu">按题材、类型、状态查找短剧</small></span>${ic("chev")}</button></div>`}),
 result(q=""){let l=filt(find(q));if(sort)l=[...l].sort((a,b)=>sort===1?b.hot-a.hot:b.day-a.day);const n=fcount(),c=q==="重生复仇"&&!n?"999+":l.length;
  return{tab:"home",html:bar(q,1)+`<div class="sort">${["综合","最热","最新"].map((t,i)=>`<button data-do="sort" data-i="${i}" aria-pressed="${i===sort}"${i===sort?' class="on"':""}>${t}</button>`).join("")}<button class="fl${n?" act1":""}" data-do="filter">${ic("filter")}筛选条件${n?" "+n:""}${ic("down")}</button></div>
  <div class="sc" style="padding-top:10px">${l.length?`<p class="mu">找到 ${c}部${q?`与「${esc(q)}」相关`:""}短剧</p>${l.map(d=>item(d)).join("")}`:`<div style="height:380px">${empty("search","没有找到相关短剧",n?"试试减少筛选条件":"换个剧名或题材试试",n?`<button class="btn" data-do="freset">清除筛选</button>`:`<a class="btn" href="#search">重新搜索</a>`)}</div>`}</div>`}},
 welfare(){const k=streak(),ok=signed(),v=S.video===today();return{tab:"welfare",html:`<div class="pg"><div class="big"><h1>福利中心</h1></div><div class="or bal"><div><small>${ic("coin")}我的金币余额</small><strong id="coin">${nf(S.coins)}</strong><span>金币</span></div><button class="pill" data-do="cash">去提现</button></div>
 <section class="cd sg"><div class="rw"><h2>每日签到</h2><span>已签 ${k}/7 天</span></div><div class="days">${COINS.map((c,i)=>`<div class="${i<k?"ok":i===k&&!ok?"now":""}">${ic(i<k?"done":"coin")}<b>+${c}</b>第${i+1}天</div>`).join("")}</div><button class="btn" data-do="sign"${ok?" disabled":""}>${ok?"已签到":"立即签到"}</button></section>
 <div class="rw" style="margin-top:20px"><h2 style="font-size:19px">每日任务</h2><small style="color:var(--sub)">每日更新</small></div>
 <div class="li"><i class="sq${v?" n":""}">${ic("play")}</i><span><b>看视频赚金币${v?`<small>${ic("tick")}已完成</small>`:""}</b><p>观看短剧，领取金币奖励</p></span><button class="pill o" data-do="video"${v?" disabled":""}>${v?"已领取":"去领取"}</button></div>
 <div class="li"><i class="sq">${ic("cal")}</i><span><b>连续签到</b><p>${k===7?"已完成连续签到任务":"完成连续签到任务"}</p></span><span class="pl" style="flex:none">${ic("coin")}+300</span></div>
 <button class="or wk" data-do="week"><i class="sq w">${ic("gift")}</i><span><small>限时活动</small><b>周末追剧福利</b><p>周末追剧，解锁额外金币奖励</p></span><em>去看看${ic("chev")}</em></button>${row("doc","金币明细","查看金币收入与支出记录","#coins","n")}</div>`}},
 mine:()=>({tab:"mine",html:`<div class="pg"><div class="big"><h1>我的</h1><a class="ib" href="#settings" aria-label="设置">${ic("gear")}</a></div><div class="or who"><img src="${esc(pic())}" alt="头像"><div><b>${esc(S.name)}</b><small>红果号：${UID}</small></div><a class="pill" href="#profile">${ic("pen")}编辑个人资料</a></div>
 <div class="cd st"><a href="#history"><b>${S.his.length}</b>观看记录</a><a href="#favs"><b>${S.fav.length}</b>我的收藏</a><a href="#follows"><b>${S.fol.length}</b>我的关注</a></div>
 <h2>我的服务</h2><div class="cd gp">${row("heart","点赞记录","查看点赞过的短剧","#likes")}${row("doc","金币明细","查看金币收入与支出记录","#coins")}${row("slid","内容偏好设置","管理题材、内容类型与屏蔽内容","#pref")}</div>
 <h2>其他设置</h2><div class="cd gp">${row("shield","账号与安全","","#account","p")}${row("bell","消息通知","","#notice","p")}${row("help","帮助与反馈","","#help","p")}${row("info","关于我们","","#about","p")}</div></div>`}),
 settings:()=>sub("设置","mine",`<div class="cd gp x">${[["账号与安全","account"],["消息通知","notice"],["帮助与反馈","help"],["关于我们","about"]].map(([t,h])=>`<a class="li" href="#${h}"><span><b>${t}</b></span>${ic("chev")}</a>`).join("")}</div>`),
 profile:()=>sub("编辑个人资料","mine",`<div class="cd gp x"><button class="li" data-do="pic"><span><b>头像</b></span><img src="${esc(pic())}" alt="当前头像"></button><button class="li" data-do="name"><span><b>昵称</b></span><span class="v">${esc(S.name)}</span></button><div class="li"><span><b>红果号</b></span><span class="v">${UID}</span></div></div><p class="nt" style="font-size:12px">点击头像或昵称即可修改。红果号用于识别账号，不支持修改。</p><input type="file" id="file" accept="image/*" hidden>`),
 history:()=>sub("观看记录","mine",S.his.length?`<p>最近观看 · ${S.his.length} 部</p>`+S.his.map(i=>one(by(i),"第1集 · 最近观看")).join(""):""),
 favs:()=>sub("我的收藏","mine",S.fav.length?`<p>已收藏 · ${S.fav.length} 部</p>`+S.fav.map(i=>one(by(i),by(i).tag.join(" · "))).join(""):empty("star","还没有收藏的短剧","收藏过的短剧会在这里显示。",`<a class="btn" href="#home">去发现</a>`)),
 likes:()=>sub("点赞记录","mine",S.like.length?`<p>已点赞 · ${S.like.length} 部</p>`+S.like.map(i=>one(by(i),by(i).tag.join(" · "))).join(""):empty("heart","还没有点赞的短剧","点过赞的短剧会在这里显示。")),
 follows:()=>sub("我的关注","mine",S.fol.length?`<p>已关注 · ${S.fol.length} 位</p>`+S.fol.map(i=>{const d=by(i);return`<div class="cd one"><img src="img/${i}-s.jpg" alt=""><a href="#play-${i}"><b>《${d.t}》主演</b><small>${d.tag.join(" · ")}</small></a><button class="pill" style="background:var(--bg);color:var(--sub);padding:0 14px" data-do="fol" data-id="${i}">取消关注</button></div>`}).join(""):empty("uplus","还没有关注任何人","关注演员后，就能在这里管理关注对象。",`<a class="btn" href="#home">去发现</a>`)),
 coins:()=>{const w=S.log.filter(x=>x.v<0),g=S.log.filter(x=>x.v>0),r=x=>`<div class="li"><span><b>${esc(x.t)}</b><p>${x.d}</p></span><span class="pl" style="flex:none">${x.v>0?"+":"−"}${nf(Math.abs(x.v))}</span></div>`;return sub("金币明细","welfare",`<div class="or bal" style="padding:14px"><div><small>当前金币余额</small><strong style="font-size:29px">${nf(S.coins)}</strong></div></div><div class="cd gp x" style="margin-top:16px"><div class="li"><span><b>提现记录</b></span><span class="v">${w.length?w.length+" 笔":"暂无提现"}</span></div>${w.map(r).join("")}</div>${g.length?`<h2>收入记录</h2><div class="cd gp x">${g.map(r).join("")}</div>`:`<p class="nt">签到和任务奖励会在领取后出现在这里。</p>`}`)},
 account:()=>sub("账号与安全","settings",`<div class="cd gp x"><div class="li"><span><b>绑定账号</b></span><span class="v">红果号 ${UID}</span></div></div><p class="nt">请妥善保管账号信息，不要向他人分享登录验证码。</p>`),
 notice:()=>sub("消息通知","settings",`<div class="cd gp x">${["关注更新提醒","活动与福利通知"].map((t,i)=>`<button class="li" role="switch" aria-checked="${S.note[i]}" data-do="note" data-i="${i}"><span><b>${t}</b></span><span class="v${S.note[i]?" on":""}">${S.note[i]?"已开启":"未开启"}</span></button>`).join("")}</div>`),
 help:()=>sub("帮助与反馈","settings",`<div class="cd" style="padding:15px 14px"><b style="font-size:15px">如何查看观看进度？</b><p class="nt" style="margin:6px 0 12px">通过「我的」中的<a href="#history" style="color:var(--deep)">观看记录</a>，找到最近观看的短剧。</p><b style="font-size:15px">在哪里查看奖励？</b><p class="nt" style="margin-top:6px">通过「<a href="#coins" style="color:var(--deep)">金币明细</a>」查看签到、任务金币和提现记录。</p></div>`),
 about:()=>sub("关于我们","settings",`<div class="or" style="padding:16px 14px"><b style="font-size:23px">红果短剧</b><p style="font-size:13px;color:var(--sub);margin-top:4px">发现喜欢的短剧，追更关注的演员。</p></div><p class="nt" style="font-size:12px">本页面是 INHA 大学 Digital Concept Design 2026 课程的学生改版概念作业，并非官方应用。剧集播放、金币与提现均为演示。</p><button class="btn g sw" style="margin-top:18px" data-do="wipe">恢复初始数据</button>`),
 pref(){const p=pf(),li=k=>`<button class="li" data-do="pick" data-k="${k}"><span>${PREF[k].t}</span><span class="v">${pv(k)}</span>${ic("down")}</button>`;return{tab:"mine",html:`<div class="pg pf">${head("内容偏好设置","mine")}<h2>管理偏好设置</h2><p>选择你喜欢的短剧内容，让推荐更符合你的兴趣。</p><div class="cd"><div class="li ty"><span>类型</span>${["AI剧","真人剧"].map(t=>`<button class="chip${p.type.includes(t)?" on":""}" aria-pressed="${p.type.includes(t)}" data-do="ptype" data-v="${t}">${t}</button>`).join("")}</div>${li("theme")}${li("cat")}</div>
 <div class="cd rg"><div class="rw"><b>推荐倾向</b><output id="lv">${p.lean}</output></div><p>调整你希望平台推荐此类内容的程度。</p><input type="range" id="lean" min="0" max="100" step="5" value="${p.lean}" style="--v:${p.lean}%" aria-label="推荐倾向"><div class="rw"><span>不太希望推荐</span><span>非常希望推荐</span></div></div>
 <h3>屏蔽设置</h3><p style="font-size:12px;margin-bottom:8px">选择不希望看到的短剧内容，减少相关内容推荐。</p><div class="cd">${li("bType")}${li("bTheme")}${li("bCat")}</div><p class="sml">同时选为偏好和屏蔽的内容，以屏蔽设置为准。</p><div class="two"><button class="btn g" data-do="preset">重置</button><button class="btn" data-do="psave">保存设置</button></div></div>`}}
};
const one=(d,s)=>`<a class="cd one" href="#play-${d.id}"><img src="img/${d.id}-s.jpg" alt=""><span><b>${d.t}</b><small>${s}</small></span>${ic("chev")}</a>`;
const sub=(t,up,h)=>({tab:"mine",html:`<div class="pg">${head(t,up)}${h}</div>`});

/* ---------- 渲染 ---------- */
const route=()=>{const h=location.hash.slice(1)||"home",i=h.indexOf("-");let a=i<0?h:h.slice(0,i),b=i<0?undefined:h.slice(i+1);try{b=b&&decodeURIComponent(b)}catch(e){}return[a,b]};
const render=keep=>{const[a,b]=route(),p=Object.hasOwn(PG,a)&&PG[a](b);if(!p){history.replaceState({i:at},"","#home");return render()}
 const y=V.scrollTop;A.classList.toggle("dark",!!p.dark);A.classList.toggle("nob",!!p.nob);V.innerHTML=p.html;V.scrollTop=keep?y:0;
 document.querySelectorAll("#tabs a").forEach(x=>{const on=x.dataset.tab===p.tab;x.classList.toggle("on",on);on?x.setAttribute("aria-current","page"):x.removeAttribute("aria-current")});
 $("meta[name=theme-color]").content=p.dark?"#090A0B":"#ffffff";clearInterval(tick);if(p.dark)play()};
addEventListener("hashchange",()=>{if(history.state?.i===undefined)history.replaceState({i:at+1},"");at=history.state.i;
 if(cur==="pref"&&route()[0]!=="pref"&&draft){if(!same(draft,S.pref))toast("未保存的更改已取消",0);draft=null}
 if(route()[0]!=="result"&&route()[0]!=="play"){F={theme:0,type:0,state:0};sort=0}
 cur=route()[0];close();render();V.focus({preventScroll:true})});

/* ---------- 播放演示 ---------- */
let tick;const play=()=>{const R=$(".reel");if(!R)return;let on=null,t=0;tick=setInterval(()=>{if(document.hidden||!$("#layer").hidden)return;const s=R.children[Math.round(R.scrollTop/R.clientHeight)];if(!s)return;if(s!==on){if(on){on.querySelector(".pr i").style.width=0;on.classList.remove("stop")}on=s;t=0}
 if(s.classList.contains("stop"))return;t+=.2;s.querySelector(".pr i").style.width=Math.min(100,t/60*100)+"%";if(t>=60)t=0;
 if(t>=3&&S.his[0]!==s.dataset.id){S.his=[s.dataset.id,...S.his.filter(x=>x!==s.dataset.id)];save()}},200)};

/* ---------- 操作 ---------- */
const flip=(k,id)=>{const on=!S[k].includes(id);S[k]=on?[id,...S[k]]:S[k].filter(x=>x!==id);save();return on};
const earn=(t,v)=>{const a=S.coins;S.coins+=v;S.log.unshift({t,v,d:today()});save();render(1);const e=$("#coin");if(!e||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const s=performance.now();const f=n=>{if(!e.isConnected)return;const r=Math.max(0,Math.min(1,(n-s)/600));e.textContent=nf(Math.round(a+v*r));if(r<1)requestAnimationFrame(f)};requestAnimationFrame(f);setTimeout(()=>{if(e.isConnected)e.textContent=nf(S.coins)},700)};
const sug=()=>{const q=$("#q").value;$("[data-do=clear]").hidden=!q;let o=$(".ov");if(!q.trim()){o?.remove();return}
 const l=find(q),b=$(".sb").getBoundingClientRect(),y=b.bottom-A.getBoundingClientRect().top;if(!o){o=document.createElement("div");o.className="ov";A.append(o)}
 o.style.top=y+"px";o.innerHTML=`<div class="ovb">${l.length?`<div class="rw"><small>相关短剧推荐</small><small>共 ${q.trim()==="重生复仇"?"999+":l.length} 部</small></div>${l.slice(0,2).map(d=>item(d,1)).join("")}`:`<p class="mu" style="padding:14px 0">没有找到相关短剧，换个词试试</p>`}</div>`};
const go=q=>{q=q.trim();if(!q){$("#q").focus();return toast("请输入搜索内容",0)}$(".ov")?.remove();const h="#result-"+encodeURIComponent(q);document.activeElement.blur();if(location.hash===h)render();else if(route()[0]==="result"){history.replaceState({i:at},"",h);render()}else location.hash=h};
const fsheet=()=>sheet("筛选条件",Object.keys(FG).map(k=>`<h3>${FN[k]}</h3><div class="gr${k==="theme"?"":" h"}">${FG[k].map((t,i)=>`<button class="chip${tmp[k]===i?" on":""}" aria-pressed="${tmp[k]===i}" data-do="fset" data-k="${k}" data-i="${i}">${t}</button>`).join("")}</div>`).join("")+`<div class="two"><button class="btn g" data-do="fzero" style="flex:1">重置</button><button class="btn" data-do="fok">确定</button></div>`);
const psheet=()=>{const{k,v}=tmp,p=PREF[k];sheet(p.t,`<p>选择${p.b?"不希望看到":"你感兴趣"}的内容，可多选</p><div class="gr${p.o.length<3?" h":""}">${p.o.map(o=>`<button class="chip${v.includes(o)?" on":""}" aria-pressed="${v.includes(o)}" data-do="pset" data-v="${o}">${o}</button>`).join("")}</div><div class="two"><button class="btn g" data-do="pzero">重置</button><button class="btn" data-do="pok">确定</button></div>`)};
const csheet=id=>{const l=S.cmt[id]||[];tmp={id};sheet(`评论 ${368+l.length}`,`<div class="cm">${l.map((c,i)=>`<div><img src="${esc(pic())}" alt=""><span><small>${esc(S.name)}</small>${esc(c)}</span><button data-do="cdel" data-i="${i}">删除</button></div>`).join("")}${CMTS.map((c,i)=>`<div><i>${"甲乙丙"[i]}</i><span><small>示例观众${"甲乙丙"[i]}</small>${c}</span></div>`).join("")}</div><form class="cf" id="cf"><input class="inp" id="ci" maxlength="80" autocomplete="off" aria-label="写评论" placeholder="说说你的想法"><button class="btn">发送</button></form>`)};
const again=f=>{const a=document.activeElement?.dataset||{},s=$("#sheet").scrollTop;f();$("#sheet").style.animation="none";$("#sheet").scrollTop=s;const e=[...$("#sheet").querySelectorAll("button")].find(b=>b.dataset.do===a.do&&b.dataset.k===a.k&&b.dataset.i===a.i&&b.dataset.v===a.v);e?.focus();};
const DO={
 close,back(e){if(at>0)history.back();else{at=-1;location.replace("#"+e.dataset.up)}},
 menu(){sheet("个人主页",`<img class="av" src="${esc(pic())}" alt="头像"><b>${esc(S.name)}</b><small>红果号：${UID}</small><hr><small style="color:var(--sub)">我的服务</small><div style="margin-top:8px">${[["hist","观看记录","history"],["star","我的收藏","favs"],["heart","点赞记录","likes"],["gear","设置","settings"]].map(([i,t,h])=>`<a class="li" href="#${h}"><i class="sq n">${ic(i)}</i><span>${t}</span>${ic("chev")}</a>`).join("")}</div>`,1)},
 pause(e){const s=e.closest(".sl");s.classList.toggle("stop")},
 like(e){const on=flip("like",e.dataset.id);e.classList.toggle("on",on);e.setAttribute("aria-pressed",on)},
 fav(e){const id=e.dataset.id,on=flip("fav",id);e.classList.toggle("on",on);e.setAttribute("aria-pressed",on);e.lastElementChild.textContent=num(by(id),"fav");toast(on?"已加入我的收藏":"已取消收藏",on)},
 fol(e){const on=flip("fol",e.dataset.id);toast(on?"已关注主演":"已取消关注",on);const a=route()[0];if(a==="follows"||a==="follow")return render();e.classList.toggle("on",on);e.setAttribute("aria-pressed",on);e.textContent=on?"已关注主演":"＋ 关注主演"},
 cmt(e){csheet(e.dataset.id)},
 cdel(e){const id=tmp.id;S.cmt[id].splice(+e.dataset.i,1);save();csheet(id);cnt(id);toast("评论已删除")},
 async share(e){const d=by(e.dataset.id),u=location.href.split("#")[0]+"#play-"+d.id;if(navigator.share&&matchMedia("(pointer:coarse)").matches){try{await navigator.share({title:d.t,text:d.x,url:u});return}catch(x){if(x.name==="AbortError")return}}try{await navigator.clipboard.writeText(u);toast("链接已复制")}catch(x){sheet("分享",`<p>长按下面的链接即可复制</p><input class="inp" readonly value="${esc(u)}" aria-label="分享链接">`)}},
 clear(){const q=$("#q");q.value="";sug();q.focus()},
 sort(e){sort=+e.dataset.i;render()},
 filter(){tmp={...F};fsheet()},fset(e){tmp[e.dataset.k]=+e.dataset.i;again(fsheet)},fzero(){tmp={theme:0,type:0,state:0};again(fsheet)},
 fok(){F=tmp;close();if(route()[0]==="result")render();else{const f=F;location.hash="#result";F=f}},
 freset(){F={theme:0,type:0,state:0};render()},
 sign(){if(signed())return;const k=streak();S.sign=k+1;S.signDay=today();earn(`每日签到 · 第${k+1}天`,COINS[k]);const p=$("#pop");p.classList.add("on");setTimeout(()=>p.classList.remove("on"),1300)},
 video(){if(S.video===today())return;S.video=today();earn("看视频赚金币",50);toast("已领取 50 金币")},
 week(){sheet("周末追剧福利",`<p>周六、周日观看短剧，可以解锁额外金币奖励。活动期间，先去挑一部想看的短剧吧。</p><a class="btn sw" href="#home">去看剧</a>`)},
 cash(){tmp={v:0};wsheet()},cset(e){tmp.v=+e.dataset.v;again(wsheet)},
 cok(){if(!tmp.v||tmp.v>S.coins)return;S.coins-=tmp.v;S.log.unshift({t:"金币提现（演示）",v:-tmp.v,d:today()});save();close();render(1);toast("提现记录已生成")},
 note(e){const i=+e.dataset.i;S.note[i]=!S.note[i];save();render(1);$(`[data-do=note][data-i="${i}"]`).focus()},
 name(){sheet("修改昵称",`<form id="nf"><p>2～12 个字符</p><input class="inp" id="ni" maxlength="12" autocomplete="off" aria-label="昵称" value="${esc(S.name)}"><div class="err" id="ne" role="alert"></div><button class="btn sw">保存</button></form>`);$("#ni").focus()},
 pic(){$("#file").click()},
 ptype(e){const p=pf(),v=e.dataset.v;p.type=p.type.includes(v)?p.type.filter(x=>x!==v):[...p.type,v];render(1);$(`[data-do=ptype][data-v="${v}"]`).focus()},
 pick(e){const k=e.dataset.k;tmp={k,v:[...pf()[k]]};psheet()},pset(e){const v=e.dataset.v;tmp.v=tmp.v.includes(v)?tmp.v.filter(x=>x!==v):[...tmp.v,v];again(psheet)},pzero(){tmp.v=[];again(psheet)},
 pok(){pf()[tmp.k]=PREF[tmp.k].o.filter(x=>tmp.v.includes(x));const k=tmp.k;close();render(1);$(`[data-k="${k}"]`)?.focus({preventScroll:true})},
 preset(){draft=P0();render(1);toast("已重置，保存后生效")},psave(){S.pref=pf();draft=null;save();render(1);toast("偏好设置已保存")},
 wipe(){sheet("恢复初始数据",`<p>收藏、点赞、金币和偏好等记录会回到最初状态，无法撤销。</p><div class="two"><button class="btn g" data-do="close">取消</button><button class="btn" data-do="wipeok">恢复</button></div>`)},
 wipeok(){S=S0();draft=null;save();close();render();toast("已恢复初始数据")}
};
const wsheet=()=>sheet("提现",`<p>当前余额 ${nf(S.coins)} 金币。此处为课程演示，不会产生真实提现。</p><div class="gr" style="grid-template-columns:repeat(3,1fr)">${[1000,5000,10000].map(v=>`<button class="chip${tmp.v===v?" on":""}" aria-pressed="${tmp.v===v}" data-do="cset" data-v="${v}"${v>S.coins?' disabled style="opacity:.4"':""}>${nf(v)}</button>`).join("")}</div><button class="btn sw" data-do="cok"${tmp.v?"":" disabled"}>确定</button>`);
const cnt=id=>document.querySelectorAll(`[data-do=cmt][data-id="${id}"] span`).forEach(x=>x.textContent=num(by(id),"cmt"));

document.addEventListener("click",e=>{const b=e.target.closest("[data-do]");if(b){if(!b.disabled)DO[b.dataset.do](b);return}if(e.target.classList.contains("ov"))e.target.remove();
 const a=e.target.closest("a[href^='#']");if(a){$(".ov")?.remove();if(a.getAttribute("href")===(location.hash||"#home")){close();const r=$(".reel");(r||V).scrollTo({top:0,behavior:"smooth"})}}});
document.addEventListener("submit",e=>{e.preventDefault();if(e.target.id==="sf")go($("#q").value);
 if(e.target.id==="cf"){const t=$("#ci").value.trim(),id=tmp.id;if(!t)return $("#ci").focus();(S.cmt[id]||(S.cmt[id]=[])).unshift(t);save();csheet(id);cnt(id);toast("评论已发送")}
 if(e.target.id==="nf"){const t=$("#ni").value.trim();if([...t].length<2){$("#ne").textContent="昵称至少需要 2 个字符";return $("#ni").focus()}S.name=t;save();close();render(1);toast("昵称已保存")}});
document.addEventListener("input",e=>{if(e.target.id==="q")sug();if(e.target.id==="lean"){const v=+e.target.value;pf().lean=v;e.target.style.setProperty("--v",v+"%");$("#lv").textContent=v}});
document.addEventListener("focusin",e=>{if(e.target.id==="q"&&e.target.value)sug()});
document.addEventListener("change",e=>{if(e.target.id!=="file"||!e.target.files[0])return;const u=URL.createObjectURL(e.target.files[0]),i=new Image();i.onload=()=>{const c=document.createElement("canvas"),s=Math.min(i.width,i.height);c.width=c.height=240;c.getContext("2d").drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,240,240);URL.revokeObjectURL(u);const o=S.pic;S.pic=c.toDataURL("image/jpeg",.82);if(!save()){S.pic=o;return toast("图片保存失败",0)}render(1);toast("头像已更新")};i.onerror=()=>{URL.revokeObjectURL(u);toast("无法打开这张图片",0)};i.src=u});
document.addEventListener("keydown",e=>{const L=!$("#layer").hidden;if(e.key==="Escape"){L?close():$(".ov")?.remove()}
 if(e.key==="Tab"&&L){const f=[...$("#sheet").querySelectorAll("a,button:not([disabled]),input")];if(!f.length)return;const a=f[0],z=f.at(-1);if(e.shiftKey&&(document.activeElement===a||document.activeElement===$("#sheet"))){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
 if(!L&&/^Arrow(Up|Down)$/.test(e.key)&&$(".reel")&&!/INPUT/.test(e.target.tagName)){e.preventDefault();const r=$(".reel");r.scrollTo({top:(Math.round(r.scrollTop/r.clientHeight)+(e.key==="ArrowDown"?1:-1))*r.clientHeight,behavior:"smooth"})}});
at=history.state?.i||0;history.replaceState({i:at},"");cur=route()[0];render();
})();
