const provinces = [
["北京","京","华北","古都文化 · 胡同烟火","https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=900&q=80","故宫红墙映着晨光，胡同里藏着老北京的日常。这里有厚重的历史，也有不断生长的现代活力。",["故宫","长城","胡同"]],
["天津","津","华北","海河风光 · 津门风味","https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80","沿着海河散步，听相声、尝煎饼果子，在中西交融的街区感受松弛的城市节奏。",["海河","五大道","古文化街"]],
["河北","冀","华北","燕赵大地 · 长城雄关","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80","从山海关到承德避暑山庄，燕赵大地的山川与历史在这里交汇。",["山海关","承德避暑山庄","白洋淀"]],
["山西","晋","华北","古建瑰宝 · 晋商文化","https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80","古城、古寺与大院构成独特的时光肌理，平遥的街巷尤其适合慢慢走。",["平遥古城","云冈石窟","五台山"]],
["内蒙古","蒙","华北","辽阔草原 · 星河牧歌","https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80","草原铺展到天边，风吹过牧场与沙海，适合把步伐放慢，感受辽阔。",["呼伦贝尔","响沙湾","阿尔山"]],
["辽宁","辽","东北","海滨城市 · 工业记忆","https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=80","从大连的海岸线到沈阳的历史街区，山海与城市记忆交织。",["大连海岸","沈阳故宫","本溪水洞"]],
["吉林","吉","东北","长白山色 · 林海雪原","https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80","长白山的天池、森林与温泉，四季都有不同的自然惊喜。",["长白山","净月潭","雾凇岛"]],
["黑龙江","黑","东北","冰雪世界 · 北国风光","https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=900&q=80","冬日冰雪与俄式建筑相映成趣，夏天也有湿地、森林与清凉。",["哈尔滨冰雪大世界","雪乡","五大连池"]],
["上海","沪","华东","摩登天际 · 海派风情","https://images.unsplash.com/photo-1538428494232-9c0d8a3abfaz?auto=format&fit=crop&w=900&q=80","梧桐树影、外滩夜色与创意街区，让这座城市总有新鲜的一面。",["外滩","武康路","豫园"]],
["江苏","苏","华东","江南水韵 · 园林雅致","https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80","园林、古镇与湖泊串起温柔的江南，适合在一桥一巷间寻找诗意。",["苏州园林","周庄","瘦西湖"]],
["浙江","浙","华东","诗画山水 · 茶香海岸","https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80","西湖的柔美、山海的清朗与茶园的绿意，让浙江拥有丰富的旅行层次。",["西湖","乌镇","雁荡山"]],
["安徽","皖","华东","徽派古村 · 黄山云海","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80","粉墙黛瓦的徽州村落与黄山云海相映，山水之间藏着东方美学。",["黄山","宏村","西递"]],
["福建","闽","华东","山海茶乡 · 闽南古厝","https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80","土楼、海岛与茶山构成多元风景，闽南街巷里也有浓浓的人情味。",["鼓浪屿","福建土楼","武夷山"]],
["江西","赣","华东","庐山云雾 · 瓷都雅韵","https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=80","庐山云雾、婺源春色与景德镇瓷韵，让江西的旅程充满层次。",["庐山","婺源","景德镇"]],
["山东","鲁","华东","齐鲁风骨 · 山海相逢","https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80","登泰山看日出，沿海岸吹海风，在齐鲁大地感受山海与人文。",["泰山","青岛海滨","曲阜三孔"]],
["河南","豫","华中","华夏古都 · 少林禅意","https://images.unsplash.com/photo-1466442929976-97f336a657be?auto=format&fit=crop&w=900&q=80","中原大地承载着悠久的文明，古都遗迹与山水名胜值得细细探访。",["龙门石窟","少林寺","开封府"]],
["湖北","鄂","华中","江湖交汇 · 楚韵悠长","https://images.unsplash.com/photo-1500534314209-a25dib?auto=format&fit=crop&w=900&q=80","长江与湖泊滋养这片土地，城市活力与自然风光在此相遇。",["黄鹤楼","武当山","恩施大峡谷"]],
["湖南","湘","华中","山水奇秀 · 烟火湘味","https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80","张家界峰林云海、湘西古镇与热辣湘味，组成鲜活又浪漫的湖南。",["张家界","凤凰古城","岳阳楼"]],
["广东","粤","华南","岭南风情 · 活力湾区","https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80","从骑楼老街到现代天际线，从早茶到海岛，广东总能带来惊喜。",["广州塔","丹霞山","开平碉楼"]],
["广西","桂","华南","喀斯特山水 · 漓江诗画","https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80","桂林山水如画，阳朔田园与北海海岸各有风情，适合自在漫游。",["漓江","阳朔","涠洲岛"]],
["海南","琼","华南","椰风海岛 · 阳光假期","https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80","海风、椰林与清澈海水，是放松身心的好理由，也有热带雨林等待探索。",["三亚海湾","分界洲岛","呀诺达"]],
["重庆","渝","西南","山城夜色 · 立体烟火","https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80","沿坡而建的街巷、穿楼而过的轻轨与热气腾腾的火锅，构成独特山城气质。",["洪崖洞","李子坝","武隆天生三桥"]],
["四川","川","西南","雪山蜀道 · 熊猫家园","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80","成都的闲适、川西的雪山草原与九寨沟的彩池，让四川充满探索可能。",["九寨沟","稻城亚丁","都江堰"]],
["贵州","黔","西南","秘境山水 · 多彩民族","https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=80","瀑布、峡谷与层层梯田之间，藏着丰富多彩的民族文化与生活。",["黄果树瀑布","荔波小七孔","西江千户苗寨"]],
["云南","滇","西南","彩云之南 · 慢生活","https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80","雪山、古城、湖泊与花海交织，云南适合把日子过成一段悠长旅行。",["丽江古城","洱海","玉龙雪山"]],
["西藏","藏","西南","雪域高原 · 圣洁远方","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80","高原的辽阔与宁静令人难忘，雪山湖泊之间有独特的人文与信仰景观。",["布达拉宫","纳木错","林芝"]],
["陕西","陕","西北","千年古都 · 丝路起点","https://images.unsplash.com/photo-1466442929976-97f336a657be?auto=format&fit=crop&w=900&q=80","从兵马俑到古城墙，历史在街巷中触手可及，也能一路追寻丝路故事。",["兵马俑","西安城墙","华山"]],
["甘肃","甘","西北","丝路长风 · 丹霞秘境","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80","河西走廊连接古今，丹霞、石窟与戈壁风光展现西北的壮阔。",["莫高窟","张掖丹霞","鸣沙山月牙泉"]],
["青海","青","西北","湖光天境 · 高原牧歌","https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=80","青海湖的辽阔、茶卡盐湖的倒影与高原草甸，构成纯净的自然画卷。",["青海湖","茶卡盐湖","祁连山"]],
["宁夏","宁","西北","塞上江南 · 大漠星河","https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80","贺兰山下有葡萄园与古迹，沙坡头的沙漠风光别具魅力。",["沙坡头","西夏陵","贺兰山"]],
["新疆","新","西北","辽阔边疆 · 四季风景","https://images.unsplash.com/photo-1500534314209-a25dib?auto=format&fit=crop&w=900&q=80","雪山、草原、湖泊与沙漠铺陈出辽阔画卷，每一段公路都像风景长廊。",["喀纳斯","赛里木湖","天山天池"]],
["香港","港","华南","都会霓虹 · 山海之间","https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80","摩天楼与山径相邻，繁华街区、离岛海岸和多元文化汇成独特城市风景。",["维多利亚港","太平山","大澳"]],
["澳门","澳","华南","中西交融 · 慢步旧城","https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80","葡式建筑、老街巷与海边步道交织，适合用步行认识这座小城。",["大三巴","议事亭前地","路环"]],
["台湾","台","华东","岛屿风光 · 人情味道","https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80","山海景观与城市生活并存，从海岸公路到夜市小吃，都有鲜明的岛屿气息。",["日月潭","阿里山","九份"]]
];

const grid=document.getElementById('provinceGrid'), search=document.getElementById('searchInput');
const saved=new Set(JSON.parse(localStorage.getItem('chinaExplorerSaved')||'[]'));
let activeRegion='全部', onlySaved=false, currentProvince=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
 const q=search.value.trim().toLowerCase();
 const list=provinces.filter(p=>(activeRegion==='全部'||p[2]===activeRegion)&&(!onlySaved||saved.has(p[0]))&&(!q||[p[0],p[1],p[2],p[3],...p[6]].join(' ').toLowerCase().includes(q)));
 grid.innerHTML=list.map(p=>`<article class="province-card" data-name="${esc(p[0])}" tabindex="0" role="button" aria-label="查看${esc(p[0])}详情"><div class="card-image" style="background-image:url('${p[4]}')"><span class="card-region">${p[2]}</span><button class="favorite-btn ${saved.has(p[0])?'saved':''}" data-fav="${esc(p[0])}" aria-label="收藏${esc(p[0])}">${saved.has(p[0])?'♥':'♡'}</button></div><div class="card-info"><div class="card-title-row"><h3>${p[0]}</h3><span>${p[1]}</span></div><p>${p[3]}</p></div><span class="card-arrow">↗</span></article>`).join('');
 document.getElementById('resultCount').textContent=`找到 ${list.length} 个目的地`;
 document.getElementById('emptyState').hidden=list.length!==0;
 document.getElementById('savedCount').textContent=saved.size;
}
function toggleSave(name){saved.has(name)?saved.delete(name):saved.add(name);localStorage.setItem('chinaExplorerSaved',JSON.stringify([...saved]));render();if(currentProvince?.[0]===name)updateFavoriteButton();}
function updateFavoriteButton(){const b=document.getElementById('detailFavorite');if(currentProvince)b.textContent=saved.has(currentProvince[0])?'♥ 已收藏':'♡ 收藏这个地方';}
function openDetail(name){const p=provinces.find(x=>x[0]===name);if(!p)return;currentProvince=p;document.getElementById('detailCover').style.backgroundImage=`url('${p[4]}')`;document.getElementById('detailRegion').textContent=p[2]+' / '+p[1];document.getElementById('detailName').textContent=p[0];document.getElementById('detailSubtitle').textContent=p[3];document.getElementById('detailDescription').textContent=p[5];document.getElementById('detailTags').innerHTML=p[6].map(t=>`<span>${esc(t)}</span>`).join('');updateFavoriteButton();document.getElementById('detailDialog').showModal();}
grid.addEventListener('click',e=>{const fav=e.target.closest('[data-fav]');if(fav){e.stopPropagation();toggleSave(fav.dataset.fav);return;}const card=e.target.closest('[data-name]');if(card)openDetail(card.dataset.name);});
grid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-name]')){e.preventDefault();openDetail(e.target.dataset.name);}});
document.getElementById('regionFilters').addEventListener('click',e=>{const b=e.target.closest('[data-region]');if(!b)return;activeRegion=b.dataset.region;document.querySelectorAll('.filter-chip').forEach(x=>x.classList.toggle('active',x===b));render();});
search.addEventListener('input',render);
document.getElementById('savedFilter').addEventListener('click',()=>{onlySaved=!onlySaved;document.getElementById('savedFilter').style.opacity=onlySaved?'1':'.72';document.getElementById('savedFilter').querySelector('span').textContent=onlySaved?'显示全部':'我的收藏';render();});
document.getElementById('resetSearch').addEventListener('click',()=>{search.value='';activeRegion='全部';onlySaved=false;document.querySelectorAll('.filter-chip').forEach(x=>x.classList.toggle('active',x.dataset.region==='全部'));render();});
document.getElementById('dialogClose').addEventListener('click',()=>document.getElementById('detailDialog').close());
document.getElementById('detailFavorite').addEventListener('click',()=>currentProvince&&toggleSave(currentProvince[0]));
function randomPlace(){const p=provinces[Math.floor(Math.random()*provinces.length)];openDetail(p[0]);}
document.getElementById('randomTop').addEventListener('click',randomPlace);document.getElementById('randomHero').addEventListener('click',randomPlace);
document.getElementById('menuToggle').addEventListener('click',()=>document.querySelector('.nav-links').classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav-links').classList.remove('open')));
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus();}});
render();