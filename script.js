const provinces = [
['北京','北京','华北','🏯','古都风韵','故宫、八达岭长城','北京烤鸭','皇家文化与胡同生活交织的历史名城。'],
['天津','天津','华北','🎡','海河之城','天津之眼、五大道','煎饼果子','海河穿城而过，融合中西风情。'],
['河北','石家庄','华北','🏔️','燕赵大地','山海关、承德避暑山庄','驴肉火烧','长城雄关与皇家园林相映成趣。'],
['山西','太原','华北','🏛️','三晋文化','平遥古城、云冈石窟','刀削面','古建与晋商文化留下厚重印记。'],
['内蒙古','呼和浩特','华北','🐎','辽阔草原','呼伦贝尔、响沙湾','手把肉','草原辽阔，牧歌悠扬。'],
['辽宁','沈阳','东北','🏙️','海滨之城','沈阳故宫、大连海滨','锅包肉','山海相依，工业文化与海滨风光并存。'],
['吉林','长春','东北','❄️','长白胜境','长白山、雾凇岛','冷面','雪山、森林和冬日雾凇令人难忘。'],
['黑龙江','哈尔滨','东北','⛄','冰雪之都','冰雪大世界、中央大街','红肠','冰雪艺术与欧陆风情相遇。'],
['上海','上海','华东','🌆','魔都风情','外滩、豫园','生煎包','现代都市与老上海风情交汇。'],
['江苏','南京','华东','🏮','江南水乡','苏州园林、中山陵','盐水鸭','园林、小桥与古城文化。'],
['浙江','杭州','华东','🍵','诗意江南','西湖、乌镇','东坡肉','山水相依，人文荟萃，有人间天堂之称。'],
['安徽','合肥','华东','🏡','徽风皖韵','黄山、宏村','臭鳜鱼','粉墙黛瓦与奇峰云海相映。'],
['福建','福州','华东','🌊','山海之城','鼓浪屿、武夷山','佛跳墙','碧海丹山，闽南文化独具魅力。'],
['江西','南昌','华东','⛰️','人文胜地','庐山、景德镇','瓦罐汤','瓷都风华与山水诗意相伴。'],
['山东','济南','华东','🌅','齐鲁大地','泰山、青岛海滨','鲁菜','山海与儒家文化交织的齐鲁之地。'],
['河南','郑州','华中','🐉','华夏之源','龙门石窟、少林寺','烩面','中原文明源远流长。'],
['湖北','武汉','华中','🌸','江城武汉','黄鹤楼、武当山','热干面','长江与汉水交汇，湖光山色秀美。'],
['湖南','长沙','华中','🌶️','湘味之乡','张家界、岳阳楼','剁椒鱼头','奇峰秀水与热辣湘味相伴。'],
['广东','广州','华南','🥢','岭南风情','广州塔、丹霞山','广式早茶','岭南文化与繁华都市相融。'],
['广西','南宁','华南','🏞️','山水如画','桂林山水、阳朔','螺蛳粉','峰林倒映碧水，山水风光如诗。'],
['海南','海口','华南','🏝️','椰风海韵','三亚、蜈支洲岛','文昌鸡','阳光、沙滩与热带海岛风情。'],
['重庆','重庆','西南','🌃','山城烟火','洪崖洞、武隆','重庆火锅','山城层叠，夜景与市井烟火迷人。'],
['四川','成都','西南','🐼','天府之国','九寨沟、都江堰','四川火锅','雪山、竹海与悠闲生活交相辉映。'],
['贵州','贵阳','西南','💧','多彩贵州','黄果树瀑布、西江千户苗寨','酸汤鱼','瀑布与民族村寨展现多彩风貌。'],
['云南','昆明','西南','🌺','彩云之南','丽江古城、洱海','过桥米线','四季如春，多民族文化绚丽多姿。'],
['西藏','拉萨','西南','🏔️','雪域高原','布达拉宫、纳木错','藏面','雪山圣湖与高原文化令人向往。'],
['陕西','西安','西北','🏺','千年古都','兵马俑、大雁塔','肉夹馍','丝路起点，历史遗迹遍布。'],
['甘肃','兰州','西北','🐫','丝路长廊','莫高窟、鸣沙山','兰州牛肉面','大漠、石窟和丝绸之路文化。'],
['青海','西宁','西北','🏞️','高原明珠','青海湖、茶卡盐湖','手抓羊肉','湖泊与雪山构成壮美高原画卷。'],
['宁夏','银川','西北','🌾','塞上江南','沙坡头、西夏陵','羊肉臊子面','黄河滋养的绿洲与沙漠并存。'],
['新疆','乌鲁木齐','西北','🏜️','辽阔西域','天山天池、喀纳斯','大盘鸡','壮美山川与多元文化交织。'],
['台湾','台北','华东','🌴','宝岛风光','日月潭、阿里山','牛肉面','山海风景与丰富的地方文化。'],
['香港','香港','华南','🌃','东方之珠','维多利亚港、太平山','港式点心','繁华都市与海港景致相映。'],
['澳门','澳门','华南','🎡','中西荟萃','大三巴、澳门旅游塔','葡式蛋挞','中西文化交融，街巷别具韵味。']
];
const regions=['全部','华北','东北','华东','华中','华南','西南','西北'];
const regionIcons={'华北':'🏯','东北':'❄️','华东':'🌸','华中':'🏮','华南':'🌴','西南':'🐼','西北':'🏜️'};
const $=s=>document.querySelector(s);
let region='全部',query='',selected=null,view='explore';
let favorites=new Set(JSON.parse(localStorage.getItem('china-explorer-favorites')||'[]'));
function saveFavorites(){localStorage.setItem('china-explorer-favorites',JSON.stringify([...favorites]));updateCounts()}
function updateCounts(){$('#hero-fav-count').textContent=favorites.size;$('#nav-fav-count').textContent=favorites.size;$('#favorite-count').textContent=favorites.size+' 个目的地'}
function card(p){const b=document.createElement('button');b.className='province-card'+(selected===p[0]?' selected':'');b.innerHTML=`<div class="card-art">${p[3]}</div><div class="card-info"><div class="card-name"><span>${p[0]}</span><span>${favorites.has(p[0])?'♥':'›'}</span></div><div class="card-city">${p[4]}</div></div>`;b.addEventListener('click',()=>{selected=p[0];showDetail(p);render()});return b}
function render(){const list=provinces.filter(p=>(region==='全部'||p[2]===region)&&p.join('').toLowerCase().includes(query.toLowerCase()));const grid=$('#province-grid');grid.innerHTML='';$('#result-count').textContent=list.length+' 个地区';$('#list-title').textContent=region==='全部'?'发现中国':region+' · 探索';list.forEach(p=>grid.append(card(p)));if(!list.length)grid.innerHTML='<div class="empty">🌷 没有找到相关地区，换个关键词试试吧。</div>';const fg=$('#favorite-grid');fg.innerHTML='';const saved=provinces.filter(p=>favorites.has(p[0]));saved.forEach(p=>fg.append(card(p)));if(!saved.length)fg.innerHTML='<div class="empty">还没有收藏目的地，点亮喜欢的省份吧 ♡</div>';updateCounts()}
function showDetail(p){$('#detail-panel').innerHTML=`<div class="detail-cover"><span>${p[3]}</span><small>CHINA · ${p[0]}</small></div><div class="detail-body"><span class="pill">${p[2]} · ${p[4]}</span><h2>${p[0]}</h2><div class="detail-meta">省会 / 首府：${p[1]}</div><p class="detail-intro">${p[7]}</p><div class="detail-facts"><div class="fact"><small>📍 代表景点</small><p>${p[5]}</p></div><div class="fact"><small>🍜 特色美食</small><p>${p[6]}</p></div><div class="fact"><small>🧭 所属地区</small><p>${p[2]}</p></div><div class="fact"><small>✨ 地域印象</small><p>${p[4]}</p></div></div><div class="detail-actions"><button class="favorite-btn" id="toggle-favorite">${favorites.has(p[0])?'♥ 已收藏':'♡ 收藏省份'}</button><button class="more-btn" id="next-province">探索下一个 →</button></div></div>`;$('#toggle-favorite').onclick=()=>{favorites.has(p[0])?favorites.delete(p[0]):favorites.add(p[0]);saveFavorites();showDetail(p);render()};$('#next-province').onclick=()=>{const i=provinces.findIndex(x=>x[0]===p[0]);const next=provinces[(i+1)%provinces.length];selected=next[0];showDetail(next);render()}}
function setView(v){view=v;document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===v));['explore','regions','favorites'].forEach(x=>$('#'+x+'-view').classList.toggle('hidden',x!==v));if(v==='favorites')render()}
regions.forEach(r=>{const b=document.createElement('button');b.className='filter'+(r==='全部'?' active':'');b.textContent=r;b.onclick=()=>{region=r;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render()};$('#filters').append(b)});
document.querySelectorAll('.nav-btn').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
$('#search-input').addEventListener('input',e=>{query=e.target.value.trim();render()});
$('#clear-search').onclick=()=>{$('#search-input').value='';query='';render()};
const regionGrid=$('#region-grid');regions.slice(1).forEach(r=>{const count=provinces.filter(p=>p[2]===r).length;const b=document.createElement('button');b.className='region-card';b.innerHTML=`<span class="region-icon">${regionIcons[r]}</span><h3>${r}</h3><p>${count} 个省级行政区 · 点击浏览</p>`;b.onclick=()=>{region=r;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.textContent===r));setView('explore');render();window.scrollTo({top:0,behavior:'smooth'})};regionGrid.append(b)});
render();
