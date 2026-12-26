'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const photoSize = {"portrait":[680,907],"spring":[2048,1536],"street":[1364,2048],"league":[1076,490],"grad":[2048,1365],"kpl":[2048,1536],"oneplus":[2048,1364],"autumn":[2048,1536],"capture":[1200,825],"glasses":[1536,2048],"honor":[1082,588],"kpl-finals":[2048,1536],"campus":[1088,518],"dit":[1200,752],"play-girls":[1365,2048],"predator":[940,940],"bjkl":[940,940],"iqoo":[1080,720],"delta":[1080,540]};
const photoSrc = name => `assets/${name}.webp${name==='spring'?'?v=dc47c03b19':''}`;
const photo = (name,alt,lazy=true) => `<img src="${photoSrc(name)}" ${photoSize[name]?`width="${photoSize[name][0]}" height="${photoSize[name][1]}"`:''} alt="${alt}" ${lazy ? 'loading="lazy"' : ''} decoding="async">`;
const titles = {
  home:['首页','Home'],about:['基本信息与技能','About Me'],film:['影视制作经历','Film Production'],
  esports:['电竞社团经历','Esports']
};
const demos = JSON.parse($('#demo-config').textContent);
const films = [
  {
    title:'胶片电影片尾滚动字幕的闪烁与抖动修复',category:'本科毕业设计',date:'2025.10 — 2026.05',role:'AI 辅助修复 · 图像处理与程序开发',
    image:'credits',alt:'片尾滚动字幕修复实验展示',
    text:'用 Python、OpenCV 和 PaddleOCR 把滚动字幕拼成长图，识别文字、重建版式，再按原片速度分段渲染。在《情书》和《甲方乙方》各 5 秒的样本中，闪烁偏差指数均下降 98.66%，亚像素位移残差分别下降约 89.6% 和 82.7%。',
    url:'1JpXuSgVc5GbiRfe5r_FzDA',label:'实验原片'
  },
  {
    title:'《黄金原野》',category:'原创科幻短片',date:'2025.03 — 07',role:'项目策划、幕后纪录片导演与后期',
    image:'stills',alt:'《黄金原野》室内场景剧照',
    text:'前期我参与制作策划案，并跟进项目开支。拍摄期间，我把镜头转向剧组，独立完成三集幕后纪录片的导演和后期工作，总时长超过 1 小时，另制作了与爱图仕合作的访谈。',
    url:'1ka9vOBeOyqLuZCX73AiFyQ',label:'正片、访谈与纪录片'
  },
  {
    title:'《Over Blue》',category:'航拍风光短片',date:'2025.05 — 06',role:'制片',
    image:'shore',alt:'《Over Blue》俯拍快艇沿济州岛海岸行驶',
    text:'我为 8 人摄制组安排了韩国济州岛 5 天 4 晚的拍摄，负责预算、器材租赁和拍摄排期。大部分镜头使用无人机拍摄。遇上大风和降雨，我们重新安排航拍时段，补拍低空静态镜头和地面人文场景。',
    url:'1hKTQObpRUxomDMc8SZqKAw',label:'观看完整短片'
  },
  {
    title:'《告别》', category:'虚拟制作短片', date:'2024.10 — 12', role:'组长、导演、编剧、剪辑、声音',
    image:'farewell', alt:'《告别》虚拟街景中的人物',
    text:'我带领 6 人团队拍摄了这部关于转世续缘的短片。前期我负责制作策划案、编写剧本，拍摄时担任导演。真人段落在 LED 影棚拍摄，CG 段落用光学动捕记录演员的动作，再在 UE5 中完成骨骼重定向。后期由我完成剪辑与声音设计。',
    url:'13Cb5RHMf5UzEqi34JZGmIg',label:'正片与幕后资料'
  },
  {
    title:'商业TVC、短剧与MV',category:'剧组数据管理',date:'2023.03 — 12',role:'数字影像工程师（DIT）',
    facts:[['10+','参与剧组'],['100 TB+','管理拍摄素材']],
    image:'dit',alt:'胡晨宇在《呼朋引伴》片场的数字影像工作台前',caption:'《呼朋引伴》剧组片场工作照',
    trailer:{title:'《呼朋引伴》',href:'https://www.bilibili.com/video/BV1nZgPzxEwE/'},
    text:'我与导演、摄影确认录制参数，负责素材双备份、完整性校验、代理文件制作与后期交接。',
    projects:'参与过腾讯和平精英 TVC《“和”谓龙的传人》、字节跳动 TVC《巨量本地推》、LayLadyLay 乐队 MV《只是不能平静》、竖屏短剧《焚情》等项目。',
    awards:['长篇电影《呼朋引伴》获第 19 届 FIRST 青年电影展主竞赛单元“一种立场”荣誉。','短片《屋》（Welcome）获 LAFA 洛杉矶电影奖最佳惊悚片，并获 Indie Short Fest 最佳剧情短片提名。']
  }
];
const events = [
  {title:'iQOO 杯北京高校秋季赛 · 省赛', category:'王者荣耀 · 赛事运营',date:'2026.12',image:'iqoo',alt:'iQOO 杯高校赛主视觉',role:'20 所高校 · 39 支战队',text:'我汇总各校战队报名信息，与队长逐一确认参赛时间、解答赛制问题，协调跨校时间冲突并排定线上赛程。'},
  {title:'中国高校电竞邀请赛',category:'三角洲行动 · 战队招募',date:'2026.12',image:'delta',alt:'中国大学生游戏设计大赛中国高校电竞邀请赛海报',role:'25 支战队报名 · 12 支入选',text:'在中国大学生游戏设计大赛的高校电竞邀请赛中，我负责发布招募信息、邀约高校校队，并跟进战队报名与筛选。'},
  {title:'掠夺者电竞校园社团联赛 · 北京站',category:'无畏契约 · 赛事统筹',date:'2026.10',image:'predator',alt:'掠夺者北京站比赛舞台与参赛队伍',role:'40 所高校 · 33 支战队',text:'作为北京站主理社团的赛事统筹，我带领 15 人执行团队，与选手管理、裁判、导播及战队完成彩排和比赛。两天线下决赛累计有 200 多名观众到场。'},
  {title:'北京高校王者荣耀联赛（BJKL）',category:'王者荣耀 · 解说席直播导演',date:'2025.11',image:'bjkl',alt:'BJKL 解说席直播画面与赛事制作组合影',role:'22 所高校 · 22 支战队',text:'我在赛事制作组担任解说席直播导演。直播时，我负责和导播、游戏观战（OB）等岗位沟通，让解说席与比赛画面顺利衔接。'}
];
const campusEvents = [
  {title:'iQOO 杯高校秋季赛 · 北京电影学院校内赛',category:'活动策划与执行',date:'2026.11.28',image:'autumn',alt:'北京电影学院怀柔校区秋季校级赛合影与比赛现场',text:'从赛前布置教室、陈列奖品，到选手对战和赛后合影，这组照片记录了北电校级赛当天的现场。'},
  {title:'KPL 年度总决赛百校观赛 · 北京电影学院站',category:'活动策划与执行',date:'2026.11',image:'kpl-finals',alt:'KPL 年度总决赛观赛现场、应援互动与观众合影',text:'我和社团成员在校内组织了 KPL 年度总决赛观赛，让同学们在大屏前一起看比赛。'},
  {title:'北电一加产学研活动',category:'活动策划与执行',date:'2026.10',image:'campus',alt:'北电一加产学研活动的户外舞台、观赛区和参赛同学',text:'把游戏对局搬到校园的户外场地，安排同学现场体验设备，在大屏幕前一起观看比赛。作为社团负责人，我参与品牌对接和现场执行。'},
  {title:'荣耀 WIN 赢杯 · 北京电影学院站',category:'活动策划与执行',date:'2026.11',image:'honor',alt:'荣耀 WIN 赢杯北京电影学院站的比赛与颁奖',text:'在校内协调比赛排期、选手到场与品牌体验区布置。参与者既可以组队上场，也可以在比赛间隙体验设备。'},
  {title:'iQOO 杯高校春季赛 · 北京电影学院校内赛',category:'活动策划与执行',date:'2026.06',image:'spring',alt:'iQOO 杯高校春季赛北电校内赛的战队合影、选手对局与赛后合照',text:'我负责招募选手、排定赛程，并与校方和品牌方协调比赛场地及现场物料。'},
  {title:'第十二届王者荣耀高校联赛 · 北京电影学院站',category:'活动策划与执行',date:'2025.11',image:'league',alt:'第十二届王者荣耀高校联赛北京电影学院站的观众与选手',text:'在北电组织校内赛事，从社群招募、队伍报名和赛程安排，到现场比赛与观赛。'}
];
function header(id) {
  const [cn,en]=titles[id];
  return `<div class="section-heading"><h1>${en}${icon('glint')}</h1><span>${cn}</span></div>`;
}
function links(active,all=false){
  return Object.entries(titles).filter(([key])=>all||key!==active).map(([key,[cn,en]])=>
    `<a href="#${key}" ${key===active?'aria-current="page"':''}>${cn}<em lang="en">${en}</em></a>`).join('');
}
const quickFacts = data => `<dl class="facts">${data.map(([v,k])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
function record(date,name,role,text=''){
  return `<div class="record"><span class="date">${date}</span><div><h3>${name}</h3><div class="role">${role}</div>${text?`<p>${text}</p>`:''}</div></div>`;
}
const portraits = [
 ['street','胡晨宇 · 街头肖像'],['grad','胡晨宇 · 本科毕业照'],['glasses','胡晨宇 · 日常留影'],['portrait','胡晨宇 · 证件照']
];
const workPhotos = [
 ['play-girls','掠夺者电竞校园社团联赛 · 北京站工作照','掠夺者校园联赛'],
 ['oneplus','北电一加产学研活动 · 星空竞技场工作照','一加星空竞技场'],
 ['kpl','KPL 年度总决赛百校观赛 · 北京电影学院站工作照','KPL 总决赛观赛']
];
const eventPhotos = [...campusEvents,...events].map(item=>[item.image,item.title]);
function workGallery(){
 return `<div class="work-photos" role="group" aria-label="电竞工作照">
   ${workPhotos.map(([key,label,caption],i)=>`<figure>
     <button class="event-photo" type="button" data-gallery="work" data-start="${i}" aria-label="放大查看${label}">${photo(key,label,false)}</button>
     <figcaption>${caption}</figcaption>
   </figure>`).join('')}
 </div>`;
}
function profilePhotos(){
 return `<div class="profile-photos">
  <div class="portrait"><figure>
    <button type="button" class="portrait-hero" data-gallery="portraits" data-start="0" aria-label="放大查看胡晨宇的形象照">${photo(portraits[0][0],portraits[0][1],false)}</button>
    <figcaption>Hu Chenyu</figcaption>
   </figure>${icon('cross')}${icon('glint')}</div>
  <div class="portrait-strip" role="group" aria-label="选择形象照">${portraits.map(([key,label],i)=>`<button type="button" data-portrait="${i}" aria-label="切换至${label}" aria-pressed="${i===0}">${photo(key,label,false)}</button>`).join('')}</div>
 </div>`;
}
function planLink(key){
 const book=filmPlans[key];
 if(!book)return '';
 return `<div class="plan-link">
   <button type="button" class="open-plan" data-gallery="plan" data-film="${key}" aria-haspopup="dialog" aria-label="查看${book.title}${book.type}">
    <img loading="lazy" src="${book.pages[0].src}" width="1920" height="1080" alt="">
    <span><strong>查看${book.type}</strong><small>${book.pages.length} 页 · ${book.meta}</small></span>
    <svg class="corner" aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/></svg>
   </button>
  </div>`;
}
function eventVisual(item,lazy){
 const i=eventPhotos.findIndex(([key])=>key===item.image);
 if(i<0)return '';
 return `<figure><button type="button" class="event-photo" data-gallery="events" data-start="${i}" aria-label="放大查看${item.title}">${photo(item.image,item.alt,lazy)}</button></figure>`;
}
function contactMethods(){
  const phone='16657028426', email='huchenyu03@qq.com';
  const row=(label,value,href)=>{
    const field=href
      ? `<a class="contact-value" href="${href}">${value}</a>`
      : `<span class="contact-value">${value}</span>`;
    return `<div class="contact-row">
      <dt>${label}</dt>
      <dd>${field}<button type="button" class="copy-contact" aria-label="复制${label}" title="复制${label}">${icon('copy')}</button></dd>
    </div>`;
  };
  return `<div class="contact-list">
    <dl>
      ${row('邮箱',email,'mailto:'+email)}
      ${row('手机号',phone,'tel:+86'+phone)}
      ${row('微信号',phone)}
    </dl>
    <span role="status" class="copy-status"></span>
  </div>`;
}
function aboutPage(){
  return `<nav class="profile-index" aria-label="基本信息页内导航">
    <a href="#education">教育背景</a>
    <a href="#internships">实习经历</a>
    <a href="#skills">个人评价与技能</a>
  </nav>
  <section class="profile">
    <div class="profile-text">
      <h2>你好，我是胡晨宇。</h2>
      <p>我在北京电影学院智能影像工程学院攻读戏剧与影视全日制硕士，研究方向是影视智能制作。片场里，我做过数字影像工程师。课堂上，尝试过虚拟制作、动作捕捉、特种影像等影视制作技术。在校园里，我是 ES 电竞社社长，负责组织校内比赛和跨校赛事。</p>
      <div class="profile-contact"><span>中国 · 北京海淀</span>${contactMethods()}</div>
    </div>
    ${profilePhotos()}
  </section>
  <section class="block" id="education" tabindex="-1"><h2>教育背景</h2>
    ${record('2026.09 — 2029.06','北京电影学院 · 硕士研究生','戏剧与影视 · 影视智能制作方向（在读）','获北京电影学院研究生学业奖学金。')}
    ${record('2022.09 — 2026.06','北京电影学院 · 本科','艺术学学士 · 影视技术专业','参与“虚境探影新引擎”影视摄影虚拟仿真创业项目，撰写商业计划书。创业项目获得 2024 年“挑战杯”首都大学生创业计划竞赛铜奖，入选第三届“京彩大创”百强创业团队。')}
  </section>
  <section class="block" id="internships" tabindex="-1"><h2>实习经历</h2>
    ${record('2025.10 — 2025.12','爱奇艺 · 帧绮映画 MAX 调光实验室','后期实习生','参与 10 余部影视作品的杜比视界与 HDR 版本画质质检，累计参与 300 多集剧集。制作两支老片重制对比样片，协助编写超高清 HDR 介质验收标准。')}
    ${record('2024.09 — 2024.10','银幕文学 AIGC','运营实习生','参与文学改编项目的自媒体账号搭建与日常运营，协助推广短片、申报奖项，引导观众阅读原著。')}
  </section>
  ${profileSkills()}`;
}
function storyVisual(item,lazy){
  const still=photo(item.image,item.alt,lazy);
  const playable=Object.hasOwn(demos,item.image);
  if(!playable){
    if(item.caption){
      const trailer=item.trailer;
      const link=trailer?`<a class="trailer-link" href="${trailer.href}" target="_blank" rel="noopener noreferrer" aria-label="观看${trailer.title}官方预告片，在哔哩哔哩新标签页打开">
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 1.5 14 8 3 14.5Z"/></svg>官方预告片<span>B站</span>
      </a>`:'';
      return `<figure class="set-photo">${still}<figcaption><span>${item.caption}</span>${link}</figcaption></figure>`;
    }
    return eventVisual(item,lazy) || `<figure>${still}</figure>`;
  }
  const thesis=item.image==='credits';
  const captions={farewell:'从赛博街巷到 CG 幻境',shore:'济州岛的海岸与风车',stills:'河滩、废品站与山间夜色'};
  const times={credits:'00:38',farewell:'00:15.9',shore:'00:25.6',stills:'00:24.5'};
  const seconds=times[item.image];
  const trailer=item.image==='shore';
  const kind=thesis?'演示片段':trailer?'航拍预告':'精选片段';
  return `<figure class="demo" data-clip="${item.image}">
    <div class="screen">
      <button type="button" class="preview" aria-label="播放${item.title}${kind}">
        ${still}
        <span class="play-pill"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.3 21 12 6 20.7Z" fill="currentColor"/></svg>播放${thesis?' Demo':trailer?'预告':'片段'}<small>${seconds}</small></span>
      </button>
      <video hidden playsinline controls preload="none" aria-label="${item.title}${kind}"></video>
    </div>
    ${thesis?'<figcaption>《情书》与《甲方乙方》字幕对比<span>左侧修复前 · 右侧修复后</span></figcaption>':'<figcaption>'+captions[item.image]+'<span>'+kind+'</span></figcaption>'}
    <p class="clip-message" role="status" hidden></p>
  </figure>`;
}
function wirePlayers(){
  const clips=$$('.demo');
  for(const figure of clips){
    const video=figure.querySelector('video');
    const preview=figure.querySelector('.preview');
    const status=figure.querySelector('.clip-message');
    const fail=()=>{
      if(!figure.isConnected)return;
      video.hidden=true;preview.hidden=false;status.hidden=false;
      status.textContent='当前浏览器未能播放视频。请尝试用 Safari 或 Chrome 打开下载的网页，也可以查看项目的百度网盘链接。';
    };
    video.addEventListener('play',()=>{
      for(const other of clips)if(other!==figure)other.querySelector('video').pause();
    });
    video.addEventListener('error',fail);
    preview.addEventListener('click',()=>{
      preview.hidden=true;video.hidden=false;status.hidden=true;
      video.src=demos[figure.dataset.clip];
      const play=video.play();
      if(play)play.catch(err=>{
        if(err.name==='AbortError'||!figure.isConnected)return;
        if(err.name==='NotAllowedError'){
          status.hidden=false;
          status.textContent='请点击播放器中的播放键。';
        }else fail();
      });
      video.focus({preventScroll:true});
    });
  }
}
function pauseClips(){
  $$('.demo video').forEach(player=>player.pause());
}
function mediaStories(items,kind){
  return items.map((item,i)=>`<article class="story ${kind}">
   ${storyVisual(item,i>0)}
   <div class="story-info">
    <div class="meta"><span>${item.category}</span><span class="date">${item.date}</span></div>
    <h2>${item.title}</h2>${item.role?`<div class="role">${item.role}</div>`:''}
    ${item.facts?quickFacts(item.facts):''}
    <p>${item.text}</p>
    ${item.projects?`<p>${item.projects}</p>`:''}
    ${item.awards?`<ul class="film-awards">${item.awards.map(award=>`<li>${award}</li>`).join('')}</ul>`:''}
    ${kind==='film-story'?planLink(item.image):''}
    ${item.image==='iqoo'?`<button class="campus-jump" type="button" data-gallery="events" data-start="${eventPhotos.findIndex(([key])=>key==='autumn')}">查看北电校级赛现场</button>`:''}
    ${item.url?`<a class="work-link" target="_blank" rel="noopener noreferrer" href="https://pan.baidu.com/s/${item.url}?pwd=1234" aria-label="${item.title}，${item.label}，在百度网盘中打开">${item.label}<small>百度网盘</small></a>`:''}
   </div>
  </article>`).join('');
}
function filmPage(){
 return `<section class="featured">${mediaStories(films.slice(0,1),'film-story')}</section>
 <section class="block selected-films"><h2>影视项目</h2>
 ${mediaStories(films.slice(1),'film-story')}</section>`;
}
function campusGallery(){
  // Match the height of each pair without cropping either collage.
  let html='';
  for(let i=0;i<campusEvents.length;i+=2){
    const row=campusEvents.slice(i,i+2);
    const columns=row.map(({image})=>{
      const [w,h]=photoSize[image];
      return (w/h).toFixed(5)+'fr';
    }).join(' ');
    html+=`<div class="event-grid campus-grid" style="--columns:${columns}">${mediaStories(row,'event-story')}</div>`;
  }
  return html;
}
function esportsPage(){
 return `<section class="club">
  <h2>北京电影学院 ES 电竞社 · 社长</h2>
  <p class="lead">2025 年 10 月起，我从零搭建并运营 5 个电竞社群，负责招募选手、安排赛程、协调场地和落实品牌合作。社团获评北京电影学院 2025 学年优秀学生社团。</p>
  ${workGallery()}
  ${quickFacts([['600+','社群成员'],['1,000+','校内赛参与人次'],['11 场','校内赛事'],['5 场','职业联赛线下观赛'],['1 万元+','品牌赞助总价值']])}
 </section>
 <section class="block"><h2>跨校赛事</h2>
  <div class="event-grid">${mediaStories(events,'event-story')}</div>
 </section>
 <section class="block"><h2>任职与合作</h2>
  ${record('2026.12 — 至今','北京电子竞技高校联盟','主席团成员 · 宣发分主席','我负责高盟新媒体账号的规划与运营，策划日常选题，撰写、排版并推送原创文章。我指导宣发团队设计和制作线上线下物料，跟进内容质量与传播效果。<br><br><strong>宣发工作指标</strong><br>① 内容发布前须经高盟会务组一致审核通过。<br>② 按活动执行节点安排物料交付和内容发布，确保宣发与活动进度同步。<br>③ 每周更新各平台账号，保持账号活跃。')}
  ${record('2025.10','北京电子竞技高校联盟','赛事制作组成员 · 解说席导演','直播期间，我与导播、游戏观战（OB）等团队实时沟通，协调解说席与比赛画面的切换，保障直播顺利进行。')}
  ${record('2025.10 — 至今','北京电影学院 ES 电竞社','社长','合作品牌包括 iQOO、一加、荣耀、Acer 宏碁掠夺者和腾讯游戏。合作俱乐部包括 TES 滔搏电子竞技俱乐部、XLG 无畏契约电竞俱乐部。')}
 </section>
 <section class="block"><h2>校内活动现场</h2>
  ${campusGallery()}
  <p class="more-campus">除了《王者荣耀》，社团还举办了《无畏契约》校园娱乐赛和《第五人格》秋季校园赛。</p>
 </section>
 <section class="block"><h2>玩家经历</h2>
 ${record('王者荣耀','活跃 10 年以上','巅峰赛最高 2159 分，排位最高 176 星，游走 60 段。')}
 ${record('洛克王国手游','收集与对战','每赛季完成异色全收集，PVP 达到大师段位。')}</section>`;
}
function profileSkills(){
 return `<section class="block" id="skills" tabindex="-1"><h2>个人评价与技能</h2>
 <div class="reflection"><div><h3>我习惯先把流程走一遍。</h3>
 <p>在片场，我会先和摄影确认录制参数，再测试素材能不能顺利交到后期。做赛事时，我也会让选手、裁判和导播一起彩排，找出最容易卡住的环节。</p>
 <p>遇到重复又费时的工作，我喜欢试着写个程序。毕业设计里，我把滚动字幕拼接、文字识别和重新渲染串起来，最后回到原片上，逐段检查闪烁和抖动有没有改善。</p></div>
 <figure>${photo('capture','虚拟制作项目中进行动作捕捉的工作现场')}<figcaption>《告别》· 动作捕捉现场</figcaption></figure></div></section>
 <section class="block"><h2>专业技能</h2>
 ${record('开发与图像处理','Python、C++、Qt','OpenCV、PaddleOCR','开发过 Qt 视频播放器，也用 Python 完成片尾滚动字幕修复程序。')}
 ${record('影视与虚拟制作','UE5、DaVinci Resolve、Photoshop','Maya、光学动捕、摄影机跟踪与绿幕合成','从拍摄前的摄影机与存储测试，到现场素材管理、代理转码和后期交接，熟悉剧组的数字影像工作流程。')}
 ${record('赛事与内容运营','赛事策划、社群运营、品牌对接','个人账号全平台累计粉丝 4,000+，阅读量 50 万+，点赞与收藏合计 2 万+。')}
 ${record('AI 辅助','ChatGPT、Gemini、豆包','用于梳理赛事策划方案和辅助编写、出场地渲染图、制作赛事海报、调试修复程序。')}
 </section>
 <div class="skill-images">${[['game','UE5 闯关游戏'],['digital','数字人制作'],['composite','摄影机跟踪与合成']].map(([img,title])=>`<figure>${photo(img,title)}<figcaption>${title}</figcaption></figure>`).join('')}</div>`;
}
const pages = {about:aboutPage,film:filmPage,esports:esportsPage};
const home=$('#home'),detail=$('#detail'),menu=$('#menu'),contact=$('#contact');
function closeModals(){
  if($('#viewer')?.open) $('#viewer').close();
  if(menu.open) menu.close();
  if(contact.open) contact.close();
}
function showPage(moveFocus=false){
  const hash=location.hash.slice(1);
  const profileSection=['education','internships','skills'].includes(hash);
  const id=profileSection?'about':Object.hasOwn(pages,hash)?hash:'home';
  const isHome=id==='home';
  pauseClips();
  closeModals();
  document.title=isHome?'胡晨宇 · 个人作品集':titles[id][0]+' · 胡晨宇';
  home.hidden=!isHome;
  detail.hidden=isHome;
  $('.home-link').hidden=isHome;
  $('.jump-links').innerHTML=links(id,true);
  if(detail.dataset.section!==id){
    detail.innerHTML=isHome?'':header(id)+pages[id]()+`<nav class="other-sections" aria-label="继续浏览">${links(id)}</nav>`;
    detail.dataset.section=id;
    if(id==='film') wirePlayers();
  }
  const target=profileSection?document.getElementById(hash):null;
  if(moveFocus)(target|| (isHome?home:detail)).focus({preventScroll:true});
  if(target) target.scrollIntoView({block:'start'});
  else window.scrollTo(0,0);
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>showPage(true));
$$('[data-modal]').forEach(btn=>btn.addEventListener('click',()=>{
  pauseClips();
  contact.querySelector('.copy-status').textContent='';
  document.getElementById(btn.dataset.modal).showModal();
}));
$$('#menu, #contact').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.addEventListener('click',event=>{
    if(event.target.closest('a')){dialog.close();return}
    const rect=dialog.getBoundingClientRect();
    if(event.target===dialog&&(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom))dialog.close();
  });
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!$('#viewer')?.open&&!document.fullscreenElement&&!menu.open&&!contact.open&&!detail.hidden)location.hash='home';
});
$('#contact-methods').innerHTML=contactMethods();
document.addEventListener('click',async event=>{
 const button=event.target.closest('.copy-contact');
 if(!button)return;
 const row=button.closest('.contact-row'), value=row.querySelector('.contact-value');
 const label=row.querySelector('dt').textContent;
 const status=button.closest('.contact-list').querySelector('.copy-status');
 let copied=false;
 try{await navigator.clipboard.writeText(value.textContent);copied=true}
 catch{
   const range=document.createRange();
   range.selectNodeContents(value);
   const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
   try{copied=document.execCommand('copy')}catch{}
   if(copied)sel.removeAllRanges();
 }
 status.textContent=copied?label+'已复制':'已选中'+label+'，请手动复制。';
 const feedback=status.textContent;
 clearTimeout(status._timer);
 if(copied)status._timer=setTimeout(()=>{if(status.textContent===feedback)status.textContent=''},2200);
});
const clock = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function tick(){$('#clock').textContent=clock.format(new Date())}
tick();setInterval(tick,1000);
showPage();
