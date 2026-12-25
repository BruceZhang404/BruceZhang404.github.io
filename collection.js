const $ = (selector) => document.querySelector(selector);
const asset = (id) => "assets/room/" + id + ".webp";
const works = [
  [
    "一人之下",
    "米二",
    "在张楚岚遇见扛着铁锹的冯宝宝之前，他以为爷爷教给他的秘密，藏一辈子就好了。",
    "都市异能",
    "175459",
  ],
  [
    "日月同错",
    "第年秒",
    "把相隔千年的三位求法者放进同一场因果里。翻过一页，刚刚还在发生的事，可能已经成了后人的传说。",
    "奇幻 · 多线叙事",
    "316635",
  ],
  [
    "妖怪名单",
    "糖人家",
    "封夕能看见妖怪。偏偏当他想认真谈一场校园恋爱时，几辈子以前的缘分也一起找上了门。",
    "校园 · 前世今生",
    "144375",
  ],
  [
    "王牌御史",
    "佟遥",
    "白天的同班同学，到了晚上成了维护人妖两界秩序的御史。叶言的打更锣一响，画风随时会跑偏。",
    "搞笑 · 都市奇谈",
    "134362",
  ],
  [
    "JOJO福音",
    "荒木飞吕彦",
    "一顶水手帽，一段消失的记忆。第八部把舞台带回杜王町，这次要找的第一个人，是主角自己。",
    "JOJOLION · 第八部",
    "45021",
  ],
  [
    "亚人",
    "樱井画门 · 三浦追傩（初期原作）",
    "一场车祸后，永井圭发现自己死不了。当死亡能被当作战术反复使用，追捕与逃亡的规则也随之改变。",
    "科幻 · 动作",
    "68451",
  ],
  [
    "蓦然回首",
    "藤本树",
    "校报上的两栏四格漫画，把藤野和京本放在了一起。留意那些伏案画画的背影，还有那段雨中的路。",
    "LOOK BACK · 短篇",
    "342254",
  ],
  [
    "再见绘梨",
    "藤本树",
    "优太用手机拍下母亲最后的日子，又遇见了爱看电影的绘梨。重复的横向分格像一段段剪在一起的胶片。",
    "GOODBYE, ERI · 短篇",
    "377599",
  ],
  [
    "敲响密室之门",
    "青崎有吾",
    "这家侦探事务所没有门铃。敲门之后，倒理负责拆解「怎么做到」，冰雨则追问「为什么要这么做」。",
    "双侦探 · 短篇集",
    "314808",
  ],
  [
    "占星术杀人魔法",
    "岛田庄司",
    "一份画家的手记，一桩悬了四十年的旧案。御手洗洁和石冈和己面对的线索，就摆在读者翻过的书页里。",
    "本格 · 御手洗洁",
    "62120",
  ],
  [
    "罗杰疑案",
    "阿加莎·克里斯蒂",
    "退休的波洛在村里种起了南瓜。富绅罗杰在书房遇害后，邻居谢泼德医生拿起笔，记下了这场调查。",
    "乡村疑案 · 赫尔克里·波洛",
    "397510",
  ],
  [
    "女神异闻录5 皇家版",
    "ATLUS",
    "放学后的东京有两套地图。一套通往咖啡馆、旧书街和朋友的约定，另一套通往扭曲欲望筑成的殿堂。",
    "P5R · 角色扮演",
    "278949",
  ],
  [
    "女神异闻录3 Reload",
    "ATLUS",
    "每天结束时，藏在两天之间的「影时间」才刚刚开始。戴上耳机，从月光馆学园走向塔尔塔罗斯。",
    "P3R · 角色扮演",
    "440141",
  ],
  [
    "如龙0",
    "龙组 · SEGA",
    "1988 年，神室町和苍天堀。桐生一马和真岛吾朗各自为一块小小的空地奔波，街角的卡拉 OK 店却总能让人停下脚步。",
    "YAKUZA 0 · 动作冒险",
    "111824",
  ],
  [
    "如龙 极",
    "龙组 · SEGA",
    "十年后，桐生回到神室町。熟悉的霓虹招牌下，昔日的兄弟已走上另一条路，真岛倒是随时随地都能遇见。",
    "YAKUZA KIWAMI · 动作冒险",
    "155364",
  ],
  [
    "如龙 极2",
    "龙组 · SEGA",
    "从东京到大阪，堂岛之龙遇上关西之龙。停在苍天堀的桥上，河面把两岸的招牌又亮了一遍。",
    "YAKUZA KIWAMI 2 · 动作冒险",
    "223578",
  ],
  [
    "棕色尘埃2",
    "GAMFS N · NEOWIZ",
    "像换卡带一样切换冒险舞台。小镇里可以慢慢逛，进了战斗，就要算好每次击退后敌人会落在哪一格。",
    "BROWN DUST 2 · 策略角色扮演",
    "442666",
  ],
];
const groups = [
  [0, 1, 2, 3, 4, 5, 6, 7],
  [11, 12, 13, 14, 15, 16],
  [8, 9, 10],
];
const gallery = $("dialog"),
  zoom = $("#zoom");
let area, selected;
const last = [0, 11, 8];
function select(id) {
  selected = id;
  last[area] = id;
  const [title, author, note, genre, source] = works[id];
  const game = area === 1;
  const ids = area === 0 ? groups[0].slice(id < 4 ? 0 : 4, id < 4 ? 4 : 8) : groups[area];
  $("#filters").hidden = area !== 0;
  [...$("#filters").children].forEach((b, i) =>
    b.setAttribute("aria-pressed", i === Math.floor(id / 4)),
  );
  $("#art img").src = asset(game ? "wide" + id : id);
  $("#art img").alt = title + (game ? " 宣传图" : " 封面");
  $("#art").classList.toggle("tv", game);
  $("#art").setAttribute("aria-label", game ? "查看游戏封面" : "放大封面");
  $("#info").innerHTML = `<small>${genre}</small><h3>${title}</h3><div>${author}</div><p>${note}</p>
    <a target="_blank" rel="noopener noreferrer" href="https://bgm.tv/subject/${source}">Bangumi 作品页 ↗</a><span class="status">✓ ${["已挂上左侧画框", "已切换电视画面", "已放上右侧书托"][area]}</span>`;
  const focus = $("#items").contains(document.activeElement);
  $("#items").innerHTML = ids
    .map(
      (i) =>
        `<button data-id="${i}" aria-label="${works[i][0]}" title="${works[i][0]}" aria-pressed="${i === id}"><img alt="" src="${asset(i)}"></button>`,
    )
    .join("");
  if (focus) $('#items [aria-pressed="true"]').focus({ preventScroll: true });
  window.dispatchEvent(new CustomEvent("displayWork", { detail: id }));
}
function openArea(i, id = last[i]) {
  area = i;
  $("#category").textContent = ["漫画架", "游戏机", "推理小说"][area];
  select(id);
  gallery.showModal();
}
function step(n) {
  const ids = groups[area];
  select(ids[(ids.indexOf(selected) + n + ids.length) % ids.length]);
}
document.querySelectorAll("[data-area]").forEach((b) => (b.onclick = () => openArea(+b.dataset.area)));
$("#close").onclick = () => gallery.close();
$("#filters").children[0].onclick = () => select(0);
$("#filters").children[1].onclick = () => select(4);
$("#items").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) select(+b.dataset.id);
};
$(".prev").onclick = () => step(-1);
$(".next").onclick = () => step(1);
gallery.onclick = (e) => {
  if (e.target === gallery) gallery.close();
};
gallery.onkeydown = (e) => {
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
};
let start;
$(".feature").onpointerdown = (e) => (start = e.clientX);
$(".feature").onpointerup = (e) => {
  if (Math.abs(e.clientX - start) > 45) step(e.clientX < start ? 1 : -1);
};
$("#art").onclick = (e) => {
  if (e.detail && Math.abs(e.clientX - start) > 45) return;
  $("#zoom img").src = asset(selected);
  $("#zoom img").alt = works[selected][0];
  zoom.showModal();
};
zoom.onclick = () => zoom.close();
$("#light").onclick = () => {
  const dark = document.body.classList.toggle("night");
  $("#light use").setAttribute("href", dark ? "#sun" : "#moon");
  $("#light").title = dark ? "切换日景" : "切换夜景";
  $("#light").setAttribute("aria-label", $("#light").title);
  window.dispatchEvent(new CustomEvent("lighting", { detail: dark }));
};
