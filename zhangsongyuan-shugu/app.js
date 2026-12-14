/* 舒骨 Body Map — 퍼블리싱 동작
   화면은 #이름 으로 이동한다(뒤로 가기 지원). 피그마 「运动app」 화면 구조를 따른다. */
(() => {
'use strict';

/* ---------- 아이콘 ---------- */
const P = {
  bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  video:'<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  filter:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  book:'<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
  cal:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  run:'<circle cx="12" cy="4.5" r="2"/><path d="M6 9.5 12 8l6 1.5M12 8v6l-3 7M12 14l3 7"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  left:'<path d="m15 18-6-6 6-6"/>', right:'<path d="m9 18 6-6-6-6"/>',
  arrowR:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  playc:'<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>',
  play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
  pause:'<path d="M8 5v14M16 5v14"/>',
  back10:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  fwd10:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  shieldH:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="M12 8v8M8 12h8"/>',
  expand:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  doc:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  dumbbell:'<path d="m6.5 6.5 11 11M3 10l7-7M14 21l7-7M5 12l7-7M12 19l7-7"/>',
  sofa:'<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  hand:'<path d="M9 11V5a1.5 1.5 0 0 1 3 0v5M12 10V4a1.5 1.5 0 0 1 3 0v6M15 10V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-2.5-4a1.5 1.5 0 0 1 2.5-1.6L7 14V8a1.5 1.5 0 0 1 3 0"/>',
  scan:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="12" cy="10" r="2.5"/><path d="M8 17a4 4 0 0 1 8 0"/>',
  grid:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  radio:'<circle cx="12" cy="12" r="2"/><path d="M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 19.1a10 10 0 0 1 0-14.2M19.1 4.9a10 10 0 0 1 0 14.2"/>',
  route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',
  people:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
  trend:'<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',
  chair:'<path d="M6 3v9h12V3M4 12h16v3H4zM6 15v6M18 15v6"/>',
  scale:'<path d="M5 4h14l-2 16H7z"/><path d="M9 9a3 3 0 0 1 6 0"/>',
  cup:'<path d="M6 3h12l-1.5 17a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z"/><path d="M6.5 9h11"/>',
  walk:'<circle cx="13" cy="4" r="2"/><path d="m9 21 2-7 3 3v5M7 12l3-4 4 1 2 4M10 8 8 10"/>',
  food:'<path d="M7 3v8a2 2 0 0 0 2 2v8M9 3v6M5 3v6M17 21V3c-2 0-4 3-4 8h4"/>',
  ruler:'<rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>',
  calEdit:'<path d="M20 12V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h6"/><path d="M16 2v4M8 2v4M4 10h16M18.5 14.5l2 2L15 22h-2v-2z"/>',
  moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  body:'<circle cx="12" cy="4.5" r="2"/><path d="M5 8h14M12 8v6M9 21l3-7 3 7"/>',
  drop:'<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/>',
  hiker:'<circle cx="12" cy="4" r="2"/><path d="m8 21 3-8 3 3v5M8 12l3-3 3 2 2 3M18 11v10"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  lightning:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  watch:'<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6V3h6v3M9 18v3h6v-3"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  inbox:'<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
  trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3"/>',
  bowl:'<path d="M3 11h18a9 9 0 0 1-18 0zM12 4v4M8 5v3M16 5v3"/>',
  wallet:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
  heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
  pen:'<path d="m4 20 4-1 11-11-3-3L5 16z"/><path d="m14 6 3 3"/>',
  ruler2:'<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  refresh:'<path d="M20 11a8 8 0 0 0-14.8-4M4 4v4h4M4 13a8 8 0 0 0 14.8 4M20 20v-4h-4"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'
};
const ic = (n, cls='') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||''}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];

/* ---------- 데이터 (피그마 문구 그대로, ※ 표시는 같은 틀로 채운 문구) ---------- */
const PAIN = {
  neck:{tag:'身体地图 · 疼痛详情',name:'颈部疼痛',lead:'红点标记的是颈部不适的位置，不能单凭位置判断病因。',
    cause:'久坐低头、长时间保持同一姿势或近期用力，都可能让颈部肌肉紧绷、酸痛。',
    ease:'先暂停让疼痛加重的动作，调整屏幕高度，起身走动。可在舒适范围内轻轻活动颈部，避免强拉或用力扳颈。',
    doctor:'外伤后出现颈痛、手臂麻木或无力，请尽快就医。若疼痛持续或加重，也建议评估。',video:'颈部舒缓视频'},
  trap:{tag:'疼痛点示意 / 颈肩交界处',name:'斜方肌',lead:'常见相关情境',cause:'久坐或持续耸肩时，颈肩交界处可能感到紧绷。',
    ease:'先暂停加重不适的动作。若疼痛持续、加重，或伴无力、麻木，请就医评估。示意标点不是诊断。',video:'办公室肩颈无声解压流'},
  delt:{tag:'疼痛点示意 / 肩部外侧',name:'三角肌',lead:'常见相关情境',cause:'反复举手过头、提重物或长时间用鼠标时，肩部外侧可能酸胀。',
    ease:'减少过头动作，让手臂在身体两侧自然放松。示意标点不是诊断。',video:'肩胛下肌与前锯肌微负荷激活'},
  obl:{tag:'疼痛点示意 / 腰腹侧面',name:'腹外斜肌',lead:'常见相关情境',cause:'突然扭转身体或久坐歪斜时，腰腹侧面可能牵拉不适。',
    ease:'避免猛力旋转，先做温和的呼吸与核心稳定练习。示意标点不是诊断。',video:'腰突急性期后 · 核心圆筒稳定'},
  pdelt:{tag:'疼痛点示意 / 肩部后侧',name:'三角肌后束',lead:'常见相关情境',cause:'长时间含胸、圆肩，肩部后侧容易被拉长而疲劳。',
    ease:'做开胸动作时保持在舒适范围，配合肩胛后收。示意标点不是诊断。',video:'上交叉综合征纠正 · 开肩开胸'},
  lat:{tag:'疼痛点示意 / 背部两侧',name:'背阔肌',lead:'常见相关情境',cause:'久坐弯腰或单侧提物后，背部两侧可能出现紧绷感。',
    ease:'起身走动，轻柔侧屈伸展。若伴下肢麻木，请就医评估。示意标点不是诊断。',video:'久坐办公室腰背自救'},
  chest:{tag:'疼痛点示意 / 胸廓上段',name:'胸椎上段',lead:'常见相关情境',cause:'长时间伏案、含胸，胸椎上段活动度下降，呼吸也会变浅。',
    ease:'试试胸椎灵活性伸展与肋间呼吸。示意标点不是诊断。',video:'胸椎灵活性伸展与肋间呼吸流'},
  ok:{tag:'身体地图 · 状态良好',name:'力线良好',lead:'绿色标点表示该部位今日状态稳定。',cause:'继续保持当前的训练节奏，注意循序渐进。',
    ease:'可以按今日计划完成训练。',video:'颈肩舒缓跟练'}
};

const COURSES = [
  {t:'颈深屈肌离心强化与姿势重塑',s:'K2 进阶 · 颈椎曲度改善',m:'12分',img:'c5',tag:['g','符合你的病灶阶段'],to:'follow'},
  {t:'胸椎灵活性伸展与肋间呼吸流',s:'K1 基础 · 零关节冲击',m:'15分',img:'c3',tag:['g','昨日已完成80%'],to:'d/course-chest'},
  {t:'肩胛下肌与前锯肌微负荷激活',s:'K1 基础 · 8分钟急救减压',m:'8分',img:'c2',tag:['b','适合睡前松解'],to:'d/course-scap'}
];

const RANK = [
  {t:'【颈椎专项】15分钟深层颈屈肌与肩胛胸壁激活',s:'Lv.1 温和 · 改善颈后酸胀探颈',m:15,img:'r9',tg:[['g','零剪切力'],['g','坐姿可练']],cat:'颈椎与肩胛'},
  {t:'腰椎间盘减压：麦肯基伸展与核心稳固',s:'Lv.1 温和 · 20分钟',m:20,img:'r5',tg:[['g','急性期慎入'],['g','脊柱中立']],cat:'腰椎与核心'},
  {t:'上交叉综合征纠正 · 开肩开胸松解胸小肌',s:'Lv.2 进阶 · 25分钟',m:25,img:'r12',tg:[['g','办公族必备'],['g','纠正圆肩']],cat:'体态纠正'},
  {t:'温和步态对称性纠正与骨盆复位训练',s:'18分钟 · 缓解足底筋膜高张力',m:18,img:'r1',tg:[['b','步态平稳']],cat:'步态与骨盆'},
  {t:'睡前肌骨放松 · 脊柱减压与枕高自测',s:'Lv.1 极简舒缓 · 12分钟',m:12,img:'r4',tg:[['p','床上可练']],cat:'睡眠与放松'},
  {t:'快速止痛：网球松解斜方肌与枕下肌群',s:'Lv.1 温和 · 10分钟',m:10,img:'r7',tg:[['o','急救松解']],cat:'颈肩'},
  {t:'髂腰肌张力释放与骨盆前倾快速回正',s:'Lv.2 进阶 · 16分钟',m:16,img:'r10',tg:[['g','久坐必备']],cat:'骨盆'},
  {t:'极低负荷退行性膝关节周边肌力增强',s:'Lv.1 温和 · 14分钟',m:14,img:'r11',tg:[['b','膝关节友好']],cat:'膝关节'},
  {t:'坐骨神经滑囊舒缓与梨状肌被动拉伸',s:'Lv.1 温和 · 12分钟',m:12,img:'r3',tg:[['g','神经滑动']],cat:'下肢神经'},
  {t:'经典踝泵运动与小腿深层静脉泵血',s:'Lv.1 极简 · 8分钟',m:8,img:'r8',tg:[['p','床上可练']],cat:'下肢循环'},
  {t:'国际麦肯基(McKenzie)力学疗法腰椎处方',s:'Lv.2 进阶 · 20分钟',m:20,img:'r2',tg:[['o','需评估后练']],cat:'腰椎'},
  {t:'布鲁格姿势体能唤醒：齿轮联动纠偏',s:'Lv.1 温和 · 10分钟',m:10,img:'r6',tg:[['g','办公室可用']],cat:'体态纠正'},
  {t:'肩关节撞击与冈上肌/冈下肌低阻激活',s:'Lv.2 进阶 · 15分钟',m:15,img:'r13',tg:[['b','低阻弹力带']],cat:'肩关节'}
];

const HISTORY0 = ['颈椎曲度','上交叉综合征','富贵包矫正','腰突温和减压','坐骨神经牵拉','斜方肌拉伸','膝关节力线','骨盆前倾纠正'];
const DISC = [
  [['颈神经根牵拉减压',1],['枕下肌群松解指南',1],['久坐办公室腰背自救'],['圆肩驼背7天改善'],['膝盖内扣/X型腿纠正'],['骨盆底肌与腹横肌激活'],['肋骨外翻呼吸训练'],['晨起腰僵热身']],
  [['富贵包矫正',1],['腰突温和减压'],['颈椎曲度',1],['上交叉综合征'],['斜方肌拉伸'],['膝关节力线'],['坐骨神经牵拉'],['骨盆前倾纠正']]
];
const KW_CAT = {'颈椎曲度':'颈部与姿势','上交叉综合征':'体态纠正','富贵包矫正':'颈部与姿势','腰突温和减压':'腰椎与核心','坐骨神经牵拉':'下肢神经','斜方肌拉伸':'颈肩','膝关节力线':'膝关节','骨盆前倾纠正':'骨盆'};

const TOOLS = [
  {k:'load',n:'记负荷/体重',c:'#D9F2E6',f:'#15803D',i:'scale',cat:'记录'},
  {k:'water',n:'记饮水补水',c:'#E6F3D4',f:'#4D7C0F',i:'cup',cat:'记录'},
  {k:'gait',n:'步态记录',c:'#CDEFE6',f:'#0F766E',i:'walk',cat:'评估'},
  {k:'diet',n:'抗炎饮食',c:'#F8E7CF',f:'#B45309',i:'food',cat:'记录'},
  {k:'angle',n:'关节测角',c:'#D3EEF5',f:'#0E7490',i:'ruler',cat:'评估'},
  {k:'pain',n:'疼痛打卡',c:'#FDE3E3',f:'#EA580C',i:'calEdit',cat:'康复'}
];
const TOOL_LIST = [
  {n:'记饮水 · 椎间盘组织补水',d:'维持髓核水分与弹性，减缓退变',tag:['y','每日喝水打卡'],c:'#E6F3D4',f:'#4D7C0F',i:'drop',cat:'记录',to:'d/tool-water'},
  {n:'户外步行与步态对称监测',d:'GPS 与传感器追踪触地时间及双足平衡',tag:['c','步态对称分析'],c:'#CDEFE6',f:'#0F766E',i:'hiker',cat:'评估',to:'d/tool-gait'},
  {n:'颈椎前屈/后伸角度测量',d:'利用手机陀螺仪精确评测活动度 ROM',tag:['c','AI视觉测角'],c:'#D3EEF5',f:'#0E7490',i:'phone',cat:'评估',to:'d/tool-angle'},
  {n:'疼痛打卡 · 每日 0-10 分',d:'记录疼痛部位与强度，观察恢复趋势',tag:['o','康复必备'],c:'#FDE3E3',f:'#EA580C',i:'calEdit',cat:'康复',to:'d/tool-pain'},
  {n:'睡眠脊柱力学自测',d:'排查睡眠枕高与床垫对脊柱曲度影响',tag:['b','睡眠隐患'],c:'#E3EAFB',f:'#3B5BDB',i:'moon',cat:'康复',to:'d/tool-sleep'}
];

/* 진한 머리 카드 상세 (피그마 「使用说明」 틀) */
const DC = {
  'ai':{bc:'康复顾问',top:'康复顾问',t:'AI 康复评估',d:'从已有身体地图或跟练示例开始。',
    it:[['身体地图','查看图上的部位标记和说明。'],['动作反馈','在跟练界面查看姿态反馈的示例。'],['评估边界','本原型不会采集摄像数据，也不会生成医学诊断。']],btn:'查看动作反馈示例',to:'follow'},
  'adjust':{bc:'康复日程',top:'康复日程',t:'调整康复日程',d:'先核对今日安排，再决定是否调整。',
    it:[['今日安排','第 3 天 / 共 7 天。'],['计划用时','15 分钟/天，动作顺序可在时间轴查看。'],['调整说明','原型不保存日期或提醒设置。']],btn:'查看今日时间轴',to:'today'},
  'prepare':{bc:'视频跟练',top:'视频跟练',t:'跟练准备',d:'先确认环境和站位，再查看示范。',
    it:[['摄像位置','把手机固定在平稳位置，让头部与双肩完整入镜。'],['光线与空间','面向光源，清理周围障碍。'],['动作评估','此处为原型，摄像头与实时识别尚未接入。']],btn:'查看示范播放页',to:'video'},
  'msg':{bc:'我的',top:'我的',t:'消息通知',d:'在这里集中查看训练提醒和系统消息。',
    it:[['训练提醒','从康复日程查看今日安排。'],['课程动态','可在康复课程库查看示范课程。'],['消息状态','原型未连接消息服务，不会发送通知。']],btn:'查看康复日程',to:'schedule'},
  'member':{bc:'我的',top:'我的',t:'舒骨 · 尊享会员',d:'查看会员入口及当前可浏览的内容。',
    it:[['课程探索','查看课程库的分类与示范。'],['康复计划','从时间轴查看今天的训练安排。'],['续费说明','原型不支持付款或扣费。']],btn:'浏览课程库',to:'course'},
  'wear':{bc:'设备与权限',top:'设备与权限',t:'连接穿戴设备',d:'查看连接前的准备，不会读取设备数据。',
    it:[['检查设备','确保穿戴设备已开机并靠近手机。'],['检查权限','在真实应用中需先允许蓝牙或健康数据授权。'],['连接状态','尚未连接设备；原型不发起授权。']],btn:'返回个人档案',to:'my'},
  'settings':{bc:'我的',top:'我的',t:'个人中心设置',d:'管理入口与账户相关内容。',
    it:[['消息通知','查看训练提醒入口。'],['穿戴设备','查看连接与授权说明。'],['数据记录','查看手动记录入口。']],btn:'返回个人档案',to:'my'},
  'manual':{bc:'个人康复档案',top:'个人康复档案',t:'手动记数据',d:'整理本次要记录的康复数据。',
    it:[['身体测量','记录测量部位、数值、单位及日期。'],['恢复情况','记录睡眠、饮水或当天活动感受。'],['保存状态','原型不会保存或上传健康数据。']],btn:'返回个人档案',to:'my'},
  'course-chest':{bc:'课程详情 · 15 分钟',top:'课程详情 · 15 分钟',t:'胸椎灵活性伸展与肋间呼吸流',d:'查看本节课的练习重点。',
    it:[['开始前','选择能保持稳定坐姿的空间。'],['练习重点','以舒适的幅度活动胸椎，保持自然呼吸。'],['结束后','若动作引发或加重疼痛，暂停练习。']],btn:'返回康复课程库',to:'course'},
  'course-scap':{bc:'课程详情 · 8 分钟',top:'课程详情 · 8 分钟',t:'肩胛下肌与前锯肌微负荷激活',d:'查看本节课的练习重点。',
    it:[['开始前','准备一面可以靠墙的空间。'],['练习重点','肩胛贴墙滑动，动作慢、幅度小。'],['结束后','若肩部出现刺痛，暂停练习。']],btn:'返回康复课程库',to:'course'},
  'course-core':{bc:'课程详情 · 14 天',top:'课程详情 · 14 天',t:'腰突急性期后 · 核心圆筒稳定',d:'查看本路径的练习重点。',
    it:[['开始前','确认已度过急性期，可平躺完成腹式呼吸。'],['练习重点','先激活腹横肌，再练习骨盆中立。'],['结束后','若出现下肢放射痛，暂停并就医评估。']],btn:'返回康复课程库',to:'course'},
  'course-office':{bc:'课程详情 · 10 分钟',top:'课程详情 · 10 分钟',t:'办公室肩颈无声解压流',d:'查看本节课的练习重点。',
    it:[['开始前','坐在椅子前 1/3，双脚踩实地面。'],['练习重点','缓慢转头、沉肩，配合呼气放松。'],['结束后','起身走动 1 分钟再回到工作。']],btn:'返回康复课程库',to:'course'},
  'tool-load':{bc:'康复工具 · 记录',top:'康复工具 · 记录',t:'记录负荷 / 体重',d:'请在相近条件下记录，便于比较趋势。',
    it:[['记录项目','体重 / 训练负荷'],['单位','体重用 kg，训练负荷注明动作和重量。'],['数据状态','暂无记录；原型不会保存健康数据。']],btn:'返回康复工具箱',to:'tools'},
  'tool-water':{bc:'康复工具 · 记录',top:'康复工具 · 记录',t:'记饮水补水',d:'少量多次饮水，帮助椎间盘组织保持水分。',
    it:[['记录项目','每次饮水量（ml）'],['目标','每日 2000 ml，可按体重调整。'],['数据状态','暂无记录；原型不会保存健康数据。']],btn:'返回康复工具箱',to:'tools'},
  'tool-gait':{bc:'康复工具 · 评估',top:'康复工具 · 评估',t:'步态记录',d:'在平坦路面步行，观察左右是否对称。',
    it:[['准备','手机放在固定口袋，步行 3 分钟。'],['观察项目','步频、触地时间、左右差异。'],['数据状态','原型未接入传感器。']],btn:'返回康复工具箱',to:'tools'},
  'tool-diet':{bc:'康复工具 · 记录',top:'康复工具 · 记录',t:'抗炎饮食记录',d:'记录一天的饮食，留意高糖与油炸食物。',
    it:[['记录项目','早餐、午餐、晚餐与加餐'],['参考','多蔬菜、深海鱼，少精制糖。'],['数据状态','暂无记录；原型不会保存健康数据。']],btn:'返回康复工具箱',to:'tools'},
  'tool-angle':{bc:'康复工具 · 评估',top:'康复工具 · 评估',t:'关节测角',d:'在舒适范围内活动，不追求最大角度。',
    it:[['准备','手机贴紧额头或上臂，保持静止 2 秒。'],['测量项目','颈椎前屈 / 后伸、肩关节外展。'],['数据状态','原型未接入陀螺仪。']],btn:'返回康复工具箱',to:'tools'},
  'tool-pain':{bc:'康复工具 · 康复',top:'康复工具 · 康复',t:'疼痛打卡',d:'每天同一时间记录，更容易看出变化。',
    it:[['记录项目','疼痛部位与强度（0-10 分）'],['参考','连续 3 天上升，请暂停训练并评估。'],['数据状态','暂无记录；原型不会保存健康数据。']],btn:'返回康复工具箱',to:'tools'},
  'tool-sleep':{bc:'康复工具 · 康复',top:'康复工具 · 康复',t:'睡眠脊柱力学',d:'检查枕头高度与床垫软硬对脊柱的影响。',
    it:[['侧卧','颈椎与胸椎应大致成一条直线。'],['仰卧','枕头支撑颈部弧度，下巴不前探。'],['数据状态','原型不会保存健康数据。']],btn:'返回康复工具箱',to:'tools'},
  'tool-leg':{bc:'康复工具 · 评估',top:'康复工具 · 评估',t:'腿型与骨盆评估',d:'精准定位 X/O 型腿与骨盆代偿前倾。',
    it:[['准备','穿贴身衣物，正面站立拍照。'],['观察项目','膝间距、踝间距、骨盆高度差。'],['数据状态','原型不会采集或上传照片。']],btn:'返回康复工具箱',to:'tools'}
};

/* 밝은 카드 + 링크 목록 상세 (검색 결과·순위·일정·탐색 틀) */
const LT = {
  'archive-ability':{back:'返回康复档案',to:'my',crumb:'康复档案',t:'身体能力',d:'从关节活动度、步态与动作反馈查看评估示例。',st:'继续浏览',
    links:[['','关节活动度','d/tool-angle'],['','步态记录','d/tool-gait'],['','动作反馈示例','follow']]},
  'archive-all':{back:'返回康复档案',to:'my',crumb:'康复档案',t:'全部数据',d:'按类型查看已记录的康复数据。',st:'继续浏览',
    links:[['','饮水记录','d/tool-water'],['','负荷与体重','d/tool-load'],['','疼痛打卡','d/tool-pain']]},
  'archive-order':{back:'返回康复档案',to:'my',crumb:'康复档案',t:'订单与保障',d:'原型中不产生订单，也不会扣费。',st:'继续浏览',
    links:[['','舒骨 · 尊享会员','d/member'],['','浏览康复课程库','course']]},
  'tb-rehab':{back:'返回工具箱',to:'tools',crumb:'工具箱',t:'康复工具',d:'查看适合日常康复管理的功能。',st:'可用工具',
    links:[['','疼痛打卡','d/tool-pain'],['','睡眠脊柱力学','d/tool-sleep'],['','今日康复计划','today']]},
  'tb-eval':{back:'返回工具箱',to:'tools',crumb:'工具箱',t:'评估工具',d:'用简单测量了解身体当前状态。',st:'可用工具',
    links:[['','关节测角','d/tool-angle'],['','步态记录','d/tool-gait'],['','腿型与骨盆评估','d/tool-leg']]},
  'tb-rec':{back:'返回工具箱',to:'tools',crumb:'工具箱',t:'记录工具',d:'记录饮水、饮食与负荷，观察长期趋势。',st:'可用工具',
    links:[['','记饮水补水','d/tool-water'],['','抗炎饮食','d/tool-diet'],['','记负荷/体重','d/tool-load']]},
  'free':{back:'返回课程探索',to:'course',crumb:'课程探索',t:'免费课',d:'浏览原型中可直接查看的示范内容。',st:'继续浏览',
    links:[['','颈肩舒缓视频示例','video'],['','办公室肩颈无声解压流','d/course-office'],['','胸椎灵活性伸展示例','d/course-chest']]},
  'library':{back:'返回课程探索',to:'course',crumb:'课程探索',t:'动作库',d:'按部位查看常用康复动作。',st:'继续浏览',
    links:[['','颈部 · 深层颈屈肌收缩','follow'],['','胸椎 · 靠墙滑动','d/course-scap'],['','腰椎 · 核心圆筒稳定','d/course-core']]},
  'doctor':{back:'返回课程探索',to:'course',crumb:'课程探索',t:'医生跟练',d:'由康复治疗师示范的跟练课程。',st:'继续浏览',
    links:[['','颈肩舒缓跟练','follow'],['','腰突急性期后 · 核心圆筒稳定','d/course-core']]},
  'path':{back:'返回课程探索',to:'course',crumb:'课程探索',t:'康复路径',d:'按阶段排列的 7 天、14 天康复路径。',st:'继续浏览',
    links:[['','颈椎曲度重塑 · 7天阶梯计划','today'],['','腰突急性期后 · 14天核心稳定','d/course-core']]},
  'all':{back:'返回课程探索',to:'course',crumb:'课程探索',t:'全部课程',d:'按部位与强度浏览全部课程。',st:'继续浏览',
    links:[['颈肩','颈肩舒缓跟练','follow'],['胸椎','胸椎灵活性伸展与肋间呼吸流','d/course-chest'],['腰椎','腰突急性期后 · 核心圆筒稳定','d/course-core'],['办公','办公室肩颈无声解压流','d/course-office']]}
};

const DAYS = [['一',30],['二',1],['今',2],['四',3],['五',4],['六',5],['日',6]];

/* ---------- 상태 ---------- */
const state = {
  slide:0, steps:[true,false], history:[...HISTORY0], disc:0, toolCat:'全部', myTab:0, day:2,
  sView:0, sLayer:0, video:{t:18, playing:true, speed:1, full:false}
};
try { const h = JSON.parse(localStorage.getItem('shugu-hist')); if (Array.isArray(h)) state.history = h; } catch(e) {}
const saveHist = () => { try { localStorage.setItem('shugu-hist', JSON.stringify(state.history)); } catch(e) {} };

/* ---------- 화면 렌더러 ---------- */
const TAB_OF = {plan:0, course:0, tools:0, schedule:1, follow:2, search:3, my:4};
const ROOT = new Set(['plan','course','tools','schedule','follow','search','my']);

function topHead(active, ph){
  return `
  <div class="head">
    <div class="logo"><b>舒骨</b><small>Body Map</small></div>
    <div class="head-r">
      <button class="icon-btn tap" data-go="d/msg" aria-label="消息通知">${ic('bell')}</button>
      <button class="avatar tap" data-go="my" aria-label="我的"><img src="img/avatar.jpg" alt=""></button>
    </div>
  </div>
  <div class="searchrow">
    <button class="search tap" data-go="search">${ic('search')}<span>${ph}</span></button>
    <button class="ai-btn tap" data-go="d/ai" aria-label="AI 康复评估">${ic('video')}AI</button>
  </div>
  <div class="subtabs">
    <button class="${active==='course'?'on':''}" data-go="course" data-fade>课程</button>
    <button class="${active==='plan'?'on':''}" data-go="plan" data-fade>计划</button>
    <button class="${active==='tools'?'on':''}" data-go="tools" data-fade>工具</button>
    <button data-go="d/member">会员专区<span class="badge">限免</span></button>
    ${active==='course'?'<button data-go="lt/doctor">名医专区</button>':''}
    <button class="filter tap" data-sheet="filter">${ic('filter')}筛选</button>
  </div>`;
}

const SLIDES = [
  {view:'正面视图 · 锁骨对称', sk:true, pts:[[155,94,'red','neck'],[155,156,'','ok'],[155,226,'','ok']]},
  {img:'body_front_muscle', pts:[[129,95,'red','trap'],[210,126,'red','delt'],[126,210,'red','obl']]},
  {img:'body_front_chest', pts:[[155,100,'red','chest'],[155,162,'','ok'],[155,232,'','ok']]},
  {img:'body_back_muscle', pts:[[139,119,'red','trap'],[207,122,'red','pdelt'],[127,189,'red','lat']]}
];

const R = {};

R.splash = () => `<section class="screen splash no-tab">
  <div class="b">舒骨<span>BODY MAP</span></div>
  <h1>动得更自在</h1>
  <div class="load"><i></i></div></section>`;

R.plan = () => {
  const s = state.steps;
  return `<section class="screen">
  ${topHead('plan','描述哪里不舒服，如‘久坐右边脖子酸’')}
  <div class="rise">
  <div class="greet">
    <div><h1>上午好，李明 👋</h1><p><i></i>今日肌骨安全指数：82 分 <em>（良好）</em></p></div>
    <div class="seg" role="tablist"><button class="${state.slide<3?'on':''}" data-face="0">正面</button><button class="${state.slide===3?'on':''}" data-face="3">背面</button></div>
  </div>
  <div class="map-card">
    <div class="map-top"><span>${ic('scan')}SPINAL BIO-MAP V2.4</span><span>左右滑动切换视图</span></div>
    <div class="slides" id="slides">
      ${SLIDES.map(sl => `<div class="slide"><div class="slide-in">
        ${sl.sk ? `<img class="sk" src="img/body_skeleton.png" alt="正面骨骼示意"><span class="vlabel"><i></i>${sl.view}</span>` : `<img src="img/${sl.img}.jpg" alt="身体地图">`}
        ${sl.pts.map(p => `<button class="pt ${p[2]} ${sl.sk?'':'ghost'}" style="left:${p[0]}px;top:${p[1]}px" data-pain="${p[3]}" aria-label="${PAIN[p[3]].name}"></button>`).join('')}
      </div></div>`).join('')}
    </div>
    <button class="arrow l tap" data-slide="-1" aria-label="上一个视图">${ic('left')}</button>
    <button class="arrow r tap" data-slide="1" aria-label="下一个视图">${ic('right')}</button>
    <div class="dots">${SLIDES.map((_,i)=>`<button class="${i===state.slide?'on':''}" data-dot="${i}" aria-label="视图 ${i+1}"></button>`).join('')}</div>
    <div class="hint">${ic('hand')}点击任意身体节点查看局部空间病灶与活动度</div>
  </div>
  <div class="card plan">
    <div class="plan-h"><div><h3>${ic('check')}今日专属康复计划</h3><p>基于 C5/C6 颈曲后突与肩颈代偿精准定制</p></div><span class="chip g">第<b>3</b>天 / 共<b>7</b>天</span></div>
    <div class="plan-box">
      <div class="plan-main"><span class="ic">${ic('expand')}</span><div><b>颈椎曲度重塑 · 7天阶梯计划</b><small>难度：Lv.1 低负荷 · 15 分钟/天</small></div></div>
      ${[['深层颈屈肌等长收缩','3 组 × 10 秒 · 零关节剪切力'],['胸椎灵活性伸展与靠墙滑动','2 组 × 12 次 · 矫正颈部代偿探颈']].map((x,i)=>`
      <button class="step tap ${s[i]?'done':''}" data-step="${i}"><span class="n">${i+1}</span><span><b>${x[0]}</b><small>${x[1]}</small></span>${ic(s[i]?'check':'playc','st')}</button>`).join('')}
    </div>
    <div class="plan-f"><span>${ic('shield')}全流程肌电安全预警护航</span><button class="btn-dark tap" data-go="today">开始今日计划${ic('arrowR')}</button></div>
  </div>
  <div class="card rx">
    <div class="rx-h"><span class="ic">${ic('doc')}</span><h3>今日安全处方 · 久坐肩颈释放</h3><span class="chip g">${ic('shield')}低负载安全</span></div>
    <div class="rx-tags"><span class="chip">${ic('timer')}10 分钟</span><span class="chip">${ic('dumbbell')}4 个安全动作</span><span class="chip">${ic('sofa')}零器械 / 办公室可用</span></div>
    <div class="rx-f"><span class="tg">${ic('target')}</span><div style="flex:1"><b>改善 C5/C6 颈前倾</b><small>前屈预期优化 +4°~6°</small></div><button class="btn-dark tap" data-go="follow">开始跟练${ic('arrowR')}</button></div>
  </div>
  </div></section>`;
};

R.course = () => `<section class="screen">
  ${topHead('course','颈椎前倾 / 腰肌劳损 / 骨盆矫正 / 膝关节')}
  <div class="rise">
  <div class="quick">
    ${[['grid','全部课程','lt/all'],['playc','免费课','lt/free'],['radio','医生跟练','lt/doctor',1],['body','动作库','lt/library'],['route','康复路径','lt/path']].map(q=>`
    <button class="tap" data-go="${q[2]}"><span class="qi">${ic(q[0])}</span>${q[1]}${q[3]?'<i class="red-dot"></i>':''}</button>`).join('')}
  </div>
  <div class="sec-t"><h2>从你的常练课开始探索</h2><button class="more" data-go="lt/all">${ic('right')}</button></div>
  ${COURSES.map(c=>`<button class="card lesson tap" data-go="${c.to}">
    <span class="th"><img src="img/${c.img}.jpg" alt=""><span>${c.m}</span></span>
    <span class="bd"><b>${c.t}</b><small>${c.s}</small><span class="row"><span class="chip ${c.tag[0]}">${ic(c.tag[0]==='g'?'check':'timer')}${c.tag[1]}</span><span class="play-s">${ic('play')}</span></span></span>
  </button>`).join('')}
  <div class="sec-t"><div><h2>精选临床康复方案</h2><small>由三甲骨科与运动康复理疗师联合编排</small></div><button class="more" data-go="lt/path">查看全部${ic('right')}</button></div>
  <button class="card hero tap" data-go="d/course-core">
    <span class="pic"><img src="img/c4.jpg" alt=""><span class="tags"><span class="chip">临床认证方案</span><span class="chip g">Lv.1 低负荷安全</span></span>
    <span class="cap"><b>腰突急性期后 · 核心圆筒稳定</b><small>避免腰椎代偿与旋转剪切力，恢复深层腹横肌束支撑</small></span></span>
    <span class="ft"><span>${ic('shield')}14天阶梯周期</span><span>${ic('people')}4.6万人正在康复</span><span class="go">查看路径</span></span>
  </button>
  <button class="card hero tap" data-go="d/course-office">
    <span class="pic"><img src="img/c1.jpg" alt=""><span class="tags"><span class="chip">久坐工位特化</span><span class="chip o">急救松解</span></span>
    <span class="cap"><b>办公室肩颈无声解压流 · 10分钟</b><small>无需换装不触地，即刻缓解斜方肌痉挛与筋膜胀痛</small></span></span>
    <span class="ft"><span>${ic('chair')}座椅辅助训练</span><span>${ic('trend')}改善率 94.2%</span><span class="go">立即加入</span></span>
  </button>
  </div></section>`;

R.tools = () => {
  const cats = [['全部','grid'],['康复工具'],['评估工具'],['记录工具']];
  return `<section class="screen">
  ${topHead('tools','搜索肌骨康复评估、测量与记录工具...')}
  <div class="rise">
  <div class="sec-t"><h2>常用工具</h2></div>
  <div class="tools-grid">${TOOLS.map(t=>`<button class="tap" data-go="d/tool-${t.k==='pain'?'pain':t.k}"><span class="ti" style="background:${t.c};color:${t.f}">${ic(t.i)}</span>${t.n}</button>`).join('')}</div>
  <div class="sec-t"><h2>今日推荐</h2></div>
  <div class="recs">
    <button class="rec tap" data-go="d/tool-sleep" style="background:linear-gradient(160deg,#EEF3FF,#fff)"><span class="ri" style="background:#DCE6FD;color:#3B5BDB">${ic('moon')}</span><b>睡眠脊柱力学</b><div class="num" style="color:#3B5BDB"><b style="display:inline;font-size:12px">100+</b> 人已评估</div><p>排查睡眠枕高与床垫对脊柱曲度影响</p><span class="tg"><span class="chip" style="background:#166534;color:#fff">限免</span><span class="chip">睡眠隐患</span></span></button>
    <button class="rec tap" data-go="d/tool-leg" style="background:linear-gradient(160deg,#FFF3EA,#fff)"><span class="ri" style="background:#FDE3CF;color:#EA580C">${ic('body')}</span><b>腿型与骨盆评估</b><div class="num" style="color:#EA580C"><b style="display:inline;font-size:12px">2.4万</b> 人测试</div><p>精准定位 X/O 型腿与骨盆代偿前倾</p><span class="tg"><span class="chip k">会员</span><span class="chip o">体态矫正</span></span></button>
  </div>
  <div class="sec-t"><h2>找工具</h2></div>
  <div class="fchips" id="toolCats">${cats.map(c=>`<button class="tap ${state.toolCat===c[0]?'on':''}" data-cat="${c[0]}">${c[1]?ic(c[1]):''}${c[0]}</button>`).join('')}</div>
  <div id="toolList">${toolRows()}</div>
  </div></section>`;
};
function toolRows(){
  const want = {'康复工具':'康复','评估工具':'评估','记录工具':'记录'}[state.toolCat];
  const list = TOOL_LIST.filter(t => !want || t.cat===want);
  return list.map(t=>`<div class="card tool-row" style="animation:fadeIn .35s both">
    <span class="ti" style="background:${t.c};color:${t.f}">${ic(t.i)}</span>
    <div class="bd"><b>${t.n}</b><small>${t.d}</small><span class="chip ${t.tag[0]}">${t.tag[1]}</span></div>
    <button class="use tap" data-go="${t.to}">使用</button></div>`).join('');
}

R.schedule = () => {
  const views = ['正面','背面','矢状面'], layers = ['深层骨骼','浅层肌群','后背筋膜'];
  return `<section class="screen">
  <div class="rise">
  <div class="sch-top">
    <button class="pill-btn sq tap" data-go="d/adjust" aria-label="调整日程">${ic('cal')}</button>
    <button class="pill-btn grow tap" data-go="d/ai">${ic('sparkle')}AI 康复顾问</button>
    <span class="pill-btn">${ic('lightning','bolt')}320</span>
    <button class="pill-btn sq tap" data-go="d/wear" aria-label="穿戴设备">${ic('watch')}</button>
    <button class="pill-btn sq tap" data-go="d/settings" aria-label="设置">${ic('gear')}</button>
  </div>
  <div class="rings">
    ${[['抗炎饮食','88分',.88,'#34D399'],['康复达成','92%',.92,'#10B981'],['肌骨睡眠','7.6h',.76,'#818CF8']].map(r=>`
    <div class="ringc"><svg class="ring" viewBox="0 0 36 36"><circle class="bgc" cx="18" cy="18" r="15"/><circle class="fg" cx="18" cy="18" r="15" stroke="${r[3]}" stroke-dasharray="94.2" stroke-dashoffset="94.2" data-p="${r[2]}"/></svg><div><small>${r[0]}</small><b>${r[1]}</b></div></div>`).join('')}
  </div>
  <div class="card ai-card">
    <div class="src"><span class="lg">骨</span>舒骨 AI 专家组 <span class="chip o" style="font-size:10.5px">今日最优先级</span></div>
    <h3>久坐后颈肩酸痛？这套上交叉综合征纠正与深层肌群激活正适合</h3>
    <span class="tag">脊柱减压 · 颈椎C5代偿修复计划 ›</span>
    <div class="stats"><div><small>预计减压消耗</small><b>55</b><em>千卡</em></div><div><small>康复强度</small><b>Lv.1</b><em class="g">温和</em></div><div><small>周期计划</small><b>14</b><em>天</em></div></div>
    <button class="ex tap" data-go="follow"><span class="lv" style="background:#FFEDD5;color:#EA580C">C5</span><span><b>深层颈屈肌离心抗阻训练</b><small>12 分钟 · 改善脖颈前倾与神经压迫</small></span><span class="r" style="color:#4338CA">必做</span></button>
    <button class="ex tap" data-go="d/course-chest"><span class="lv" style="background:#D1FAE5;color:#047857">T4</span><span><b>胸椎旋转松动与胸小肌拉伸</b><small>8 分钟 · 释放含胸圆肩张力</small></span><span class="r" style="color:var(--mute)">辅助</span></button>
    <div class="cta2"><button class="a tap" data-go="today">开始今日日程${ic('arrowR')}</button><button class="b tap" data-go="d/adjust">稍后调整</button></div>
  </div>
  <div class="card topo">
    <div class="topo-h"><div><b>今日肌骨状态拓扑图 <span class="chip c" style="font-size:10px">动态解剖</span></b><small>实时多节段椎骨应力与筋膜张力定位</small></div>
      <div class="seg">${views.map((v,i)=>`<button class="${state.sView===i?'on':''}" data-sview="${i}">${v}</button>`).join('')}</div></div>
    <div class="layers">图层: ${layers.map((v,i)=>`<button class="${state.sLayer===i?'on':''}" data-slayer="${i}">${v}</button>`).join('')}<span class="ok"><i></i>3D已校准</span></div>
    <div class="skel ${['','view-back','view-side'][state.sView]} ${state.sLayer?'layer-'+state.sLayer:''}" id="skel">
      <img src="img/skeleton_map.jpg" alt="今日肌骨状态拓扑图">
      <button class="hs" style="left:50%;top:18%" data-pain="neck" aria-label="颈前倾"></button>
      <button class="hs" style="left:38%;top:26%" data-pain="trap" aria-label="上斜方肌紧张"></button>
      <button class="hs" style="left:50%;top:48%" data-pain="ok" aria-label="腰椎核心已稳定"></button>
      <button class="hs" style="left:57%;top:77%" data-pain="ok" aria-label="膝关节力线良好"></button>
    </div>
    <div class="legend"><span><i style="background:#F43F5E"></i>受压病灶</span><span><i style="background:#F59E0B"></i>筋膜紧张</span><span><i style="background:#10B981"></i>力线良好</span><button class="more" data-pain="neck">详情 ▾</button></div>
    <div class="rxnote"><span class="rxi">Rx</span><div><b>颈椎前倾 (C5/C6)</b><span class="rom">ROM 64° (-16°)</span><p>触诊斜角肌与枕下肌群处于张力痉挛状态，C5/C6 小关节微受压。建议执行「深层颈屈肌离心抗阻」处方激活头长肌与颈长肌。</p></div></div>
  </div>
  <div class="card week">${DAYS.map((d,i)=>`<button class="${state.day===i?'on':''}" data-day="${i}">${d[0]}<b>${d[1]}</b></button>`).join('')}</div>
  <div class="sec-t"><h2 style="font-size:16px">最近常练 · 专项纠正</h2><button class="more" data-go="course">更多${ic('right')}</button></div>
  <button class="card recent tap" data-go="video"><span class="th">${ic('lightning')}15 MIN</span><span><b>深层颈屈肌等长强化进阶</b><small><em>C5减压处方</em> · 15 分钟 · 38 千卡</small></span><span class="pl">${ic('play')}</span></button>
  </div></section>`;
};

R.follow = () => `<section class="screen soft">
  <div class="rise">
  <button class="back-link" data-go="course">${ic('left')}返回康复课程</button>
  <div class="follow-top"><div class="crumb">康复课程 / 视频跟练</div><span class="chip g">界面示例</span></div>
  <h1 class="big-t">颈肩舒缓跟练</h1>
  <p class="sub-t">先看示范，再跟着做。</p>
  <div class="vid" id="miniVid">
    <div class="pic"><img src="img/c5.jpg" alt="颈肩舒缓示范视频"><span class="lab">示范视频</span><button class="bigplay" data-go="video" aria-label="播放">${ic('play')}</button></div>
    <div class="bar"><span>00:18</span><span class="tr"><i style="width:22%"></i></span><span>01:20</span></div>
  </div>
  <div class="eval-h"><h3>动作评估</h3><span class="chip">反馈示例</span></div>
  <div class="eval">
    <div class="cam"><span class="lab">跟做预览</span>
      <svg viewBox="0 0 136 156"><g stroke="#94A3B8" stroke-width="1.5" fill="none"><path d="M18 38v-10h10M118 38v-10h-10M18 130v10h10M118 130v10h-10"/></g>
      <path d="M50 150c0-26 8-46 18-52 10 6 18 26 18 52z" fill="#2E5B4E"/><circle cx="68" cy="64" r="13" fill="#2E5B4E"/>
      <path d="M40 112 68 96 98 112" stroke="#86EFAC" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M68 96 62 76" stroke="#FB923C" stroke-width="3" stroke-linecap="round"/>
      <circle cx="68" cy="96" r="4" fill="#86EFAC"/><circle cx="40" cy="112" r="4" fill="#86EFAC"/><circle cx="98" cy="112" r="4" fill="#86EFAC"/><circle cx="62" cy="76" r="4" fill="#FB923C"/>
      <path d="M22 104h92" stroke="#86EFAC" stroke-dasharray="3 4" opacity=".6"/></svg>
      <i class="scan"></i></div>
    <div class="fb"><span class="chip">需微调</span><b>肩线平稳</b><h4>侧倾幅度偏大</h4><p>减小侧倾幅度，肩膀放松，不要耸肩。</p></div>
  </div>
  <div class="tipbox"><b>跟做提示</b><p>让头部和双肩进入画面。若疼痛加重，请暂停。</p></div>
  <div class="bottom-cta"><button class="btn-dark btn-block tap" data-go="d/prepare">开始跟练</button></div>
  <p class="foot-note">示例反馈不作诊断；视频与摄像评估未接入。</p>
  </div></section>`;

const CHAPS = [[0,'准备姿势','坐稳，双肩自然下沉。'],[18,'动作示范','观察头部侧倾时的肩线。'],[55,'回正与放松','慢慢回到中间，放松肩颈。']];
const DUR = 80;
const spdLabel = s => (s % 1 ? String(s) : s.toFixed(1)) + '×';
const fmt = s => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`;
R.video = () => { const v = state.video; return `<section class="screen dark no-tab">
  <div class="rise">
  <div class="dk-top"><button class="bk" data-back>${ic('left')}返回跟练</button><span class="chip">播放界面示例</span></div>
  <div class="crumb" style="padding-top:12px">康复课程 / 动作示范</div>
  <h1 class="big-t">颈肩舒缓跟练</h1>
  <p class="sub-t">观察肩线和头部位置，再在舒适范围内跟做。</p>
  <div class="player ${v.playing?'playing':''} ${v.full?'full':''}" id="player">
    <div class="pic"><img src="img/c5.jpg" alt="动作示范"><span class="lab">动作示范</span></div>
    <div class="bar"><span id="vCur">${fmt(v.t)}</span><span class="tr" id="vTrack"><i id="vFill" style="width:${v.t/DUR*100}%"></i></span><span>${fmt(DUR)}</span></div>
    <div class="ctrls">
      <button class="spd" id="vSpd">${spdLabel(v.speed)}</button>
      <div class="mid"><button id="vBack" aria-label="后退 10 秒">${ic('back10')}</button><button class="pp" id="vPP" aria-label="播放或暂停">${ic(v.playing?'pause':'play')}</button><button id="vFwd" aria-label="前进 10 秒">${ic('fwd10')}</button></div>
      <button class="fs" id="vFull" aria-label="大画面">${ic('full')}</button>
    </div>
  </div>
  <div class="chap-h"><h3>视频章节</h3><small>共 3 段</small></div>
  <div id="chaps">${CHAPS.map((c,i)=>`<button class="chap" data-chap="${c[0]}"><span class="t">${fmt(c[0])}</span><span><b>${c[1]}</b><small>${c[2]}</small></span><span class="cur">当前章节</span></button>`).join('')}</div>
  <p class="foot-note" style="margin-top:16px">播放控件与进度为示例，视频尚未接入。</p>
  </div></section>`; };

R.today = () => `<section class="screen soft no-tab">
  <div class="rise">
  <button class="back-link" data-back style="color:#15803D;font-weight:700">${ic('left')}返回身体地图</button>
  <h1 class="big-t">今日训练时间轴</h1>
  <p class="sub-t">按顺序完成动作，组间可按需休息。</p>
  <div class="tl-card"><div class="r"><span class="chip">第 3 天 / 共 7 天</span><span>Lv.1 低负荷</span></div><b>颈椎曲度重塑 · 7天阶梯计划</b><div class="m">15<small>分钟 / 天</small></div></div>
  <div class="tl-h"><h3>训练顺序</h3><small>从开始计时 · 建议分段</small></div>
  <div class="tl" id="tl">${[['00:00','约 3 分钟','准备与热身','先调整坐姿，放松肩颈。'],['03:00','动作 1','深层颈屈肌等长收缩','3 组 × 10 秒'],['07:00','动作 2','胸椎灵活性伸展与靠墙滑动','2 组 × 12 次'],['12:00','约 3 分钟','放松与结束','放慢呼吸，留意训练后的感受。']].map((r,i)=>`
    <div class="tl-row ${i===0?'on':''}" data-tl="${i}"><span class="tm">${r[0]}</span><span class="nd"></span><button class="bx tap" data-tlb="${i}"><small>${r[1]}</small><b>${r[2]}</b><p>${r[3]}</p></button></div>`).join('')}</div>
  <div class="tipbox" style="margin:14px 24px 0"><b>训练提醒</b><p>按舒适范围活动；如果疼痛加重，请停止训练。</p></div>
  <div class="bottom-cta" style="padding:16px 24px 0"><button class="btn-dark btn-block tap" data-go="follow">进入视频跟练</button></div>
  </div></section>`;

R.search = () => `<section class="screen no-tab">
  <div class="s-head"><label class="s-input">${ic('search')}<input id="sInput" type="search" placeholder="颈椎压迫 / 坐骨神经 / 骨盆前倾" autocomplete="off" enterkeyhint="search"></label><button class="cancel" data-back>取消</button></div>
  <div id="sBody">${searchBody()}</div></section>`;
function searchBody(q=''){
  if (q) {
    const hits = RANK.map((r,i)=>[r,i]).filter(([r]) => r.t.includes(q) || r.s.includes(q) || r.cat.includes(q));
    return `<div class="s-sec">搜索结果<small style="font-weight:400;color:var(--mute);font-size:12px">${hits.length} 条</small></div>
      ${hits.length ? hits.map(([r,i])=>rankRow(r,i)).join('') : `<div class="noresult">没有找到"${esc(q)}"相关内容<br>换个关键词试试，或按回车查看关键词页面。</div>`}`;
  }
  const d = DISC[state.disc];
  return `<div class="s-sec">搜索记录<button data-clear aria-label="清空搜索记录">${ic('trash')}</button></div>
    ${state.history.length ? `<div class="hist">${state.history.map(h=>`<button class="tap" data-kw="${esc(h)}">${esc(h)}</button>`).join('')}</div>` : '<p class="hist-empty">搜索记录已清空</p>'}
    <div class="s-sec">搜索发现<button data-refresh aria-label="换一批">${ic('refresh')}</button></div>
    <div class="disc">${d.map(x=>`<button data-kw="${x[0]}">${x[0]}${x[1]?'<span class="hot">热</span>':''}</button>`).join('')}</div>
    <div class="rank-h"><i>★</i>康复热门总榜</div>
    ${RANK.slice(0,5).map((r,i)=>rankRow(r,i)).join('')}`;
}
function rankRow(r,i){
  return `<button class="rank" data-go="rank/${i}"><span class="no ${i<3?'t'+(i+1):''}">${i+1}</span><span class="th"><img src="img/${r.img}.jpg" alt=""><span>${r.m}分</span></span>
    <span><b>${r.t}</b><small>${r.s}</small><span class="tg">${r.tg.map(t=>`<span class="chip ${t[0]}">${t[1]}</span>`).join('')}</span></span></button>`;
}

R.my = () => { const t = state.myTab; return `<section class="screen">
  <div class="my-top"><button class="icon-btn tap" data-go="d/settings" aria-label="设置">${ic('menu')}</button>
    <div class="rr"><button class="icon-btn tap" data-go="d/wear" aria-label="穿戴设备">${ic('watch')}</button><button class="icon-btn tap" data-go="d/ai" aria-label="扫描">${ic('scan')}</button><button class="icon-btn tap badge-n" data-go="d/msg" aria-label="消息">${ic('inbox')}<em>78</em></button></div></div>
  <div class="rise">
  <button class="prof tap" data-go="d/settings"><span class="pa">${ic('user')}</span><span><b>新辰大海顾</b><span class="tag">术后康复期</span><small>关注 1 ｜ 粉丝 0 ｜ 康复打卡 0</small></span>${ic('right','chev')}</button>
  <div class="lv-row"><span>舒骨 Lv.6 <b>新升级</b></span><span>🏅 52 <b>颈腰周挑战</b></span><span>⚡累计康复 <b style="color:var(--ink);font-weight:700">60 天</b></span></div>
  <button class="vip tap" data-go="d/member"><span class="t">★ 舒骨 · 尊享会员<span>立即续费 ›</span></span><span class="d"><span>久坐舒緩 · 全身力线重塑计划<small>再练下去衣袖都要崩开了 👍</small></span><span>测测你的骨盆与体态 🔥<small>XO型腿等问题 | 一键筛查</small></span></span></button>
  <div class="card my-quick">${[['lightning','我的处方课程','course'],['trophy','我的康复活动','schedule'],['bowl','我的抗炎饮食','d/tool-diet'],['wallet','订单与保障','lt/archive-order']].map(q=>`<button class="tap" data-go="${q[2]}"><span class="qi">${ic(q[0])}</span>${q[1]}</button>`).join('')}</div>
  <div class="my-tabs">${['今日概览','身体能力','全部数据'].map((x,i)=>`<button class="${t===i?'on':''}" data-mytab="${i}">${x}${i===2?'<span class="new">待上传</span>':''}</button>`).join('')}</div>
  <div id="myBody">${myBody()}</div>
  </div>
  </section>`; };
function myBody(){
  if (state.myTab===1) return `<div class="card metric" style="animation:fadeIn .35s both"><div class="h">${ic('ruler2')}关节活动度 · 颈椎前屈</div><div class="v">64° <small>目标 80°</small></div>
      <div class="ex" style="border:0;padding:0"><span style="flex:1;height:8px;border-radius:4px;background:#EEF2F7;position:relative;overflow:hidden"><i style="position:absolute;inset:0 20% 0 0;background:linear-gradient(90deg,#34D399,#10B981);border-radius:4px"></i></span></div>
      <button class="get tap" style="margin-top:14px" data-go="lt/archive-ability">查看身体能力</button></div>
    <div class="card metric" style="animation:fadeIn .35s .05s both"><div class="h">${ic('walk')}步态对称</div><div class="v">92% <small>左右差异 8%</small></div><button class="get tap" data-go="d/tool-gait">去评估</button></div>`;
  if (state.myTab===2) return `<div class="card metric" style="animation:fadeIn .35s both"><div class="h">${ic('layers')}全部数据</div><div class="empty"><span class="pen" style="background:#EEF3FC;color:#3B5BDB">${ic('inbox')}</span>还没有上传的数据</div><button class="get tap" data-go="lt/archive-all">按类型查看</button></div>`;
  return `<div class="card tri">${[['饮食','#22C55E',.3,'pin'],['训练','#10B981',.45,'lightning'],['睡眠','#8B5CF6',.2,'moon']].map(r=>`
      <button class="tap" data-go="${r[0]==='饮食'?'d/tool-diet':r[0]==='训练'?'today':'d/tool-sleep'}"><span class="rg"><svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="26" fill="none" stroke="#E5E7EB" stroke-width="5"/><circle class="fg" cx="31" cy="31" r="26" fill="none" stroke="${r[1]}" stroke-width="5" stroke-linecap="round" stroke-dasharray="163.4" stroke-dashoffset="163.4" data-p="${r[2]}" style="transform:rotate(-90deg);transform-origin:50% 50%;transition:stroke-dashoffset 1.2s cubic-bezier(.22,.8,.24,1)"/></svg><span>--</span><i style="background:${r[1]}">${ic(r[3])}</i></span><p>${r[0]} ›</p></button>`).join('')}</div>
    <div class="insight"><div class="h">${ic('sparkle')}AI 康复洞察</div><h4>完成今天的饮食、训练和睡眠记录，获取详细的行为解析！</h4>
      <div class="ins-row"><span class="ii" style="color:#EF4444">${ic('heart')}</span><span><b>允许访问 Apple 健康</b><small>读取数据是更准确评估的基础</small></span><button data-go="d/wear">+ 授权</button></div>
      <div class="ins-row"><span class="ii" style="background:#EEF0FD;color:#6366F1">${ic('moon')}</span><span><b>睡眠 · 脊柱减压恢复</b><small>充足仰卧助椎间盘减压</small></span><button data-go="d/tool-sleep">+ 记录</button></div></div>
    <div class="card metric"><div class="h">${ic('ruler2')}臀围 / 骨盆外径</div><div class="v">-- / -- <small>厘米</small></div><div class="empty"><span class="pen" style="background:#FFF1E6;color:#F97316">${ic('pen')}</span>请手动记录</div><button class="get tap" data-go="d/manual">获取</button></div>
    <div class="card metric"><div class="h">${ic('cup')}饮水 · 椎间盘补水</div><div class="v">0 <small>/ 2000 毫升</small></div><div class="empty"><span class="pen" style="background:#E8F0FE;color:#3B5BDB">${ic('pen')}</span>请手动记录</div><button class="get tap" data-go="d/tool-water">获取</button></div>`;
}

R.d = key => { const d = DC[key]; if (!d) return R.plan(); return `<section class="screen soft no-tab">
  <div class="rise">
  <div class="dc-top"><button class="bk tap" data-back>‹ 返回</button><span class="bc">${d.bc}</span></div>
  <div class="dc-hero"><small>${d.top}</small><h1>${d.t}</h1><p>${d.d}</p></div>
  <h2 class="dc-st">使用说明</h2>
  ${d.it.map((x,i)=>`<div class="dc-item"><span class="no">0${i+1}</span><div><b>${x[0]}</b><p>${x[1]}</p></div></div>`).join('')}
  <div class="dc-btn"><button class="tap" data-go="${d.to}">${d.btn}</button></div>
  </div></section>`; };

R.lt = key => { const d = LT[key]; if (!d) return R.plan(); return ltPage(d); };
function ltPage(d){ return `<section class="screen no-tab">
  <div class="rise">
  <button class="back-link" data-back>${ic('left')}${d.back}</button>
  <div class="lt-card"><small>${d.crumb}</small><h1>${d.t}</h1><p>${d.d}</p></div>
  <h2 class="lt-st">${d.st}</h2>
  ${d.links.map((l,i)=>`<button class="lt-link tap" data-go="${l[2]}">${l[0]?`<small>${l[0]}</small>`:''}<b>${l[1]} ›</b></button>`).join('')}
  </div></section>`; }

R.kw = kw => ltPage({back:'返回搜索',crumb:`康复搜索 / ${KW_CAT[kw]||'关键词'}`,t:kw,d:'以下是这个关键词在原型中可浏览的相关内容。',st:'相关内容',
  links:[['01 / 查看内容','颈肩舒缓跟练','follow'],['02 / 查看内容','今日颈椎训练计划','today']]});
R.rank = i => { const r = RANK[+i] || RANK[0]; return ltPage({back:'返回搜索榜单',crumb:`榜单第 ${+i+1} 名 / ${r.cat}`,t:r.t,d:`榜单标注时长 · ${r.m}分`,st:'在原型中继续浏览',
  links:[['相关内容 / 非本条目的完整课程','颈肩舒缓跟练','follow'],['','浏览康复课程库','course']]}); };
R.day = i => { const d = DAYS[+i] || DAYS[0]; return ltPage({back:'返回康复日程',crumb:'康复日程',t:`周${d[0]==='今'?'三':d[0]} · ${d[1]} 日`,d:'这个日期暂无可展示的训练记录。你可以回到周视图，或查看今日计划。',st:'继续浏览',
  links:[['','查看今日计划','today'],['','回到周视图','schedule']]}); };

/* ---------- 라우터 ---------- */
const vp = $('#viewport'), tabbar = $('#tabbar'), statusbar = $('.statusbar');
let cur = null, stack = [], lastDir = 'fade', booted = false;

function parse(h){
  const [name, ...rest] = (h || 'splash').split('/');
  return {name, arg: decodeURIComponent(rest.join('/'))};
}
function render(route){
  const {name, arg} = parse(route);
  const fn = R[name];
  return fn ? fn(arg) : R.plan();
}
function show(route, dir){
  const html = render(route);
  const tmp = document.createElement('div'); tmp.innerHTML = html.trim();
  const next = tmp.firstElementChild;
  const prev = cur;
  vp.appendChild(next);
  if (prev) {
    const enter = {push:'enter-push', pop:'enter-pop', fade:'enter-fade'}[dir];
    const leave = {push:'leave-push', pop:'leave-pop', fade:'leave-fade'}[dir];
    next.classList.add(enter); prev.classList.add(leave);
    if (dir==='pop') { next.style.zIndex = 1; prev.style.zIndex = 2; }
    setTimeout(() => { prev.remove(); next.classList.remove(enter); next.style.zIndex=''; }, dir==='fade'?300:430);
  }
  cur = next;
  const {name} = parse(route);
  tabbar.classList.toggle('hide', !ROOT.has(name));
  statusbar.classList.toggle('light', name==='video');
  drawTabs(TAB_OF[name]);
  mount(name, next);
}
function go(route, opt={}){
  if (!route) return;
  const fade = opt.fade || ROOT.has(parse(route).name) && ROOT.has(parse(location.hash.slice(1)).name);
  lastDir = fade ? 'fade' : 'push';
  if (ROOT.has(parse(route).name)) stack = [];
  else stack.push(location.hash.slice(1));
  if (location.hash.slice(1) === route) show(route, lastDir); else location.hash = route;
}
function back(){
  lastDir = 'pop';
  const prev = stack.pop();
  if (prev) location.hash = prev; else location.hash = 'plan';
}
window.addEventListener('hashchange', () => {
  const r = location.hash.slice(1) || 'plan';
  show(r, lastDir); lastDir = 'push';
  if (r !== 'splash' && !booted) booted = true;
});

/* 탭바 */
const TABS = [['book','课程','plan'],['cal','日程','schedule'],['run','运动','follow'],['compass','发现','search'],['user','我的','my']];
function drawTabs(on){
  tabbar.innerHTML = TABS.map((t,i)=>`<button class="${i===on?'on':''}" data-go="${t[2]}" data-fade aria-label="${t[1]}">${ic(t[0])}${t[1]}${i===4?'<i class="dot"></i>':''}</button>`).join('');
}

/* ---------- 화면별 동작 ---------- */
let timer = null;
function mount(name, el){
  clearInterval(timer); timer = null;
  const oldFab = $('#fab'); if (oldFab) oldFab.remove();
  if (name==='my') $('#device').insertAdjacentHTML('beforeend', `<button class="fab tap" id="fab" data-go="d/manual" aria-label="手动记数据">${ic('plus')}记数据</button>`);
  if (name==='splash') setTimeout(() => { lastDir='fade'; location.replace('#plan'); }, 1800);
  if (name==='plan') mountPlan(el);
  if (name==='schedule' || name==='my') setTimeout(() => $$('.fg[data-p]', el).forEach(c => {
    const len = parseFloat(c.getAttribute('stroke-dasharray')); c.style.strokeDashoffset = len * (1 - parseFloat(c.dataset.p));
  }), 120);
  if (name==='video') mountVideo(el);
  if (name==='today') mountToday(el);
  if (name==='search') mountSearch(el);
}
function mountPlan(el){
  const sl = $('#slides', el);
  requestAnimationFrame(() => { sl.scrollLeft = state.slide * sl.clientWidth; });
  let t;
  sl.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => {
    const i = Math.round(sl.scrollLeft / sl.clientWidth);
    if (i !== state.slide) { state.slide = i; syncSlide(el); }
  }, 80); }, {passive:true});
}
function syncSlide(el){
  $$('.dots button', el).forEach((b,i) => b.classList.toggle('on', i===state.slide));
  $$('[data-face]', el).forEach(b => b.classList.toggle('on', state.slide===3 ? b.dataset.face==='3' : b.dataset.face==='0'));
}
function toSlide(i){
  const sl = $('#slides', cur); if (!sl) return;
  state.slide = (i + SLIDES.length) % SLIDES.length;
  sl.scrollTo({left: state.slide * sl.clientWidth, behavior:'smooth'});
  syncSlide(cur);
}
function mountVideo(el){
  const v = state.video;
  const upd = () => {
    $('#vCur', el).textContent = fmt(v.t);
    $('#vFill', el).style.width = (v.t/DUR*100) + '%';
    const ci = CHAPS.reduce((a,c,i) => v.t >= c[0] ? i : a, 0);
    $$('.chap', el).forEach((c,i) => c.classList.toggle('on', i===ci));
  };
  const tick = () => { if (!v.playing) return; v.t += .25 * v.speed; if (v.t >= DUR) { v.t = DUR; setPlay(false); toast('本段示范已播放完毕'); } upd(); };
  const setPlay = p => { v.playing = p; $('#player', el).classList.toggle('playing', p); $('#vPP', el).innerHTML = ic(p?'pause':'play'); };
  timer = setInterval(tick, 250);
  $('#vPP', el).onclick = () => { if (v.t >= DUR) v.t = 0; setPlay(!v.playing); };
  $('#vBack', el).onclick = () => { v.t = Math.max(0, v.t-10); upd(); };
  $('#vFwd', el).onclick = () => { v.t = Math.min(DUR, v.t+10); upd(); };
  $('#vSpd', el).onclick = e => { const s=[1,1.25,1.5,2,.75]; v.speed = s[(s.indexOf(v.speed)+1)%s.length]; e.currentTarget.textContent = spdLabel(v.speed); toast('播放速度 ' + spdLabel(v.speed)); };
  $('#vFull', el).onclick = () => { v.full = !v.full; $('#player', el).classList.toggle('full', v.full); };
  $('#vTrack', el).onclick = e => { const r = e.currentTarget.getBoundingClientRect(); v.t = Math.max(0, Math.min(DUR, (e.clientX - r.left) / r.width * DUR)); upd(); };
  $$('.chap', el).forEach(c => c.onclick = () => { v.t = +c.dataset.chap; setPlay(true); upd(); });
  upd();
}
function mountToday(el){
  $$('[data-tlb]', el).forEach(b => b.onclick = () => {
    const i = +b.dataset.tlb;
    $$('.tl-row', el).forEach((r,j) => { r.classList.toggle('on', j===i); r.classList.toggle('done', j<i); });
    if (i===3) toast('今日训练已完成，记得记录感受');
  });
}
function mountSearch(el){
  const inp = $('#sInput', el), body = $('#sBody', el);
  setTimeout(() => inp.focus({preventScroll:true}), 450);
  inp.addEventListener('input', () => { body.innerHTML = searchBody(inp.value.trim()); });
  inp.addEventListener('keydown', e => { if (e.key==='Enter' && inp.value.trim()) { addHist(inp.value.trim()); go('kw/' + encodeURIComponent(inp.value.trim())); } });
}
function addHist(k){ state.history = [k, ...state.history.filter(x => x!==k)].slice(0,10); saveHist(); }

/* ---------- 시트·토스트 ---------- */
const layer = $('#sheetLayer'), sheet = $('#sheet');
function openSheet(html){
  sheet.innerHTML = `<button class="x tap" data-close aria-label="关闭">${ic('x')}</button>` + html;
  layer.hidden = false; layer.classList.remove('out'); sheet.classList.remove('out');
}
function closeSheet(){
  if (layer.hidden) return;
  layer.classList.add('out'); sheet.classList.add('out');
  setTimeout(() => { layer.hidden = true; }, 280);
}
function painSheet(k){
  const p = PAIN[k] || PAIN.neck;
  openSheet(`<span class="pain-tag"><i></i>${p.tag}</span><h2>${p.name}</h2>
    ${k==='neck' ? `<p>${p.lead}</p><h4>可能原因</h4><p>${p.cause}</p><h4>怎么缓解</h4><p>${p.ease}</p>` : `<h4>${p.lead}</h4><p>${p.cause}</p><p style="margin-top:8px">${p.ease}</p>`}
    <button class="vcard tap" data-go="${k==='neck'||k==='trap'?'video':'follow'}" data-close-after><span class="vt"><img src="img/c5.jpg" alt=""><i>${ic('play')}</i></span><span><b>${p.video}</b><small>轻柔活动与注意事项</small><small style="color:var(--mute)">查看播放页示例</small></span></button>
    ${p.doctor ? `<div class="warn"><b>何时就医</b><p>${p.doctor}</p></div>` : ''}
    <button class="sbtn ${k==='neck'?'':'g'} tap" data-close>${k==='neck'?'返回身体地图':'关闭详情'}</button>`);
}
function filterSheet(){
  openSheet(`<h2 style="margin-top:0">按分类浏览</h2><p>选择一个分类，查看对应内容。</p>
    ${[['课程','浏览康复课程与动作库','course'],['计划','查看今日训练顺序','today'],['工具','打开评估与记录工具','tools']].map(o=>`<button class="opt tap" data-go="${o[2]}" data-close-after><span><b>${o[0]}</b><small>${o[1]}</small></span>${ic('right')}</button>`).join('')}
    <button class="sbtn tap" data-close>关闭筛选</button>`);
}
let tt;
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 1800); }

/* ---------- 클릭 위임 ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('button, [data-go]');
  if (!el) return;
  const d = el.dataset;
  if ('closeAfter' in d) closeSheet();
  if ('close' in d) { closeSheet(); return; }
  if (d.go) { go(d.go, {fade: 'fade' in d}); return; }
  if ('back' in d) { back(); return; }
  if (d.pain) { painSheet(d.pain); return; }
  if (d.sheet === 'filter') { filterSheet(); return; }
  if (d.slide) { toSlide(state.slide + (+d.slide)); return; }
  if (d.dot) { toSlide(+d.dot); return; }
  if (d.face) { toSlide(+d.face); return; }
  if (d.step) {
    const i = +d.step; state.steps[i] = !state.steps[i];
    el.classList.toggle('done', state.steps[i]); el.querySelector('.st').outerHTML = ic(state.steps[i]?'check':'playc','st');
    toast(state.steps[i] ? '已完成，做得好！' : '已标记为未完成'); return;
  }
  if (d.cat) {
    state.toolCat = d.cat;
    $$('#toolCats button').forEach(b => b.classList.toggle('on', b.dataset.cat===d.cat));
    $('#toolList').innerHTML = toolRows(); return;
  }
  if (d.day) {
    const i = +d.day; state.day = i;
    $$('.week button').forEach((b,j) => b.classList.toggle('on', j===i));
    if (i !== 2) setTimeout(() => go('day/' + i), 260); return;
  }
  if (d.sview) { state.sView = +d.sview; $$('[data-sview]').forEach(b => b.classList.toggle('on', b===el)); $('#skel').className = `skel ${['','view-back','view-side'][state.sView]} ${state.sLayer?'layer-'+state.sLayer:''}`; return; }
  if (d.slayer) { state.sLayer = +d.slayer; $$('[data-slayer]').forEach(b => b.classList.toggle('on', b===el)); $('#skel').className = `skel ${['','view-back','view-side'][state.sView]} ${state.sLayer?'layer-'+state.sLayer:''}`; return; }
  if (d.mytab) {
    state.myTab = +d.mytab; $$('[data-mytab]').forEach(b => b.classList.toggle('on', b===el));
    const mb = $('#myBody'); mb.innerHTML = myBody();
    setTimeout(() => $$('.fg[data-p]', mb).forEach(c => { const len = parseFloat(c.getAttribute('stroke-dasharray')); c.style.strokeDashoffset = len*(1-parseFloat(c.dataset.p)); }), 60);
    return;
  }
  if (d.kw) { addHist(d.kw); go('kw/' + encodeURIComponent(d.kw)); return; }
  if ('clear' in d) { state.history = []; saveHist(); $('#sBody').innerHTML = searchBody(); toast('搜索记录已清空'); return; }
  if ('refresh' in d) { state.disc = (state.disc+1) % DISC.length; el.classList.remove('spin'); void el.offsetWidth; el.classList.add('spin'); $('.disc').outerHTML = `<div class="disc">${DISC[state.disc].map(x=>`<button data-kw="${x[0]}">${x[0]}${x[1]?'<span class="hot">热</span>':''}</button>`).join('')}</div>`; return; }
});
document.addEventListener('keydown', e => {
  if (e.key==='Escape') closeSheet();
  if (cur && parse(location.hash.slice(1)).name==='plan' && !e.target.closest('input')) {
    if (e.key==='ArrowLeft') toSlide(state.slide-1);
    if (e.key==='ArrowRight') toSlide(state.slide+1);
  }
});

/* ---------- 시작 ---------- */
const start = location.hash.slice(1);
if (start && start !== 'splash') { booted = true; show(start, 'fade'); }
else show('splash', 'fade');
})();
