(function(){
  var SEARCH = [{"code": "P01", "title": "初入燕园 · 新生一站式办事指南", "url": "home", "path": "首页"}, {"code": "P0201", "title": "校园地图与场所指引", "url": "p0201", "path": "校园生活类"}, {"code": "P0202", "title": "生活服务", "url": "p0202", "path": "校园生活类"}, {"code": "P0203", "title": "饮食与日常消费", "url": "p0203", "path": "校园生活类"}, {"code": "P0204", "title": "收寄快递", "url": "p0204", "path": "校园生活类"}, {"code": "P0205", "title": "校园网络与数字工具", "url": "p0205", "path": "校园生活类"}, {"code": "P0206", "title": "校内出行", "url": "p0206", "path": "校园生活类"}, {"code": "P020201", "title": "洗衣", "url": "p020201", "path": "校园生活类"}, {"code": "P020202", "title": "饮水", "url": "p020202", "path": "校园生活类"}, {"code": "P020203", "title": "电费缴纳", "url": "p020203", "path": "校园生活类"}, {"code": "P020301", "title": "食堂就餐", "url": "p020301", "path": "校园生活类"}, {"code": "P020302", "title": "校园卡使用", "url": "p020302", "path": "校园生活类"}, {"code": "P020501", "title": "账号激活", "url": "p020501", "path": "校园生活类"}, {"code": "P020502", "title": "网费缴纳", "url": "p020502", "path": "校园生活类"}, {"code": "P020503", "title": "接入校园网", "url": "p020503", "path": "校园生活类"}, {"code": "P020504", "title": "跑步打卡", "url": "p020504", "path": "校园生活类"}, {"code": "P020601", "title": "共享单车", "url": "p020601", "path": "校园生活类"}, {"code": "P020602", "title": "电动车充电", "url": "p020602", "path": "校园生活类"}, {"code": "P050101", "title": "社团分类", "url": "p050101", "path": "社团活动类"}, {"code": "P050102", "title": "社团简介与活动", "url": "p050102", "path": "社团活动类"}, {"code": "P050103", "title": "社团招新", "url": "p050103", "path": "社团活动类"}, {"code": "P050201", "title": "电影与演出", "url": "p050201", "path": "社团活动类"}, {"code": "P050202", "title": "体育赛事", "url": "p050202", "path": "社团活动类"}, {"code": "P050203", "title": "校园文化", "url": "p050203", "path": "社团活动类"}, {"code": "P050301", "title": "志愿服务", "url": "p050301", "path": "社团活动类"}, {"code": "P050302", "title": "志愿时长认定", "url": "p050302", "path": "社团活动类"}, {"code": "P050303", "title": "暑期社会实践", "url": "p050303", "path": "社团活动类"}, {"code": "P050401", "title": "组织介绍与分类", "url": "p050401", "path": "社团活动类"}, {"code": "P050402", "title": "组织招新", "url": "p050402", "path": "社团活动类"}, {"code": "P05", "title": "社团活动类", "url": "p05", "path": "社团活动类"}, {"code": "P0501", "title": "社团信息", "url": "p0501", "path": "社团活动类"}, {"code": "P0502", "title": "校园活动", "url": "p0502", "path": "社团活动类"}, {"code": "P0503", "title": "志愿实践与社会实践", "url": "p0503", "path": "社团活动类"}, {"code": "P0504", "title": "学生组织", "url": "p0504", "path": "社团活动类"}, {"code": "P0505", "title": "校园周边", "url": "p0505", "path": "社团活动类"}, {"code": "P0601", "title": "人际交往与同伴融入", "url": "p0601", "path": "人际适应与成长类"}, {"code": "P0602", "title": "时间管理与生活规划", "url": "p0602", "path": "人际适应与成长类"}, {"code": "P0603", "title": "宿舍关系与矛盾处理", "url": "p0603", "path": "人际适应与成长类"}, {"code": "P0604", "title": "心理支持与校内资源", "url": "p0604", "path": "人际适应与成长类"}, {"code": "P060101", "title": "人际交往指南", "url": "p060101", "path": "人际适应与成长类"}, {"code": "P060102", "title": "学习搭档与小组合作", "url": "p060102", "path": "人际适应与成长类"}, {"code": "P060201", "title": "时间管理指南", "url": "p060201", "path": "人际适应与成长类"}, {"code": "P060202", "title": "学习与生活平衡", "url": "p060202", "path": "人际适应与成长类"}, {"code": "P060301", "title": "室友相处", "url": "p060301", "path": "人际适应与成长类"}, {"code": "P060302", "title": "矛盾处理与求助", "url": "p060302", "path": "人际适应与成长类"}, {"code": "P060401", "title": "心理咨询资源", "url": "p060401", "path": "人际适应与成长类"}, {"code": "P060402", "title": "心理咨询预约流程", "url": "p060402", "path": "人际适应与成长类"}, {"code": "P03", "title": "学习学业类", "url": "p03", "path": "学习学业类", "keys": "学习 学业 课程 教学 图书馆 科研 竞赛 语言 考试 实践 就业"}, {"code": "P0301", "title": "课程学习与教学管理", "url": "p0301", "path": "学习学业类", "keys": "课程 选课 教学 培养方案 学分 考试 缓考 退课"}, {"code": "P0302", "title": "图书馆与学习资源", "url": "p0302", "path": "学习学业类", "keys": "图书馆 自习 学习资源 借阅"}, {"code": "P0303", "title": "学业发展与科研竞赛", "url": "p0303", "path": "学习学业类", "keys": "专业 学业规划 科研 导师 竞赛 讲座"}, {"code": "P0304", "title": "语言学习与考试", "url": "p0304", "path": "学习学业类", "keys": "四六级 英语 语言 考试 托福 雅思"}, {"code": "P0305", "title": "实践与职业发展", "url": "p0305", "path": "学习学业类", "keys": "实习 就业 职业 实践"}, {"code": "P030101", "title": "选课与课程信息查询", "url": "p030101", "path": "学习学业类", "keys": "选课 课程 教务 退课 补选"}, {"code": "P030102", "title": "培养方案查询", "url": "p030102", "path": "学习学业类", "keys": "培养方案 学分 课程设置"}, {"code": "P030103", "title": "新生衔接课程", "url": "p030103", "path": "学习学业类", "keys": "新生 衔接课 先修"}, {"code": "P030104", "title": "课程调整与特殊考核事务", "url": "p030104", "path": "学习学业类", "keys": "中期退课 pnp 缓考 特殊考核"}, {"code": "P030201", "title": "图书馆资源使用", "url": "p030201", "path": "学习学业类", "keys": "图书馆 借书 数据库 文献"}, {"code": "P030202", "title": "自习场所查找", "url": "p030202", "path": "学习学业类", "keys": "自习 空教室 图书馆 座位"}, {"code": "P030301", "title": "专业选择与学业规划", "url": "p030301", "path": "学习学业类", "keys": "转专业 专业选择 学业规划"}, {"code": "P030302", "title": "本科生科研与导师联系", "url": "p030302", "path": "学习学业类", "keys": "科研 本科生科研 导师"}, {"code": "P030303", "title": "学科竞赛信息", "url": "p030303", "path": "学习学业类", "keys": "竞赛 学科竞赛 比赛"}, {"code": "P030304", "title": "学术讲座参与", "url": "p030304", "path": "学习学业类", "keys": "讲座 学术讲座"}, {"code": "P04", "title": "办事服务类", "url": "p04", "path": "办事服务类", "keys": "办事 服务 学籍 助学 保障 党团 缴费 报销 校园卡 户籍 医疗 证明 请假 集体户"}, {"code": "P0401", "title": "学籍注册与教学事务", "url": "p0401", "path": "办事服务类", "keys": "学籍 异动 教务 休学 复学 退学 证明 请假"}, {"code": "P0402", "title": "助学金与保障", "url": "p0402", "path": "办事服务类", "keys": "助学金 保障 公费医疗 就医 报销"}, {"code": "P0403", "title": "党团组织关系转接", "url": "p0403", "path": "办事服务类", "keys": "党团 组织 关系 转出 转入"}, {"code": "P0404", "title": "财务缴费与报销", "url": "p0404", "path": "办事服务类", "keys": "财务 缴费 报销 学宿费 公费资金"}, {"code": "P0405", "title": "校园卡与信息化服务", "url": "p0405", "path": "办事服务类", "keys": "校园卡 信息化 挂失 补办 异常"}, {"code": "P0406", "title": "户籍与集体户管理", "url": "p0406", "path": "办事服务类", "keys": "户籍 户口 集体户 迁移"}, {"code": "P040101", "title": "学籍异动的处理方式", "url": "p040101", "path": "办事服务类", "keys": "学籍 异动 休学 复学 转专业 退学"}, {"code": "P040102", "title": "在学证明申请", "url": "p040102", "path": "办事服务类", "keys": "在学 证明 申请 签证"}, {"code": "P040103", "title": "请假的方法", "url": "p040103", "path": "办事服务类", "keys": "请假 事假 病假"}, {"code": "P040201", "title": "助学金申请流程", "url": "p040201", "path": "办事服务类", "keys": "助学金 申请 流程"}, {"code": "P040202", "title": "大学生公费医疗", "url": "p040202", "path": "办事服务类", "keys": "公费 医疗 就医 转诊 报销"}, {"code": "P040301", "title": "团组织关系转出", "url": "p040301", "path": "办事服务类", "keys": "团组织 团员 关系转出"}, {"code": "P040302", "title": "党组织关系转出", "url": "p040302", "path": "办事服务类", "keys": "党组织 党员 关系转出"}, {"code": "P040401", "title": "学宿费缴纳", "url": "p040401", "path": "办事服务类", "keys": "学费 住宿费 缴纳 网上缴费"}, {"code": "P040402", "title": "公费资金报销", "url": "p040402", "path": "办事服务类", "keys": "公费 资金 报销 发票"}, {"code": "P040501", "title": "校园卡挂失", "url": "p040501", "path": "办事服务类", "keys": "校园卡 挂失 丢失"}, {"code": "P040502", "title": "校园卡补办", "url": "p040502", "path": "办事服务类", "keys": "校园卡 补办 费用 证件"}, {"code": "P040503", "title": "校园卡异常处理", "url": "p040503", "path": "办事服务类", "keys": "校园卡 异常 处理"}];
  var views = Array.prototype.slice.call(document.querySelectorAll('.page-view'));
  /* ---------- 页脚来源：按模块分别对应各自原始来源 ---------- */
  var SRC = {
    site:'北京大学官网、北京大学新闻网、校团委、体育教研部、志愿北京、未名BBS、总务部、计算中心、保卫部',
    p02:'北京大学官网、总务部、计算中心、保卫部',
    p03:'北京大学各部门官网、《初入燕园》等',
    p04:'北京大学各部门官网、《初入燕园》',
    p05:'北京大学官网、北京大学新闻网、校团委、体育教研部、志愿北京、未名BBS',
    p06:'北京大学官方平台、微信公众号'
  };
  var NAME = {site:'全站',p02:'校园生活类',p03:'学习学业类',p04:'办事服务类',p05:'社团活动类',p06:'人际适应与成长类'};
  /* 人际适应与成长类原始站点为每页单独标注来源 */
  var P06_SRC = {
    '人际交往指南':'北京大学官方微信公众号',
    '学习搭档与小组合作':'北京大学树洞',
    '时间管理指南':'微信公众号等',
    '学习与生活平衡':'北京大学官方公众号等',
    '室友相处':'北京大学官方公众号等',
    '矛盾处理与求助':'微信公众号等',
    '心理咨询资源':'北大官方公众号等',
    '心理咨询预约流程':'北大官方公众号等'
  };
  function srcKey(page){
    if(page==='index'||/^p02/.test(page)) return 'p02';
    if(/^p03/.test(page)) return 'p03';
    if(/^p04/.test(page)) return 'p04';
    if(/^p05/.test(page)) return 'p05';
    if(/^p06/.test(page)) return 'p06';
    return 'site';
  }
  function setFooter(page, title){
    var tag=document.getElementById('foot-tag'), el=document.getElementById('foot-source');
    if(!tag||!el) return;
    var k=srcKey(page);
    tag.textContent=NAME[k];
    el.textContent=(k==='p06'&&P06_SRC[title])?P06_SRC[title]:SRC[k];
  }
  function parseHash(){
    var h=(location.hash||'').replace(/^#\/?/,'');
    var p=h.split('!');
    return {page:p[0]||'home', anchor:p[1]||''};
  }
  function navOn(page){
    document.getElementById('nav-home').classList.toggle('active', page==='home'||page==='site-map'||page==='about');
    document.getElementById('nav-p02').classList.toggle('active', page==='index'||/^p02/.test(page));
    document.getElementById('nav-p03').classList.toggle('active', page==='p03'||/^p03/.test(page));
    document.getElementById('nav-p05').classList.toggle('active', /^p05/.test(page));
    document.getElementById('nav-p04').classList.toggle('active', page==='p04'||/^p04/.test(page));
    document.getElementById('nav-p06').classList.toggle('active', page==='p06'||/^p06/.test(page));
  }
  function show(){
    var info=parseHash(), t=document.getElementById('view-'+info.page);
    if(!t){ info.page='home'; t=document.getElementById('view-home'); }
    views.forEach(function(v){v.classList.toggle('active', v===t);v.removeAttribute('data-module');});
    document.body.setAttribute('data-theme', srcKey(info.page));
    if(['index','p03','p04','p05','p06'].indexOf(info.page)>=0) t.setAttribute('data-module','');
    var dt=t.getAttribute('data-title')||'';
    document.title='初入燕园 · '+dt;
    navOn(info.page);
    setFooter(info.page, dt);
    window.scrollTo(0,0);
    if(info.anchor){
      var el=document.getElementById(info.anchor);
      if(el) setTimeout(function(){el.scrollIntoView({behavior:'smooth'});},60);
    }
  }
  window.addEventListener('hashchange',show);
  show();
  /* ---------- 封面首页：点击进入网站 ---------- */
  var cover=document.getElementById('cover');
  var coverEnter=document.getElementById('cover-enter');
  if(cover&&coverEnter){
    coverEnter.addEventListener('click',function(){
      cover.classList.add('hidden');
      document.body.style.overflow='';
      if(!location.hash||location.hash==='#'||location.hash==='#/'){
        location.hash='#/home';
      } else {
        show();
      }
      window.scrollTo(0,0);
    });
  }
  // 搜索
  var input=document.querySelector('.header-search input');
  var panel=document.querySelector('.search-panel');
  if(input&&panel){
    input.addEventListener('input',function(){
      var q=(input.value||'').trim().toLowerCase();
      if(!q){panel.classList.remove('show');panel.innerHTML='';return;}
      var hit=SEARCH.filter(function(x){
        return (x.title+' '+x.code+' '+x.path+' '+(x.keys||'')).toLowerCase().indexOf(q)>=0;
      }).slice(0,12);
      if(!hit.length){panel.innerHTML='<div class="sp-empty">未找到相关页面</div>';panel.classList.add('show');return;}
      panel.innerHTML=hit.map(function(x){
        return '<a href="#/'+x.url+'"><b>'+x.title+'</b><span>'+x.path+' · '+x.code+'</span></a>';
      }).join('');
      panel.classList.add('show');
    });
    document.addEventListener('click',function(ev){
      if(!ev.target.closest('.header-search')) panel.classList.remove('show');
    });
  }
  // 人际类展开按钮
  document.addEventListener('click',function(ev){
    var b=ev.target.closest('.expand-btn');
    if(!b) return;
    var body=document.getElementById('body-'+b.getAttribute('data-expand'));
    if(!body) return;
    var open=body.hasAttribute('hidden');
    if(open) body.removeAttribute('hidden'); else body.setAttribute('hidden','');
    b.setAttribute('aria-expanded', open?'true':'false');
    b.textContent=open?'收起内容':'具体内容展开';
    var card=b.closest('.item');
    if(card) card.classList.toggle('expanded', open);
  });
})();
