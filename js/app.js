const pages={
home:{title:'让绿色成为生活的底色',sub:'自然不是取之不尽的仓库，而是我们共同的家。一次选择、一个习惯，都能让地球多一分生机。',icon:'🌍'},
forest:{title:'守护森林，守护绿色呼吸',sub:'森林调节气候、涵养水源，也是无数生命共同的家园。',icon:'🌲'},ocean:{title:'还海洋一片蔚蓝',sub:'减少塑料污染，保护珊瑚礁和海洋生物，从陆地上的每个选择开始。',icon:'🌊'},climate:{title:'应对气候变化',sub:'低碳生活不是口号，而是交通、饮食和消费中的日常行动。',icon:'🌤️'},water:{title:'珍惜每一滴水',sub:'淡水资源有限，节约用水就是守护生命的源泉。',icon:'💧'},energy:{title:'节约能源，点亮未来',sub:'提高能源效率，选择清洁能源，为地球减轻负担。',icon:'☀️'},waste:{title:'垃圾分类，让资源重生',sub:'正确分类、减少废弃，让垃圾回到合适的循环中。',icon:'♻️'},plastic:{title:'向一次性塑料说不',sub:'自带水杯、购物袋和餐具，小改变能减少大量塑料废物。',icon:'🛍️'},wildlife:{title:'与野生动物共享家园',sub:'拒绝非法野生动物制品，尊重每一种生命的生存空间。',icon:'🐼'},biodiversity:{title:'保护生物多样性',sub:'丰富的物种与健康的生态系统，是人类生存与发展的基础。',icon:'🦋'},transport:{title:'绿色出行，轻装上路',sub:'步行、骑行和公共交通，让城市更安静、空气更清新。',icon:'🚲'},food:{title:'选择可持续饮食',sub:'珍惜粮食、选择当季本地食材，减少餐桌上的生态足迹。',icon:'🥗'},campus:{title:'共建绿色校园',sub:'从教室、食堂到宿舍，把环保变成校园里的共同习惯。',icon:'🏫'},homegreen:{title:'打造低碳家庭',sub:'节水节电、减少浪费，让家成为绿色生活的起点。',icon:'🏡'},air:{title:'守护清新空气',sub:'减少污染排放、增加绿色空间，让每一次呼吸都更安心。',icon:'🍃'},soil:{title:'保护脚下的土壤',sub:'健康土壤孕育食物、储存碳，也维系着陆地生态系统。',icon:'🌱'},river:{title:'守护河流与湿地',sub:'河流连接山川与海洋，湿地为生命提供重要栖息地。',icon:'🦆'},action:{title:'21天绿色行动',sub:'每天完成一件小事，让环保从想法变成稳定的生活习惯。',icon:'✅'},knowledge:{title:'环保知识小课堂',sub:'了解环境问题背后的原因，才能做出更明智的选择。',icon:'📚'},about:{title:'关于绿色地球',sub:'这是一个以“保护自然环境”为主题的学生网站，倡导人人参与环保。',icon:'🤝'}};
const links=[['index.html','首页'],['forest.html','森林'],['ocean.html','海洋'],['climate.html','气候'],['action.html','绿色行动'],['knowledge.html','知识问答'],['cleanup.html','清扫活动']];
const cards=[['forest.html','🌲','森林保护','减少纸张浪费，支持可持续林业。'],['ocean.html','🌊','海洋守护','拒绝塑料污染，保护蓝色家园。'],['water.html','💧','节约用水','关紧水龙头，循环利用水资源。'],['waste.html','♻️','垃圾分类','分类投放，让废弃物获得新生。'],['wildlife.html','🐼','野生动物','拒绝伤害和非法野生动物制品。'],['transport.html','🚲','绿色出行','更多步行骑行，减少碳排放。']];
function nav(page){return `<div class="topbar">保护自然环境 · 从今天的一件小事开始</div><header class="header"><div class="container nav"><a class="brand" href="index.html"><span class="brand-mark"><span>叶</span></span>绿色地球</a><nav class="navlinks" id="navlinks">${links.map(x=>`<a class="${location.pathname.endsWith(x[0])?'active':''}" href="${x[0]}">${x[1]}</a>`).join('')}<a class="lang-link" href="ja/index.html">日本語</a></nav><div class="nav-actions"><button class="icon-btn" id="theme" aria-label="切换深色模式">🌙</button><button class="menu-btn" id="menu">菜单</button></div></div></header>`}
function footer(){return `<footer class="footer"><div class="container footer-grid"><div><h3>绿色地球</h3><p>尊重自然、顺应自然、保护自然。让我们用行动守护共同家园。</p></div><div><h3>快速入口</h3><a href="action.html">环保行动</a><a href="knowledge.html">知识问答</a><a href="about.html">关于网站</a></div><div><h3>更多主题</h3><a href="biodiversity.html">生物多样性</a><a href="campus.html">绿色校园</a><a href="homegreen.html">低碳家庭</a></div></div><div class="container copyright">© 2026 绿色地球 · KCGI グループ 31</div></footer>`}
function hero(p){return `<section class="hero"><div class="container hero-grid"><div><span class="eyebrow">PROTECT OUR PLANET</span><h1>${p.title}</h1><p>${p.sub}</p><div class="btns"><a class="btn" href="#content">了解更多</a><a class="btn secondary" href="action.html">立即行动</a></div></div><div class="earth" aria-label="${p.icon}"></div></div></section>`}
function article(key,p){if(key==='home')return `<section class="section" id="content"><div class="container"><div class="section-head"><span class="eyebrow">OUR FOCUS</span><h2>共同关注的环境议题</h2><p>每一个环境问题彼此相连，每一种行动都能产生积极影响。</p></div><div class="grid">${cards.map(c=>`<article class="card"><div class="emoji">${c[1]}</div><h3>${c[2]}</h3><p>${c[3]}</p><a href="${c[0]}">查看专题 →</a></article>`).join('')}</div></div></section><section class="section alt"><div class="container stats"><div class="stat"><strong>20</strong>个环保专题页面</div><div class="stat"><strong>21</strong>天绿色挑战</div><div class="stat"><strong>6</strong>类日常行动</div><div class="stat"><strong>1</strong>个共同家园</div></div></section>`;
let detail=`${p.sub} 环境保护需要政府、企业、学校和每一位公民共同参与。我们可以从了解问题开始，再把知识转化为每天都能坚持的行动。`;
return `<section class="section" id="content"><div class="container article-layout"><main class="article"><span class="eyebrow">专题 · ${p.icon}</span><h2>为什么值得关注？</h2><p>${detail}</p><blockquote>真正有效的环保，不一定轰轰烈烈，但一定长期、具体并且可以持续。</blockquote><h2>我们可以怎么做？</h2><div class="checklist"><label><input type="checkbox"> 减少不必要的消费和一次性用品</label><label><input type="checkbox"> 优先选择耐用、可修复、可循环的产品</label><label><input type="checkbox"> 主动学习并向家人朋友分享环保知识</label><label><input type="checkbox"> 参加校园或社区的绿色实践活动</label></div><p>今日行动完成度：</p><div class="progress"><span id="progress"></span></div><h2>让行动持续发生</h2><p>记录自己的改变，每周回顾一次。一个人的行动看似微小，当越来越多人参与时，就会形成推动社会改变的力量。</p></main><aside class="sidebar"><div class="tip"><div class="big">${p.icon}</div><h3>今日绿色提示</h3><p>出门前检查水、电和空调；随身携带水杯与购物袋。</p></div><div class="fact"><h3>你知道吗？</h3><p>自然生态系统既为人类提供食物和水，也帮助调节气候。保护自然就是保护我们自己。</p></div><a class="btn" href="action.html">参加绿色行动</a></aside></div></section>`}
function quiz(){return `<section class="section alt"><div class="container"><div class="section-head"><h2>环保知识小测验</h2><p>下面哪一种做法更环保？</p></div><div class="quiz"><h3>外出购物时，应该优先选择：</h3><div class="answers"><button class="answer" data-ok="0">每次购买新的塑料袋</button><button class="answer" data-ok="1">携带可重复使用的购物袋</button><button class="answer" data-ok="0">把包装袋随手丢弃</button></div><div class="result" id="result"></div></div></div></section>`}
function init(){let key=document.body.dataset.page||'home',p=pages[key]||pages.home;document.title=p.title+'｜绿色地球';document.body.innerHTML=nav(key)+hero(p)+longIntroduction(key)+article(key,p)+(key==='knowledge'?quiz():'')+actionProgram(key)+campaign(key)+footer();document.getElementById('menu').onclick=()=>document.getElementById('navlinks').classList.toggle('open');document.getElementById('theme').onclick=()=>document.documentElement.classList.toggle('dark');let checks=[...document.querySelectorAll('.checklist input')],bar=document.getElementById('progress');checks.forEach(c=>c.onchange=()=>bar.style.width=(checks.filter(x=>x.checked).length/checks.length*100)+'%');document.querySelectorAll('.quiz-card .answer').forEach(b=>b.onclick=()=>{let card=b.closest('.quiz-card');card.querySelectorAll('.answer').forEach(x=>x.disabled=true);b.classList.add(b.dataset.ok==='1'?'correct':'wrong');card.querySelector('.result').textContent=(b.dataset.ok==='1'?'回答正确！ ':'回答不正确。 ')+b.dataset.explain;});let days=[...document.querySelectorAll('.day-card input')],dayCount=document.getElementById('dayCount');days.forEach(d=>d.onchange=()=>dayCount.textContent=days.filter(x=>x.checked).length);}
document.addEventListener('DOMContentLoaded',init);

const campaigns={
home:['绿色从来不是一种装饰','我们每天使用的水、电、纸张和食物，都来自自然。保护环境不需要等待某个特别的日子，从少浪费一张纸、少使用一个塑料袋开始，每个人都能成为改变的一部分。','今天，为地球做一件小事'],
forest:['让森林继续生长','森林不仅提供木材，更储存水分、净化空气并为万千物种提供家园。选择再生纸、双面打印和经过认证的木制品，可以减少对天然森林的压力。','节约每一张纸，就是守护一片绿'],
ocean:['蔚蓝不该被塑料覆盖','被丢弃在街道上的塑料，可能沿着排水系统和河流进入海洋。拒绝一次性吸管、自带水杯、参加海岸清洁，都是阻止污染抵达海洋的有效行动。','无塑海洋，从陆地开始'],
climate:['把升温的曲线慢下来','气候变化影响高温、暴雨、农业和生态系统。合理使用空调、选择公共交通、购买耐用产品，可以减少能源消耗和温室气体排放。','低碳不是口号，是每天的选择'],
water:['别让最后一滴水成为遗憾','可直接使用的淡水远比想象中有限，而净化和输送水也需要能源。缩短淋浴时间、修复漏水、重复利用清洗水，让珍贵水资源发挥更多价值。','关紧水龙头，留住生命之源'],
energy:['让每一度电更有价值','照明、空调和待机设备构成家庭与校园的重要能耗。充分利用自然光、及时断电并选择高能效设备，可以在不降低生活质量的情况下减少浪费。','节约能源，点亮清洁未来'],
waste:['分类不是终点，循环才是答案','准确分类能降低处理成本，让纸张、金属、玻璃和塑料重新成为生产原料。投放前清洁、沥干并压缩包装，是提高回收质量的重要步骤。','分对一件垃圾，循环一份资源'],
plastic:['和一次性塑料告别','一次性塑料带来的便利十分短暂，环境代价却可能持续多年。使用布袋、饭盒和可重复水瓶，让重复使用成为比随手丢弃更自然的习惯。','少一点塑料，多一片自然'],
wildlife:['让野生动物保持野生','野生动物不是宠物、商品或表演工具。拒绝购买非法制品、不随意投喂、保持观察距离，能够减少疾病传播和人为干扰。','不打扰，是最温柔的保护'],
biodiversity:['每一种生命都有位置','昆虫传粉、鸟类传播种子、微生物分解物质，不同生命共同维持生态系统运转。种植本地植物并减少农药，可以为身边的小生命提供空间。','留住多样，留住未来'],
transport:['换一种方式抵达','交通便利不应以拥堵和污染为代价。短途步行或骑行、长途选择公共交通，既减少排放，也能让我们重新感受城市与街区。','绿色出行，让城市自由呼吸'],
food:['珍惜从土地到餐桌的旅程','一粒粮食经历播种、灌溉、运输和烹饪才来到餐桌。按需点餐、妥善保存剩菜、优先当季食材，是对劳动和自然资源的尊重。','光盘行动，不让美味变废物'],
campus:['让校园成为绿色课堂','环保知识只有进入日常才真正有力量。旧书交换、无纸化通知、节能值日和校园清洁，可以让每位同学在合作中学习可持续生活。','一个班级行动，带动一所校园'],
homegreen:['把绿色习惯带回家','家庭是资源消费最稳定的场景，也是最容易开始改变的地方。共同制定节水节电计划、维修旧物、减少冲动购物，让环保成为家人的默契。','绿色家庭，幸福不减量'],
air:['为每一次呼吸负责','清洁空气与交通、能源、工业和绿地密切相关。少开一天车、不露天焚烧、种植和养护植物，都在帮助减少空气污染。','守护蓝天，共享清新空气'],
soil:['保护看不见的地下世界','健康土壤储存水分与碳，也孕育我们需要的粮食。避免化学污染、覆盖裸露地面、合理处理厨余，有助于维护土壤结构和生命力。','脚下有沃土，未来才丰收'],
river:['让河流清澈地抵达海洋','河流与湿地连接城市、农田、森林和海洋。减少岸边垃圾、不向水体排污、保护湿地植物，就是维护整个流域的健康。','守护一条河，滋养一方生命'],
action:['把环保坚持成习惯','21天挑战不是比赛，而是一次观察自己的机会。每天选择一项容易完成的行动并记录结果，当选择不再需要提醒，绿色习惯就真正形成了。','行动不求完美，坚持就有改变'],
knowledge:['用知识辨别真正的环保','环境问题往往彼此关联，也存在许多容易误解的说法。理解产品生命周期、生态关系和资源去向，可以帮助我们作出更有效的判断。','多了解一点，少走环保弯路'],
about:['用网页传播绿色理念','本网站通过文字、摄影和互动设计介绍自然环境议题，希望浏览者不仅获得知识，也愿意尝试一项具体行动，让技术成为传播环保理念的工具。','让每一次浏览，都成为行动的开始']
};

const longIntroductions={
forest:{label:'FOREST · 专题导读',title:'森林，是陆地生态系统最重要的生命网络之一',paragraphs:['森林远不只是树木的集合。树冠拦截雨水，根系固定土壤，落叶和微生物共同形成肥沃的腐殖质；鸟类、昆虫、兽类以及各种植物在不同空间中生活，组成彼此依赖的生态网络。健康的森林能够涵养水源、减缓水土流失、调节局部气候，还会吸收并储存大气中的二氧化碳。对人类而言，森林同时提供食物、药材、木材和休闲空间，是社会发展不可缺少的自然基础。','然而，过度采伐、森林火灾、道路建设和农业扩张正在破坏连续的森林栖息地。当大片森林被分割成孤立区域，动物迁徙和植物传播都会受到影响，生态系统抵御干旱、病虫害和极端天气的能力也会下降。恢复森林不仅是种下树苗，更需要保护原生树种、土壤、水源和完整的生物群落，让新生森林能够长期健康生长。','我们可以通过减少纸张浪费、双面打印、选择再生纸和来源可靠的木制品来降低资源压力。参加植树活动时，也应重视后期浇水与养护。真正的森林保护，是让每一棵树有机会长大，让森林中的生命继续自然地繁衍。']},
ocean:{label:'OCEAN · 专题导读',title:'海洋连接世界，也调节着整个地球的环境',paragraphs:['海洋覆盖地球大部分表面，是无数生命的家园。从浅海珊瑚礁到幽深海沟，不同环境孕育了丰富的物种。海洋吸收太阳带来的大量热量，并通过洋流在全球范围重新分配；浮游植物参与氧气产生和碳循环，红树林、海草床和盐沼则为幼鱼提供庇护，也帮助海岸抵御风暴。人类的食物、交通、气候和经济活动，都与健康的海洋密切相关。','海洋污染往往从陆地开始。随意丢弃的塑料可能进入排水沟和河流，最终漂向大海；生活污水和农业养分会造成局部水体富营养化；过度捕捞、海岸开发和气候变暖也在改变海洋生态。塑料碎裂后形成的微塑料难以清理，并可能沿食物链迁移。保护海洋不能只依赖海边清洁，更需要从生产、消费和废弃物管理的源头减少污染。','日常生活中，自带水杯和购物袋、拒绝不必要的塑料包装、正确处理垃圾，能够减少废弃物进入水体。购买水产品时选择合法、适量和可持续的来源；在海边游玩时不触摸珊瑚、不追逐动物，并带走自己产生的垃圾。每一次负责任的选择，都是在为蔚蓝海洋减轻压力。']},
climate:{label:'CLIMATE · 专题导读',title:'气候变化影响自然，也影响每个人的生活',paragraphs:['气候是一个地区长期天气状况的综合表现，而全球气候系统由大气、海洋、冰雪、陆地和生物共同组成。温室气体能够帮助地球保持适宜温度，但人类大量使用煤炭、石油和天然气，加上森林减少，使大气中的温室气体浓度持续上升。全球平均温度变化看似不大，却会改变水循环、海平面、生态分布和极端天气发生的条件。','持续升温会增加热浪、强降雨、干旱和山火等风险，也会影响农作物生长、淡水供应与公共健康。不同地区受到的影响并不相同，资源较少的社区往往更难应对。因此，气候行动既需要减少排放，也需要提高城市、农业和自然生态系统适应变化的能力。保护森林、湿地和海岸生态，能够在吸收碳的同时提供天然的防灾屏障。','个人行动不能代替社会层面的能源转型，却能形成重要的消费信号与公共参与。合理使用空调和照明、更多乘坐公共交通、减少食物浪费、延长物品使用寿命，都可以降低生活中的碳排放。了解家庭或校园的能源使用情况，并邀请更多人共同改善，会让小行动产生更大的累积效果。']}
};

function longIntroduction(key){let d=longIntroductions[key];if(!d)return '';return `<section class="long-intro"><div class="container long-intro-grid"><aside><span>${d.label}</span><h2>${d.title}</h2><div class="intro-line"></div></aside><article>${d.paragraphs.map((p,i)=>`<div class="intro-paragraph"><b>0${i+1}</b><p>${p}</p></div>`).join('')}</article></div></section>`}

const dailyQuiz=[
{q:'购物时，下面哪一种做法更能减少塑料垃圾？',a:['每次领取新的塑料袋','携带可重复使用的购物袋','把塑料袋和厨余一起丢弃'],ok:1,why:'可重复使用的购物袋能够替代许多一次性塑料袋，从源头减少废弃物。'},
{q:'离开教室较长时间时，正确的节能做法是什么？',a:['保持所有灯和空调运行','只关闭电脑显示器','关闭不需要的照明、空调和设备电源'],ok:2,why:'关闭不需要的设备可以减少无意义的能源消耗，也能延长设备使用寿命。'},
{q:'在自然保护区观察野生动物时，应该怎么做？',a:['保持距离并安静观察','用食物吸引动物靠近','追赶动物获得更好的照片'],ok:0,why:'保持距离能减少对动物行为和栖息环境的干扰，也是对自身安全的保护。'}
];

function quiz(){return `<section class="section quiz-section"><div class="container"><div class="section-head"><span class="eyebrow">DAILY ECO QUIZ</span><h2>每日环保知识问答</h2><p>今天共有三个问题。选择答案后，可以立即查看解释。</p></div><div class="quiz-list">${dailyQuiz.map((item,i)=>`<article class="quiz-card"><span class="quiz-no">问题 ${i+1} / 3</span><h3>${item.q}</h3><div class="answers">${item.a.map((a,j)=>`<button class="answer" data-ok="${j===item.ok?'1':'0'}" data-explain="${item.why}">${a}</button>`).join('')}</div><div class="result"></div></article>`).join('')}</div></div></section>`}

const greenDays=[
['DAY 01','无一次性用品','随身携带水杯、购物袋和餐具，记录今天避免使用的一次性用品数量。'],
['DAY 02','节约每一滴水','刷牙时关水、缩短淋浴时间，并检查家中或宿舍是否存在漏水。'],
['DAY 03','低碳出行一天','两公里以内尝试步行或骑车，较远路程优先选择公共交通。'],
['DAY 04','认真完成垃圾分类','观察每件垃圾的材质，清洁并沥干可回收物后再分类投放。'],
['DAY 05','完成一次光盘行动','按实际食量点餐，保存可以继续食用的剩余食物，不让粮食变成垃圾。'],
['DAY 06','给物品第二次生命','修理一件旧物、交换一本书，或者把闲置物品送给真正需要的人。'],
['DAY 07','分享绿色行动','把本周最有效的一项改变告诉家人或同学，邀请一人下周共同参与。']
];

function actionProgram(key){if(key!=='action')return '';return `<section class="action-program"><div class="container"><div class="program-head"><div><span>7-DAY STARTER PLAN</span><h2>先完成七天，再坚持二十一天</h2></div><p>每天只专注一个目标，在当天结束前勾选完成情况。七天后选择最适合自己的三项行动，继续坚持两周，让绿色选择逐渐变成不需要提醒的习惯。</p></div><div class="day-grid">${greenDays.map(d=>`<label class="day-card"><input type="checkbox"><span>${d[0]}</span><h3>${d[1]}</h3><p>${d[2]}</p><b>完成今日行动 ✓</b></label>`).join('')}</div><div class="action-record"><h3>行动记录建议</h3><p>每天记录完成情况、遇到的困难和减少的用品数量。例如：“今天自带水杯，少用两个塑料杯”。周末回顾记录，找出最容易长期坚持的行动。</p><div><strong id="dayCount">0</strong><span>/ 7 天已完成</span></div></div></div></section>`}

function campaign(key){let c=campaigns[key]||campaigns.home;return `<section class="campaign"><div class="container campaign-grid"><div><span>GREEN MESSAGE</span><h2>${c[0]}</h2></div><div><p>${c[1]}</p><strong>${c[2]}</strong><a href="action.html">加入绿色行动 →</a></div></div></section>`}

/* 每个专题的独立内容：不同数据、故事、行动和视觉布局 */
const stories={
forest:{img:'images/forest.png',tag:'森林生态',lead:'一棵树连接着土壤、水、空气与生命。',number:'31%',unit:'全球陆地面积被森林覆盖',facts:['优先使用再生纸','拒绝来源不明的木制品','参加本地植树与养护'],quote:'种下一棵树最好的时间是过去，其次是现在。'},
ocean:{img:'images/ocean.png',tag:'蓝色星球',lead:'海洋吸收热量，也孕育地球上最丰富的生命网络。',number:'70%',unit:'地球表面由海洋覆盖',facts:['海边活动后带走垃圾','少用一次性塑料制品','选择可持续水产品'],quote:'陆地上的每条河流，最终都与海洋相遇。'},
climate:{img:'images/climate.png',tag:'气候行动',lead:'每一次节能和低碳选择，都在降低未来的风险。',number:'1.5°C',unit:'值得共同努力守住的升温目标',facts:['空调温度合理设置','减少不必要的长途运输','记录家庭每月用电量'],quote:'气候行动不是遥远议题，而是今天的生活方式。'},
water:{img:'images/ocean.png',tag:'淡水资源',lead:'从水龙头流出的，是经过取水、净化和输送的珍贵资源。',number:'3%',unit:'地球水资源中淡水约占比例',facts:['刷牙时关闭水龙头','收集雨水用于浇花','及时维修漏水设施'],quote:'节约一滴水，就是为未来留下一份可能。'},
energy:{img:'images/climate.png',tag:'清洁能源',lead:'能源转型让阳光、风和水成为更清洁的动力。',number:'0',unit:'待机电器不使用时应尽量归零',facts:['离开房间随手关灯','选择高能效家电','充分利用自然采光'],quote:'最清洁的能源，是没有被浪费的能源。'},
waste:{img:'images/lifestyle.png',tag:'循环经济',lead:'垃圾不是终点，正确分类能让材料重新进入生产循环。',number:'4类',unit:'常见生活垃圾分类体系',facts:['投放前沥干水分','纸箱压平后回收','有害垃圾单独收集'],quote:'没有真正的废物，只有放错位置的资源。'},
plastic:{img:'images/ocean.png',tag:'减塑生活',lead:'便利只持续几分钟，塑料却可能在环境中停留很久。',number:'1个',unit:'随身环保袋可替代许多塑料袋',facts:['自带杯子和餐具','购买简包装产品','重复使用结实的容器'],quote:'拒绝一次性，是对海洋的一次温柔回应。'},
wildlife:{img:'images/wildlife.png',tag:'生命共同体',lead:'每一种野生动物都在生态系统中承担独特角色。',number:'0',unit:'对非法野生动物制品的容忍度',facts:['不购买野生动物制品','不随意投喂野生动物','保持安全观察距离'],quote:'最好的喜爱，是让动物自由生活在自然中。'},
biodiversity:{img:'images/wildlife.png',tag:'万物共生',lead:'物种越丰富，生态系统面对变化时越有韧性。',number:'∞',unit:'自然界彼此连接的生命关系',facts:['种植本地植物','减少农药使用','保护小型自然栖息地'],quote:'世界因差异而丰富，生态因多样而稳定。'},
transport:{img:'images/lifestyle.png',tag:'绿色交通',lead:'短距离出行换一种方式，城市会更安静、更清洁。',number:'2km',unit:'适合尝试步行或骑行的短距离',facts:['优先乘坐公共交通','相近行程拼车出行','定期检查车辆胎压'],quote:'绿色出行，让沿途风景成为旅程的一部分。'},
food:{img:'images/lifestyle.png',tag:'可持续饮食',lead:'从产地到餐桌，每一种食物都有自己的环境足迹。',number:'光盘',unit:'对一餐食物最好的尊重',facts:['按需购买避免囤积','多选择本地当季食材','合理保存剩余食物'],quote:'珍惜粮食，是最朴素也最有力量的环保。'},
campus:{img:'images/lifestyle.png',tag:'绿色校园',lead:'校园是学习知识的地方，也是练习可持续生活的空间。',number:'1班',unit:'可以带动一所学校的绿色改变',facts:['设置清晰分类桶','开展旧书交换活动','建立班级节能值日表'],quote:'让环保成为校园文化，而不只是一次活动。'},
homegreen:{img:'images/lifestyle.png',tag:'低碳家庭',lead:'家里的水、电、食物与消费，是每天都能改变的地方。',number:'7天',unit:'完成一次家庭资源使用记录',facts:['使用节水型器具','旧物维修后继续使用','购物前先列清单'],quote:'绿色家庭，不是少生活，而是更好地生活。'},
air:{img:'images/climate.png',tag:'清洁空气',lead:'看不见的空气，影响每一次呼吸和每一天的健康。',number:'1口',unit:'清新空气值得我们共同守护',facts:['少开车减少尾气','拒绝露天焚烧垃圾','关注并改善室内通风'],quote:'蓝天不是背景，而是珍贵的公共资源。'},
soil:{img:'images/forest.png',tag:'土壤健康',lead:'一厘米健康土壤的形成，需要漫长时间与生命协作。',number:'1cm',unit:'也值得长久而细心的保护',facts:['厨余进行合理堆肥','避免随意倾倒化学品','增加地表植物覆盖'],quote:'保护土壤，就是保护我们未来的餐桌。'},
river:{img:'images/ocean.png',tag:'河流湿地',lead:'河流像大地的血脉，湿地则是天然的净水器和蓄水池。',number:'1条',unit:'健康河流连接一整个流域',facts:['不向水体倾倒废物','参加河岸清洁行动','保护湿地原生植物'],quote:'让河流自由流淌，让湿地继续呼吸。'},
action:{img:'images/lifestyle.png',tag:'21天挑战',lead:'把一个小行动重复下去，环保就会变成自然的习惯。',number:'21天',unit:'建立一项绿色生活习惯',facts:['第一周减少浪费','第二周节水节能','第三周带动身边的人'],quote:'行动不必完美，但不要停止开始。'},
knowledge:{img:'images/wildlife.png',tag:'环境课堂',lead:'知识帮助我们分辨信息，也让每一次行动更加有效。',number:'多角度',unit:'认识自然环境的不同方式',facts:['理解生态系统关系','辨别常见环保误区','用可靠知识指导行动'],quote:'了解自然，是尊重自然的第一步。'},
about:{img:'images/forest.png',tag:'网站说明',lead:'本网站以保护自然环境为主题，由 HTML、CSS 和 JavaScript 制作。',number:'3种',unit:'网页技术共同完成本次作品',facts:['涵盖丰富的自然环境主题','全部资源使用相对路径','支持电脑和手机浏览'],quote:'网页可以传递知识，也可以发出绿色倡议。'}
};

function hero(p){let key=document.body.dataset.page,s=stories[key]||stories.forest;return `<section class="photo-hero" style="background-image:url('${s.img}')"><div class="photo-shade"></div><div class="container photo-copy"><span class="eyebrow">${s.tag}</span><h1>${p.title}</h1><p>${s.lead}</p><a class="btn" href="#content">阅读专题</a></div></section>`}

function article(key,p){if(key==='home')return `<section class="section intro" id="content"><div class="container"><div class="section-head"><span class="eyebrow">探索自然议题</span><h2>从认识开始，用行动改变</h2><p>森林、海洋、气候与生活，共同讲述人与自然的关系。</p></div><div class="magazine-grid">${cards.map((c,i)=>`<a class="mag-card card-${i+1}" href="${c[0]}"><img src="${stories[c[0].replace('.html','')].img}" alt="${c[2]}"><div><span>专题 0${i+1}</span><h3>${c[2]}</h3><p>${c[3]}</p></div></a>`).join('')}</div></div></section><section class="manifesto"><div class="container"><p>“自然不是人类之外的风景，<br>而是我们正在其中生活的家。”</p><a href="action.html">加入21天行动 →</a></div></section>`;
let s=stories[key]||stories.forest,index=Object.keys(stories).indexOf(key),variant=index%5;
let common=`<div class="topic-number"><strong>${s.number}</strong><span>${s.unit}</span></div>`;
if(variant===0)return `<section class="section" id="content"><div class="container split-story"><div><span class="chapter">01 / 认识问题</span><h2>${s.lead}</h2><p>${p.sub}</p>${common}<blockquote>${s.quote}</blockquote></div><img src="${s.img}" alt="${p.title}"></div><div class="container action-strip">${s.facts.map((x,i)=>`<div><b>0${i+1}</b><p>${x}</p></div>`).join('')}</div></section>`;
if(variant===1)return `<section class="section soft" id="content"><div class="container editorial"><aside>${common}<p>${s.quote}</p></aside><main><span class="chapter">行动指南</span><h2>今天可以完成的三件事</h2>${s.facts.map((x,i)=>`<div class="step"><em>${i+1}</em><div><h3>${x}</h3><p>从容易做到的小事开始，记录改变并坚持下去。</p></div></div>`).join('')}</main></div></section>`;
if(variant===2)return `<section class="section" id="content"><div class="container gallery-story"><div class="portrait"><img src="${s.img}" alt="${p.title}"><span>${s.tag}</span></div><div><span class="chapter">自然档案</span><h2>${p.title}</h2><p class="large-p">${s.lead}${p.sub}</p>${common}<ul class="clean-list">${s.facts.map(x=>`<li>✓ ${x}</li>`).join('')}</ul></div></div></section>`;
if(variant===3)return `<section class="section dark-section" id="content"><div class="container"><div class="big-quote">${s.quote}</div><div class="three-actions">${s.facts.map((x,i)=>`<article><span>${String(i+1).padStart(2,'0')}</span><h3>${x}</h3><p>让选择更友好，让资源得到珍惜。</p></article>`).join('')}</div>${common}</div></section>`;
return `<section class="section" id="content"><div class="container field-note"><header><span class="chapter">FIELD NOTES · ${s.tag}</span><h2>${s.lead}</h2></header><div class="note-grid"><img src="${s.img}" alt="${p.title}"><div>${common}<p>${p.sub}</p><h3>本页行动清单</h3>${s.facts.map(x=>`<label><input type="checkbox"> ${x}</label>`).join('')}</div></div><blockquote>${s.quote}</blockquote></div></section>`}
