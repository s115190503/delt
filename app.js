const byId = id => document.getElementById(id);
const menu = byId('menu');
const nav = byId('nav');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

function setPressed(buttons, selected) {
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
}
const filters = document.querySelectorAll('[data-filter]');
const articles = document.querySelectorAll('[data-category]');
filters.forEach(button => button.addEventListener('click', () => {
  setPressed(filters, button);
  const filter = button.dataset.filter;
  articles.forEach(article => { article.hidden = filter !== 'all' && article.dataset.category !== filter; });
}));

const programs = {
  ug: { page: 11, stages: ['基礎', '深化', '應用'] },
  grad: { page: 12, stages: ['研究基礎', '專題探究', '研究應用'] },
  inservice: { page: 14, stages: ['實務盤點', '策略設計', '現場反思'] }
};
const topics = {
  tech: { title:'AI 與學習科技',
    ug:['建立教育與數位學習概念','探索 AI 工具與學習設計','設計並測試學習活動'],
    grad:['建立數位學習與研究基礎','探究 AI 支援學習的方式','評估學習成效與使用經驗'],
    inservice:['盤點教學現場的數位需求','規劃 AI 輔助學習活動','檢視教學成效與使用經驗'] },
  steam: { title:'STEAM 教育',
    ug:['探索跨領域學習','規劃探究與動手實作','完成跨領域學習專題'],
    grad:['整理跨領域教學研究','設計 STEAM 探究活動','分析作品與學習歷程'],
    inservice:['盤點現場教材與資源','設計跨領域教學單元','觀察學生表現與修正教案'] },
  teaching: { title:'課程與教學',
    ug:['認識課程與教學原理','練習規劃教學與評量','透過教學實作反思'],
    grad:['建立課程與教學研究基礎','探究課程與評量設計','分析教學現場證據'],
    inservice:['盤點教學問題與學生需求','發展課程與評量策略','蒐集證據並修正方案'] }
};
const program = byId('program');
const topicButtons = document.querySelectorAll('[data-topic]');
let topicKey = 'tech';
function renderRoute() {
  const {page, stages} = programs[program.value];
  const name = program.options[program.selectedIndex].text;
  const topic = topics[topicKey];
  byId('route-title').textContent = name + ' · ' + topic.title;
  byId('steps').replaceChildren(...stages.map((stage, index) => {
    const li = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = stage;
    li.append(title, topic[program.value][index]);
    return li;
  }));
  const officialLink = byId('official-map');
  officialLink.href = 'https://delt.site.nthu.edu.tw/p/412-1129-' + page + '.php?Lang=zh-tw';
  officialLink.textContent = '查看' + name + '正式課程資訊';
}
program.addEventListener('change', renderRoute);
topicButtons.forEach(button => button.addEventListener('click', () => {
  setPressed(topicButtons, button);
  topicKey = button.dataset.topic;
  renderRoute();
}));

const dialog = byId('demo');
const demoOptions = byId('demo-options');
const role = byId('role');
const signedIn = byId('signed-in');
const status = byId('login-status');
byId('login').addEventListener('click', () => dialog.showModal());
byId('close').addEventListener('click', () => dialog.close());
byId('simulate-login').addEventListener('click', () => {
  demoOptions.hidden = true;
  signedIn.hidden = false;
  status.textContent = '已使用「' + role.value + '」完成模擬登入。';
  status.focus();
});
byId('logout').addEventListener('click', () => {
  role.selectedIndex = 0;
  demoOptions.hidden = false;
  signedIn.hidden = true;
  status.textContent = '';
  role.focus();
});

const baseline = {
  title: ['探索教育，', '設計學習的未來'],
  description: document.querySelector('.hero p:not(.kicker)').textContent,
  actions: [...document.querySelectorAll('.hero .actions a')].map(a => [a.textContent, a.getAttribute('href')])
};
const options = {
  a: baseline,
  b: {title:['下一步，', '從清華教科出發'],description:'從師資培育到學習科技，依學士班、碩博士班或在職專班查找招生資訊。',actions:[['查看招生資訊','#admissions'],['探索課程圖譜','#map']]},
  c: {title:['從 AI、STEAM 到課程設計'],description:'依學制查看 AI 輔助學習、跨領域實作與教學設計的學習路徑。',actions:[['開始探索','#map'],['查看招生資訊','#admissions']]},
  d: {
    title: ['從教學現場出發'],
    description: '看見清華教科系如何將師資培育、學習科技與跨領域研究帶進課堂。',
    actions: [['探索各學制','#admissions'],['查看課程圖譜','#map']]
  }
};
const compare = document.querySelectorAll('[data-home-style]');
const mainSections = Object.fromEntries([...document.querySelector('main').children].map(el => [el.id || (el.classList.contains('hero') ? 'hero' : 'audience'), el]));
const sectionOrder = {
  a: ['hero','audience','news','map','admissions'],
  b: ['hero','audience','admissions','news','map'],
  c: ['hero','map','audience','admissions','news'],
  d: ['hero','admissions','audience','news','map']
};
function selectHome(key, writeUrl = false) {
  if (!Object.hasOwn(options, key)) key = 'a';
  const design = options[key];
  document.body.dataset.style = key;
  const heading = document.querySelector('.hero h1');
  heading.textContent = design.title[0];
  if (design.title.length > 1) {
    heading.append(document.createElement('br'), design.title[1]);
  }
  document.querySelector('.hero p:not(.kicker)').textContent = design.description;
  document.querySelectorAll('[data-photo]').forEach(photo => { photo.hidden = photo.dataset.photo !== key; });
  document.querySelector('.hero-entries').hidden = key !== 'b';
  document.querySelectorAll('.hero .actions a').forEach((a,index) => {
    const [label, target] = design.actions[index];
    a.textContent = label;
    a.href = target;
  });
  const main = document.querySelector('main');
  sectionOrder[key].forEach(name => main.append(mainSections[name]));
  setPressed(compare, [...compare].find(button => button.dataset.homeStyle === key));
  if (writeUrl && location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.set('style',key);
    history.replaceState(null,'',url);
  }
}
compare.forEach(button => button.addEventListener('click', () => selectHome(button.dataset.homeStyle, true)));
selectHome(new URLSearchParams(location.search).get('style'));
