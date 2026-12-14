/* ========== 初入燕园 · 校园生活类 全局脚本 ========== */
(function () {
  "use strict";

  /* ---------- 全站搜索索引 ---------- */
  var SEARCH_INDEX = [
    { code: "P02",     title: "校园生活类",       url: "#/index",   path: "首页 > 校园生活类", keys: "生活 校园 地图 食堂 快递 网络 出行 洗衣 饮水 电费 校园卡" },
    { code: "P0201",   title: "校园地图与场所指引", url: "#/p0201",   path: "首页 > 校园生活类 > 校园地图与场所指引", keys: "地图 场所 教学楼 图书馆 开放时间 路线 导航 位置" },
    { code: "P0202",   title: "生活服务",         url: "#/p0202",   path: "首页 > 校园生活类 > 生活服务", keys: "洗衣 饮水 电费 宿舍 洗衣机" },
    { code: "P0203",   title: "饮食与日常消费",    url: "#/p0203",   path: "首页 > 校园生活类 > 饮食与日常消费", keys: "食堂 就餐 校园卡 消费 支付" },
    { code: "P0204",   title: "收寄快递",         url: "#/p0204",   path: "首页 > 校园生活类 > 收寄快递", keys: "快递 近邻宝 取件 寄件 取件码 34楼" },
    { code: "P0205",   title: "校园网络与数字工具", url: "#/p0205",   path: "首页 > 校园生活类 > 校园网络与数字工具", keys: "校园网 账号激活 网费 网络接入 跑步打卡" },
    { code: "P0206",   title: "校内出行",         url: "#/p0206",   path: "首页 > 校园生活类 > 校内出行", keys: "共享单车 电动车 充电 骑行 出行" },
    { code: "P020201", title: "洗衣",             url: "#/p020201", path: "首页 > 校园生活类 > 生活服务 > 洗衣", keys: "洗衣 洗衣机 洗衣房 海乐生活 45甲 36楼 40楼" },
    { code: "P020202", title: "饮水",             url: "#/p020202", path: "首页 > 校园生活类 > 生活服务 > 饮水", keys: "饮水 直饮水 饮水点 教学楼 宿舍 图书馆" },
    { code: "P020203", title: "电费缴纳",         url: "#/p020203", path: "首页 > 校园生活类 > 生活服务 > 电费缴纳", keys: "电费 缴费 充值 宿舍用电 动力中心" },
    { code: "P020301", title: "食堂就餐",         url: "#/p020301", path: "首页 > 校园生活类 > 饮食与日常消费 > 食堂就餐", keys: "食堂 家园 农园 燕南 学一 佟园 勺园 营业时间 早餐 午餐 晚餐" },
    { code: "P020302", title: "校园卡使用",       url: "#/p020302", path: "首页 > 校园生活类 > 饮食与日常消费 > 校园卡使用", keys: "校园卡 刷卡 充值 门禁 校医院 折扣" },
    { code: "P020501", title: "账号激活",         url: "#/p020501", path: "首页 > 校园生活类 > 校园网络与数字工具 > 账号激活", keys: "账号 激活 学号 初始密码 门户 绑定手机号" },
    { code: "P020502", title: "网费缴纳",         url: "#/p020502", path: "首页 > 校园生活类 > 校园网络与数字工具 > 网费缴纳", keys: "网费 10元 充值 支付宝 微信 IP网关" },
    { code: "P020503", title: "接入校园网",       url: "#/p020503", path: "首页 > 校园生活类 > 校园网络与数字工具 > 接入校园网", keys: "有线 无线 PKU SSID IP网关 its 网络服务" },
    { code: "P020504", title: "跑步打卡",         url: "#/p020504", path: "首页 > 校园生活类 > 校园网络与数字工具 > 跑步打卡", keys: "跑步 打卡 体育 运动 次数 里程" },
    { code: "P020601", title: "共享单车",         url: "#/p020601", path: "首页 > 校园生活类 > 校内出行 > 共享单车", keys: "共享单车 美团 扫码 骑行 还车 停车" },
    { code: "P020602", title: "电动车充电",       url: "#/p020602", path: "首页 > 校园生活类 > 校内出行 > 电动车充电", keys: "电动车 充电 充电点 安全 保卫部" }
  ];

  /* ---------- 提示浮层 ---------- */
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  }

  /* ---------- 高德地图跳转（无需 Key，URI 方式） ---------- */
  function amapSearchUrl(keyword) {
    return "https://uri.amap.com/search?keyword=" + encodeURIComponent(keyword);
  }
  function amapNavUrl(from, to) {
    return "https://uri.amap.com/navigation?from=" + encodeURIComponent(from) +
      "&to=" + encodeURIComponent(to) + "&mode=walk&src=workbuddy";
  }
  // 为所有带 data-amap-link 的元素绑定跳转
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("[data-amap-link]") : null;
    if (!a) return;
    e.preventDefault();
    var kw = a.getAttribute("data-kw") || a.textContent.trim();
    window.open(amapSearchUrl(kw), "_blank", "noopener");
  });

  /* ---------- 头部搜索 ---------- */
  var searchInput = document.querySelector(".header-search input");
  var searchPanel = document.querySelector(".search-panel");
  if (searchInput && searchPanel) {
    function renderPanel(q) {
      q = (q || "").trim().toLowerCase();
      if (!q) { searchPanel.classList.remove("open"); return; }
      var hits = SEARCH_INDEX.filter(function (p) {
        return (p.title + " " + p.keys + " " + p.code).toLowerCase().indexOf(q) !== -1;
      });
      var html = hits.length
        ? hits.map(function (p) {
            return '<a class="hit" href="' + p.url + '"><span class="p-code">' + p.code + "</span>" +
              p.title + '<span class="p-path">' + p.path + "</span></a>";
          }).join("")
        : '<div class="empty">未找到相关页面，换个关键词试试</div>';
      // 追加"在高德地图搜索"入口
      html += '<a class="hit amap-hit" href="' + amapSearchUrl("北京大学 " + (q)) + '" target="_blank" rel="noopener">' +
        '<span class="p-code">高德</span>在高德地图搜索「' + q + '」</a>';
      searchPanel.innerHTML = html;
      searchPanel.classList.add("open");
    }
    searchInput.addEventListener("input", function () { renderPanel(this.value); });
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = searchPanel.querySelector(".hit");
        if (first) window.location.href = first.getAttribute("href");
      }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".header-search")) searchPanel.classList.remove("open");
    });
  }

  /* ---------- 未建设模块提示 ---------- */
  document.querySelectorAll(".main-nav a.disabled").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      toast("「" + a.textContent + "」属于其他信息模块，本站点仅包含「校园生活类」内容");
    });
  });

  /* ---------- 时间工具 ---------- */
  function nowMinutes() {
    var d = new Date();
    return d.getHours() * 60 + d.getMinutes();
  }
  function parseHM(s) {
    var p = s.split(":");
    return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
  }
  // windows: "06:50-08:30;11:00-13:30"
  function statusOf(windows) {
    var now = nowMinutes();
    var soon = null;
    var parts = windows.split(";");
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i].trim().split("-");
      if (seg.length !== 2) continue;
      var s = parseHM(seg[0]), e = parseHM(seg[1]);
      if (now >= s && now <= e) return "open";
      if (s > now && s - now <= 60) soon = "soon";
    }
    return soon || "closed";
  }

  /* ========== P0201 校园地图与场所指引 ========== */
  var placeChips = document.querySelector(".chips[data-filter='places']");
  if (placeChips) {
    var placeCards = document.querySelectorAll(".place-card");
    placeChips.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        placeChips.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("on"); });
        chip.classList.add("on");
        var cat = chip.getAttribute("data-cat");
        placeCards.forEach(function (card) {
          card.style.display = (cat === "all" || card.getAttribute("data-cat") === cat) ? "" : "none";
        });
      });
    });
  }

  // 开放时间：类型筛选
  var openType = document.getElementById("openType");
  if (openType) {
    var TYPE_KEYS = { "教学楼": "教学楼", "食堂": "食堂", "图书馆": "图书馆", "运动场馆": "运动场馆" };
    openType.addEventListener("change", function () {
      var kw = TYPE_KEYS[openType.value];
      document.querySelectorAll("#openTable tbody tr").forEach(function (tr) {
        var match = !kw || tr.querySelector("td").textContent.indexOf(kw) !== -1;
        tr.setAttribute("data-type-hide", match ? "" : "1");
        var hiddenByNow = document.getElementById("openNow").checked &&
          statusOf(tr.getAttribute("data-windows")) !== "open";
        tr.style.display = (!match || hiddenByNow) ? "none" : "";
      });
    });
  }

  // 开放时间：仅看当前开放
  var openNow = document.getElementById("openNow");
  if (openNow) {
    openNow.addEventListener("change", function () {
      document.querySelectorAll("#openTable tbody tr").forEach(function (tr) {
        var st = statusOf(tr.getAttribute("data-windows"));
        tr.querySelector(".status").className = "status " + st;
        tr.querySelector(".status").textContent =
          st === "open" ? "当前开放" : st === "soon" ? "即将开放" : "已关闭 / 未到时段";
        var typeHidden = tr.getAttribute("data-type-hide") === "1";
        tr.style.display = (typeHidden || (openNow.checked && st !== "open")) ? "none" : "";
      });
    });
    // 初始渲染状态
    document.querySelectorAll("#openTable tbody tr").forEach(function (tr) {
      var st = statusOf(tr.getAttribute("data-windows"));
      tr.querySelector(".status").className = "status " + st;
      tr.querySelector(".status").textContent =
        st === "open" ? "当前开放" : st === "soon" ? "即将开放" : "已关闭 / 未到时段";
    });
  }

  // 常用路线查询
  var routeBtn = document.getElementById("routeBtn");
  if (routeBtn) {
    var ROUTES = {
      "二教|家园食堂": { walk: "约9分钟", bike: "约3分钟", note: "午餐时段路上人流量较大，建议错峰出行。" },
      "家园食堂|二教": { walk: "约9分钟", bike: "约3分钟", note: "午间下课顺路就餐，注意避让骑行车辆。" },
      "理教|图书馆":   { walk: "约3分钟", bike: "约1分钟", note: "距离很近，建议步行。" },
      "图书馆|理教":   { walk: "约3分钟", bike: "约1分钟", note: "距离很近，建议步行。" },
      "宿舍区|近邻宝快递站": { walk: "约6分钟", bike: "约2分钟", note: "快递站位于34楼旁，取件高峰集中在中午与傍晚。" },
      "近邻宝快递站|宿舍区": { walk: "约6分钟", bike: "约2分钟", note: "搬运大件包裹建议使用推车。" },
      "图书馆|农园食堂": { walk: "约10分钟", bike: "约4分钟", note: "晚餐时段人流较多。" },
      "农园食堂|图书馆": { walk: "约10分钟", bike: "约4分钟", note: "晚间请注意路面照明。" },
      "宿舍区|二教": { walk: "约12分钟", bike: "约5分钟", note: "早课高峰建议提前10分钟出门。" },
      "二教|宿舍区": { walk: "约12分钟", bike: "约5分钟", note: "晚自习结束后结伴而行。" }
    };
    routeBtn.addEventListener("click", function () {
      var from = document.getElementById("routeFrom").value;
      var to = document.getElementById("routeTo").value;
      var box = document.getElementById("routeResult");
      if (from === "请选择起点" || to === "请选择终点") {
        box.innerHTML = '<div class="card"><p class="desc">请先选择起点与终点，再查询路线。</p></div>'; return;
      }
      if (from === to) { box.innerHTML = '<div class="card"><p class="desc">起点与终点相同，请重新选择。</p></div>'; return; }
      var r = ROUTES[from + "|" + to];
      // 单文件版使用路由链接，多页版使用页内锚点
      var mapHref = document.querySelector(".page-view") ? "#/p0201!mapTop" : "#mapTop";
      var navLink = '<a class="amap-link" href="' + amapNavUrl("北京大学 " + from, "北京大学 " + to) +
        '" target="_blank" rel="noopener">用高德导航 ↗</a>';
      box.innerHTML = r
        ? '<div class="card"><h3>' + from + " → " + to + '</h3><p class="desc">步行' + r.walk +
          "、骑行" + r.bike + "。" + r.note +
          '</p><a class="link" href="' + mapHref + '">在地图上查看</a>　' + navLink + '</div>'
        : '<div class="card"><h3>' + from + " → " + to + '</h3><p class="desc">暂未收录该路线的实测数据，' +
          "可参考上方校园地图总览自行规划，或使用高德地图等导航工具。</p>" + navLink + "</div>";
    });
  }

  /* ========== P020301 食堂就餐 ========== */
  var hallTable = document.getElementById("hallTable");
  if (hallTable) {
    var kwInput = document.getElementById("hallKw");
    var regionSel = document.getElementById("hallRegion");
    var nowChk = document.getElementById("hallNow");
    var expandBtn = document.getElementById("hallExpand");

    function refreshHall() {
      var kw = (kwInput.value || "").trim().toLowerCase();
      var region = regionSel.value;
      var onlyNow = nowChk.checked;
      hallTable.querySelectorAll("tbody tr").forEach(function (tr) {
        var st = statusOf(tr.getAttribute("data-windows"));
        var badge = tr.querySelector(".status");
        badge.className = "status " + st;
        badge.textContent = st === "open" ? "营业中" : st === "soon" ? "即将供餐" : "已结束 / 未到时段";
        var name = tr.querySelector("td").textContent.toLowerCase();
        var okKw = !kw || name.indexOf(kw) !== -1;
        var okRegion = region === "all" || tr.getAttribute("data-region") === region;
        var okNow = !onlyNow || st === "open";
        var visible = okKw && okRegion && okNow;
        if (tr.classList.contains("extra") && !tr.classList.contains("show")) visible = false;
        tr.style.display = visible ? "" : "none";
      });
    }
    [kwInput, regionSel, nowChk].forEach(function (el) {
      el.addEventListener("input", refreshHall);
      el.addEventListener("change", refreshHall);
    });
    if (expandBtn) {
      expandBtn.addEventListener("click", function () {
        var opened = hallTable.querySelector("tr.extra.show");
        hallTable.querySelectorAll("tr.extra").forEach(function (tr) {
          tr.classList.toggle("show", !opened);
        });
        expandBtn.textContent = opened ? "展开更多食堂 ↓" : "收起更多食堂 ↑";
        refreshHall();
      });
    }
    refreshHall();
  }
})();

/* ===== 单文件版：路由（点击驱动 + hash 兼容） ===== */


/* ===== 高德地图接入：高德优先，图片兜底 =====
 * 使用前：到 https://console.amap.com 申请 Web端(JS API) Key，
 * 将下方 AMAP_KEY 替换成你的 Key（安全密钥在 _AMapSecurityConfig 中配置）。
 * 未配置 Key 或断网时，自动显示静态图。
 */
(function () {
  "use strict";
  var AMAP_KEY = "YOUR_AMAP_KEY";          // TODO: 替换为你的高德 Key
  var AMAP_SECURITY = "YOUR_AMAP_SECURITY"; // TODO: 替换为你的安全密钥（可选，仅 2021-12-02 后创建的 Key 需要）

  if (AMAP_KEY === "YOUR_AMAP_KEY") {
    // 未配置 Key：直接显示静态图
    document.querySelectorAll("[data-amap]").forEach(function (box) {
      box.classList.add("amap-fallback-mode");
    });
    return;
  }

  // 安全密钥（明文方式，仅用于便捷开发）
  window._AMapSecurityConfig = { securityJsCode: AMAP_SECURITY };

  var loaded = false;
  function ensureAmap(cb) {
    if (loaded) { cb(); return; }
    if (window.AMap) { loaded = true; cb(); return; }
    var s = document.createElement("script");
    s.src = "https://webapi.amap.com/maps?v=2.0&key=" + encodeURIComponent(AMAP_KEY);
    s.async = true;
    s.onload = function () { loaded = true; cb(); };
    s.onerror = function () {
      document.querySelectorAll("[data-amap]").forEach(function (box) {
        box.classList.add("amap-fallback-mode");
      });
    };
    document.head.appendChild(s);
  }

  function initBox(box) {
    var canvas = box.querySelector(".amap-canvas");
    if (!canvas || !window.AMap) return;
    var center = (box.getAttribute("data-center") || "116.3046,39.9920").split(",").map(Number);
    var zoom = parseInt(box.getAttribute("data-zoom") || "16", 10);
    var map = new AMap.Map(canvas, {
      zoom: zoom,
      center: center,
      viewMode: "2D"
    });
    // 标注点
    var markersJson = box.getAttribute("data-markers");
    if (markersJson) {
      try {
        var markers = JSON.parse(markersJson);
        markers.forEach(function (m) {
          var mk = new AMap.Marker({
            position: [m.lng, m.lat],
            title: m.name
          });
          mk.setLabel({ content: '<span class="amap-label">' + m.name + "</span>", direction: "top" });
          map.add(mk);
        });
      } catch (e) { /* 忽略标注解析错误 */ }
    }
    box.classList.add("amap-ready");
  }

  var boxes = Array.prototype.slice.call(document.querySelectorAll("[data-amap]"));
  if (!boxes.length) return;

  ensureAmap(function () {
    boxes.forEach(initBox);
  });

  // 单文件版：切换页面视图后，隐藏的地图容器需要重新触发渲染
  window.addEventListener("hashchange", function () {
    setTimeout(function () {
      boxes.forEach(function (box) {
        var canvas = box.querySelector(".amap-canvas");
        if (canvas && box.offsetParent !== null && !box.getAttribute("data-init")) {
          box.setAttribute("data-init", "1");
          initBox(box);
        }
      });
    }, 100);
  });
})();


var MAP_SRC="assets/img/campus-map.jpg";document.querySelectorAll('img[data-map]').forEach(function(i){i.src=MAP_SRC;});
