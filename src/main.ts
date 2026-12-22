import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const TECHNOLOGIES = ['切削加工','旋盤加工','フライス加工','研削加工','板金加工','プレス加工','鋳造','鍛造','溶接','表面処理','熱処理','射出成形','3Dプリンティング','電子部品製造','精密加工','組立加工','食品加工','化学加工','その他'];


const TECH_INFO: Record<string, {desc: string; use: string}> = {
  '切削加工': { desc: '刃物状の工具で材料を削り取り、目的の形状に仕上げる除去加工の総称です。', use: '軸・ブロック状部品、精密な仕上げ' },
  '旋盤加工': { desc: '材料を回転させ、固定した切削工具を当てて削る旋削加工です。', use: '丸い軸・円筒形状の部品' },
  'フライス加工': { desc: '回転する切削工具で、固定した材料の平面・溝・複雑な形状を削る加工です。', use: '平面・溝・ポケット形状の部品' },
  '研削加工': { desc: '砥石の砥粒で表面を微細に削り、寸法精度と表面粗さを改善する仕上げ加工です。', use: '精密な仕上げ面、工具・金型の仕上げ' },
  '板金加工': { desc: '金属板を切断・穴あけ・曲げし、必要に応じて溶接やねじ止めで組み立てる加工です。', use: '筐体・カバー・ブラケット、少量生産や試作' },
  'プレス加工': { desc: '上下一対の金型で金属板をはさみ、強い力をかけて打ち抜き・曲げ・絞りを行う加工です。', use: '自動車ボディパネル、家電筐体、電子部品端子' },
  '鋳造': { desc: '金属を溶かして型に流し込み、冷やして固める成形加工です。砂型鋳造やダイカストなどがあります。', use: '複雑な形状の一体成形（エンジンブロック等）' },
  '鍛造': { desc: '金属の塊に圧力や打撃を加えて形を作る加工です。加熱する熱間鍛造と常温の冷間鍛造があります。', use: '強度が必要な部品（シャフト・ギア等）' },
  '溶接': { desc: '熱や圧力で金属同士を接合し、一体化する接合加工です。', use: '構造物・配管・組立品の接合' },
  '表面処理': { desc: 'めっき・塗装・陽極酸化（アルマイト）などで表面に防錆・耐摩耗・外観などの機能を持たせる処理です。', use: '防錆、耐摩耗、外観の向上' },
  '熱処理': { desc: '焼入れ・焼戻し・焼なましなど、加熱と冷却で硬さや粘りなどの性質を変える処理です。', use: '歯車・軸・工具の硬さと粘りの調整' },
  '射出成形': { desc: '溶かした樹脂を金型に射出して固める成形加工です。金型費用がかかる一方、量産で単価を下げられます。', use: '樹脂部品・筐体の量産' },
  '3Dプリンティング': { desc: '材料を積み重ねて形を作る付加加工です。金型が不要で複雑な内部形状も作れます。', use: '試作、少量の特注品、複雑形状' },
  '電子部品製造': { desc: '電子回路や半導体などを用いた部品・基板の製造分野です。工業統計では電子部品・デバイス・電子回路製造業として集計されます。', use: '電子基板、電子デバイス、制御部品' },
  '精密加工': { desc: '高い寸法精度や表面品質が求められる部品を、切削・研削などで仕上げる加工の総称です。', use: '精密機械部品、光学・医療機器部品' },
  '組立加工': { desc: '複数の部品をねじ締結・接着・溶接などで組み合わせて製品にする工程です。', use: '装置・ユニット・完成品の組立' },
  '食品加工': { desc: '農畜水産物を原料に食品を製造する分野です。工業統計では食料品製造業として集計されます。', use: '加工食品、飲料、調味料の製造' },
  '化学加工': { desc: '化学反応や混合・分離などを用いて化学製品を製造する分野です。工業統計では化学工業として集計されます。', use: '化学製品、樹脂・ゴム製品の原料製造' },
  'その他': { desc: '上記分類に当てはまらない加工技術です。登録時に製造品目・設備欄へ具体的な内容を記載してください。', use: '分類外の加工・特殊工程' },
};
const TECH_SOURCE = { name: '経済産業省 工業統計調査', url: 'https://www.meti.go.jp/statistics/tyo/kougyo/result-2/r02/kakuho/sangyo/index.html' };

const SOURCES = [
  { name: '経済産業省', url: 'https://www.meti.go.jp/', note: '産業政策・工業統計調査などの公式情報。工業統計調査は製造業の事業所数・従業者数・製造品出荷額等を集計する国の統計です。' },
  { name: '中小企業庁', url: 'https://www.chusho.meti.go.jp/', note: '中小企業・小規模事業者向けの支援策・補助金の公式情報です。' },
  { name: 'e-Stat（政府統計）', url: 'https://www.e-stat.go.jp/', note: '政府統計の総合窓口。工業統計調査・経済構造実態調査などの統計表を検索・閲覧できます。' },
  { name: 'gBizINFO', url: 'https://info.gbiz.go.jp/', note: '経済産業省の法人情報サイト。法人の基本情報・補助金・特許などの公開情報を検索できます。' },
];

interface Factory { name: string; region: string; technology: string; products: string; equipment: string; website: string; status: string; registeredAt?: string }

function hashParam(name: string): string {
  const q = location.hash.split('?')[1] ?? '';
  return new URLSearchParams(q).get(name) ?? '';
}
function matchesQuery(haystack: string, query: string): boolean {
  const norm = (s: string) => s.normalize('NFKC').toLowerCase();
  const terms = norm(query).split(/\s+/).filter(Boolean);
  const target = norm(haystack);
  return terms.every((t) => target.includes(t));
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN INDUSTRY LINK</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/search">全国工場検索</a>
        <a href="#/technologies">加工技術</a>
        <a href="#/regions">地域別</a>
        <a href="#/register">企業登録</a>
        <a href="#/requests">製造委託募集</a>
        <a href="#/data">実データ</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN INDUSTRY LINK — 全国製造業・産業ネットワーク総合プラットフォーム</p>
    <p>開発・運用は完全無料です。設備・生産能力は自己申告と確認済みを区別して表示します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '検索結果には情報の出典、確認状況、更新日時を表示します。製造可否・品質・納期・価格は企業への確認が必要です。');
}

function loadFactories(): Factory[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-industry-link:factories') ?? '[]') as Factory[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '確認状態：公式情報で確認（確認日：2026-12-20）。最新情報は公式ページで確認してください。'), link);
    grid.append(card);
  }
  return grid;
}

async function renderHome(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '日本全国の工場・製造企業・加工技術'), notice());
  const overview = el('div', '');
  overview.append(el('p', 'meta', '実データの概況を読み込んでいます…'));
  page.append(el('h2', '', '実データの概況'), overview);
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['全国工場検索', '企業名・地域・加工技術で検索', '#/search'],
    ['加工技術データベース', '技術分類から工場を探す', '#/technologies'],
    ['地域別産業情報', '47都道府県の工場情報', '#/regions'],
    ['企業プロフィール登録', '工場・技術・設備を登録（このブラウザ内）', '#/register'],
    ['製造委託・加工委託募集', '委託先募集を登録', '#/requests'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
  try {
    const [facRes, statsRes] = await Promise.all([fetch('data/facilities.json'), fetch('data/statistics.json')]);
    if (!facRes.ok || !statsRes.ok) throw new Error('fetch failed');
    const fac = (await facRes.json()) as FacilitiesFile;
    const stats = (await statsRes.json()) as StatsFile & { total?: number };
    const items = fac.items ?? [];
    const cards: Array<[string, string]> = [
      [`${items.length.toLocaleString('ja-JP')}件`, `公開データの工場・施設（${new Set(items.map((i) => i.category)).size}分類）`],
      [`${items.filter((i) => i.website).length.toLocaleString('ja-JP')}件`, '公式サイト掲載あり'],
      [`${stats.indicators.length}指標`, '都道府県別 公式統計'],
      [`${(stats.total ?? 0).toLocaleString('ja-JP')}件`, '公式統計データ'],
    ];
    const statGrid = el('div', 'card-grid');
    statGrid.append(...cards.map(([value, label]) => {
      const card = el('article', 'card stat-card');
      card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
      return card;
    }));
    overview.replaceChildren(statGrid, el('p', 'meta', `出典：${fac.source}（${fac.license}、取得日：${fac.retrievedAt}）／${stats.source}（${stats.license}、取得日：${stats.retrievedAt}）。設備・生産能力は公開データに含まれません。`));
  } catch {
    overview.replaceChildren(el('p', 'meta', '実データの概況を読み込めませんでした。実データページで確認してください。'));
  }
}

async function renderSearch(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '全国工場・製造企業検索'), notice(),
    el('p', '', '公開データ（Wikidata、CC0）の工場・造船所・製鉄所・醸造所等203件と、このブラウザに登録した工場をまとめて検索できます。都道府県別の公式統計25指標・12,361件は実データページで確認できます。設備・生産能力の情報は公開データに含まれず、企業自己申告とは区別して表示します。'));
  const search = el('input', 'input');
  search.placeholder = '企業名・分類・所在地・加工技術・製造品目で検索（空白区切りでAND検索）';
  search.setAttribute('aria-label', '企業名・分類・所在地・加工技術・製造品目で検索（空白区切りでAND検索）');
  search.value = hashParam('q');
  const websiteOnlyLabel = el('label', 'meta', '');
  const websiteOnly = el('input', '');
  websiteOnly.type = 'checkbox';
  websiteOnlyLabel.append(websiteOnly, document.createTextNode(' 公式サイト掲載ありのみ'));
  const csvBtn = el('button', 'button secondary', '検索結果をCSVで保存');
  csvBtn.type = 'button';
  const catSel = el('select', 'input');
  catSel.setAttribute('aria-label', '分類で絞り込み');
  const allOpt = el('option', '', 'すべての分類'); allOpt.value = ''; catSel.append(allOpt);
  const sortSel = el('select', 'input');
  sortSel.setAttribute('aria-label', '並び順');
  for (const [v, label] of [['name', '並び順：名称順'], ['category', '並び順：分類順'], ['address', '並び順：所在地順']] as Array<[string, string]>) {
    const o = el('option', '', label); o.value = v; sortSel.append(o);
  }
  const count = el('p', 'meta', '公開データを読み込んでいます…');
  const list = el('div', 'card-grid');
  let facItems: NonNullable<FacilitiesFile['items']> = [];
  let facMeta = '';
  let lastLocal: Factory[] = [];
  let lastPub: NonNullable<FacilitiesFile['items']> = [];
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    const local = loadFactories().filter((f) => !catSel.value && (!websiteOnly.checked || f.website) && matchesQuery(`${f.name} ${f.technology} ${f.products} ${f.region} ${f.equipment}`, q));
    const pub = facItems.filter((i) => (!catSel.value || i.category === catSel.value) && (!websiteOnly.checked || i.website) && matchesQuery(`${i.name} ${i.category} ${i.address}`, q))
      .sort((a, b) => sortSel.value === 'category' ? a.category.localeCompare(b.category, 'ja') || a.name.localeCompare(b.name, 'ja') : sortSel.value === 'address' ? a.address.localeCompare(b.address, 'ja') || a.name.localeCompare(b.name, 'ja') : a.name.localeCompare(b.name, 'ja'));
    lastLocal = local; lastPub = pub;
    count.textContent = `公開データ ${pub.length.toLocaleString('ja-JP')}件（全${facItems.length.toLocaleString('ja-JP')}件）／このブラウザの登録 ${local.length}件${facMeta ? `／${facMeta}` : ''}`;
    for (const factory of local) {
      const card = el('article', 'card');
      card.append(el('h3', '', factory.name),
        el('p', '', `所在地：${factory.region || '未掲載'}／加工技術：${factory.technology}`),
        el('p', '', `製造品目：${factory.products || '未掲載'}／設備：${factory.equipment || '未掲載'}`),
        el('p', 'meta', `確認状況：${factory.status}／出典：企業自己申告（このブラウザ内）／登録・更新日：${factory.registeredAt || '未記録（旧登録）'}`));
      if (factory.website) {
        const link = el('a', 'button secondary', '公式サイト');
        link.href = factory.website; link.target = '_blank'; link.rel = 'noopener noreferrer';
        card.append(link);
      }
      list.append(card);
    }
    for (const item of pub.slice(0, 100)) {
      const card = el('article', 'card');
      card.append(el('h3', '', item.name),
        el('p', '', `分類：${item.category}／所在地：${item.address || '未確認（座標のみ掲載）'}`),
        el('p', 'meta', '確認状況：公開データ掲載（設備・生産能力は未掲載）／出典：Wikidata（CC0 1.0）／取得日：2026-12-20'));
      const map = el('a', 'button secondary', '地図で開く');
      map.href = `https://www.openstreetmap.org/?mlat=${item.lat}&mlon=${item.lon}#map=15/${item.lat}/${item.lon}`;
      map.target = '_blank'; map.rel = 'noopener noreferrer';
      card.append(map);
      if (item.website) {
        const link = el('a', 'button secondary', '公式サイト');
        link.href = item.website; link.target = '_blank'; link.rel = 'noopener noreferrer';
        card.append(link);
      }
      list.append(card);
    }
    if (pub.length > 100) list.append(el('p', 'meta', `公開データは先頭100件を表示しています（該当${pub.length.toLocaleString('ja-JP')}件）。キーワードや分類で絞り込んでください。`));
    if (!local.length && !pub.length) list.append(el('p', '', '該当する工場がありません。企業登録から登録できます。'));
  };
  search.addEventListener('input', draw);
  catSel.addEventListener('change', draw);
  sortSel.addEventListener('change', draw);
  websiteOnly.addEventListener('change', draw);
  csvBtn.addEventListener('click', () => {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const lines = ['種別,名称,分類・加工技術,所在地,公式サイト,出典,確認状況,取得・登録日'];
    for (const f of lastLocal) lines.push(['このブラウザの登録', f.name, f.technology, f.region, f.website, '企業自己申告（このブラウザ内）', f.status, f.registeredAt || '未記録'].map(esc).join(','));
    for (const i of lastPub) lines.push(['公開データ', i.name, i.category, i.address, i.website, 'Wikidata（CC0 1.0）', '公開データ掲載（設備・生産能力は未掲載）', '2026-12-20'].map(esc).join(','));
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = el('a', '');
    a.href = URL.createObjectURL(blob);
    a.download = 'japan-industry-link_search.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });
  page.append(search, catSel, sortSel, websiteOnlyLabel, csvBtn, count, list);
  root.replaceChildren(page);
  draw();
  try {
    const res = await fetch('data/facilities.json');
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as FacilitiesFile;
    if (!data.items && data.parts) { data.items = []; for (const part of data.parts) { const pr = await fetch(`data/${part}`); const pj = (await pr.json()) as {items: NonNullable<FacilitiesFile['items']>}; data.items.push(...pj.items); } }
    facItems = data.items ?? [];
    facMeta = `出典：${data.source}／取得日：${data.retrievedAt}`;
    const cats = [...new Set(facItems.map((i) => i.category))].sort();
    for (const c of cats) {
      const n = facItems.filter((i) => i.category === c).length;
      const o = el('option', '', `${c}（${n}件）`); o.value = c; catSel.append(o);
    }
  } catch {
    facMeta = '公開データの読み込みに失敗しました（このブラウザの登録のみ表示）';
  }
  draw();
}

function renderTechnologies(): void {
  const page = el('section', '');
  page.append(el('h1', '', '加工技術データベース'), notice());
  const grid = el('div', 'card-grid');
  const factories = loadFactories();
  for (const tech of TECHNOLOGIES) {
    const card = el('article', 'card');
    const count = factories.filter((f) => f.technology === tech).length;
    const info = TECH_INFO[tech];
    card.append(el('h3', '', tech),
      el('p', '', info ? info.desc : ''),
      el('p', '', info ? `主な用途：${info.use}` : ''),
      el('p', '', `登録工場：${count}件（このブラウザ内）`),
      el('p', 'meta', `出典：${TECH_SOURCE.name}ほか公式情報／確認日：2026-12-20／確認状態：公式情報で確認`));
    const link = el('a', 'button secondary', '出典（公式ページ）を開く');
    link.href = TECH_SOURCE.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    const searchLink = el('a', 'button secondary', 'この技術で工場を探す');
    searchLink.href = `#/search?q=${encodeURIComponent(tech)}`;
    card.append(searchLink, link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

async function renderRegions(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '地域別産業情報'), notice(),
    el('p', '', '都道府県別の製造業事業所数・製造品出荷額等は、総務省統計局「統計ダッシュボード」の公式統計（取得日：2026-12-21、公共データ利用規約PDL1.0）を表示します。詳細は実データページで確認できます。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const factories = loadFactories();
  const stats = new Map<string, string>();
  try {
    const res = await fetch('data/statistics.json');
    const data = (await res.json()) as StatsFile;
    if (!data.rows && data.parts) { data.rows = []; for (const part of data.parts) { const pr = await fetch(`data/${part}`); const pj = (await pr.json()) as {rows: Array<[string,string,number,number,string]>}; data.rows.push(...pj.rows); } }
    for (const indicator of ['製造業事業所数', '製造品出荷額等']) {
      const rows = (data.rows ?? []).filter(r => r[1] === indicator);
      const latestYear = Math.max(...rows.map(r => r[2]));
      for (const r of rows.filter(r => r[2] === latestYear)) {
        const prev = stats.get(r[0]);
        stats.set(r[0], `${prev ? prev + '／' : ''}${indicator}：${r[3].toLocaleString('ja-JP')}${r[4]}（${latestYear}年）`);
      }
    }
  } catch { /* 統計取得失敗時は登録件数のみ表示 */ }
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      const count = factories.filter((f) => f.region.includes(pref)).length;
      card.append(el('h3', '', pref),
        el('p', '', stats.get(pref) ?? '産業統計：この都道府県の最新値は統計データに掲載がありません（実データページで確認）'),
        el('p', '', `登録工場：${count}件（このブラウザ内）`),
        el('p', 'meta', '出典：総務省統計局 統計ダッシュボード／確認日：2026-12-21／確認状態：公式情報で確認'));
      const searchLink = el('a', 'button secondary', 'この地域の工場を探す');
      searchLink.href = `#/search?q=${encodeURIComponent(pref)}`;
      card.append(searchLink);
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

function renderRegister(): void {
  const page = el('section', '');
  page.append(el('h1', '', '企業プロフィール登録'), notice(),
    el('p', '', '登録情報はこのブラウザ内に保存され、確認状況は「企業自己申告・未確認」となります。公開を希望しない設備情報・生産能力は登録しないでください。設計図面や機密仕様書は登録しないでください。'));
  const form = el('form', 'form');
  const name = el('input', 'input'); name.required = true; name.placeholder = '企業名・工場名';
  const region = el('input', 'input'); region.placeholder = '所在地（都道府県・市区町村）';
  const technology = el('select', 'input');
  for (const t of TECHNOLOGIES) { const opt = el('option', '', t); opt.value = t; technology.append(opt); }
  const products = el('input', 'input'); products.placeholder = '製造品目・対応素材';
  const equipment = el('input', 'input'); equipment.placeholder = '保有設備（公開可能な範囲）';
  const website = el('input', 'input'); website.type = 'url'; website.placeholder = '公式サイトURL';
  const submit = el('button', 'button', '登録する'); submit.type = 'submit';
  const cancelEdit = el('button', 'button secondary', '編集をやめる'); cancelEdit.type = 'button'; cancelEdit.hidden = true;
  const message = el('p', 'meta', '');
  let editingIndex = -1;
  const resetForm = () => {
    editingIndex = -1;
    submit.textContent = '登録する';
    cancelEdit.hidden = true;
    form.reset();
  };
  cancelEdit.addEventListener('click', () => { resetForm(); message.textContent = ''; });
  form.append(name, region, technology, products, equipment, website, submit, cancelEdit, message);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const factories = loadFactories();
    const entry: Factory = { name: name.value.trim(), region: region.value.trim(), technology: technology.value, products: products.value.trim(), equipment: equipment.value.trim(), website: website.value.trim(), status: '企業自己申告・未確認', registeredAt: new Date().toLocaleDateString('ja-JP') };
    if (editingIndex >= 0 && factories[editingIndex]) {
      factories[editingIndex] = entry;
      message.textContent = '更新しました。登録・更新日を本日に変更し、確認状況は「企業自己申告・未確認」のままです。';
    } else {
      factories.unshift(entry);
      message.textContent = '登録しました。全国工場検索で確認できます。';
    }
    localStorage.setItem('japan-industry-link:factories', JSON.stringify(factories));
    resetForm();
    drawRegistered();
  });
  const registeredBox = el('div', 'card');
  const drawRegistered = () => {
    const factories = loadFactories();
    registeredBox.replaceChildren(el('h2', '', `このブラウザの登録工場（${factories.length}件）`));
    if (!factories.length) registeredBox.append(el('p', '', '登録はまだありません。'));
    factories.forEach((factory, index) => {
      const row = el('div', 'row task-row');
      const edit = el('button', 'button secondary', '編集');
      edit.type = 'button';
      edit.addEventListener('click', () => {
        editingIndex = index;
        name.value = factory.name;
        region.value = factory.region;
        technology.value = factory.technology;
        products.value = factory.products;
        equipment.value = factory.equipment;
        website.value = factory.website;
        submit.textContent = '更新する';
        cancelEdit.hidden = false;
        message.textContent = `「${factory.name}」を編集中です。`;
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        name.focus();
      });
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${factory.name}」を削除しますか？`)) return;
        const next = loadFactories();
        next.splice(index, 1);
        localStorage.setItem('japan-industry-link:factories', JSON.stringify(next));
        resetForm();
        drawRegistered();
      });
      row.append(el('span', '', `${factory.name}／${factory.technology}／${factory.region || '所在地未入力'}／登録・更新日：${factory.registeredAt || '未記録（旧登録）'}／確認状況：${factory.status}`), edit, del);
      registeredBox.append(row);
    });
  };
  drawRegistered();
  page.append(form, registeredBox);
  root.replaceChildren(page);
}

interface RequestItem { kind: string; title: string; region: string; condition: string; registeredAt?: string }
const REQUEST_KINDS = ['製造委託','加工委託','部品供給','素材供給','OEM・ODM','共同生産','技術提携','共同研究','その他'];
function renderRequests(): void {
  const page = el('section', '');
  page.append(el('h1', '', '製造委託・加工委託募集'), notice(),
    el('p', '', '製造・加工の委託先、部品・素材の供給先、共同生産・技術提携の募集を登録できます。機密資料はここに登録しないでください。登録内容はこのブラウザ内に保存されます。'));
  const key = 'japan-industry-link:requests';
  let items: RequestItem[] = [];
  try { items = JSON.parse(localStorage.getItem(key) ?? '[]') as RequestItem[]; } catch { items = []; }
  const reqSearch = el('input', 'input');
  reqSearch.placeholder = '募集内容・希望地域・条件で検索（空白区切りでAND検索）';
  reqSearch.setAttribute('aria-label', '募集内容・希望地域・条件で検索（空白区切りでAND検索）');
  const kindFilter = el('select', 'input');
  kindFilter.setAttribute('aria-label', '募集の種別で絞り込み');
  const allKinds = el('option', '', 'すべての種別'); allKinds.value = ''; kindFilter.append(allKinds);
  for (const k of REQUEST_KINDS) { const opt = el('option', '', k); opt.value = k; kindFilter.append(opt); }
  const reqCount = el('p', 'meta', '');
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    const shown = items.filter((item) => (!kindFilter.value || item.kind === kindFilter.value)
      && matchesQuery(`${item.kind} ${item.title} ${item.region} ${item.condition}`, reqSearch.value.trim()));
    reqCount.textContent = `募集 ${shown.length}件を表示（全${items.length}件、このブラウザ内）`;
    if (!items.length) card.append(el('p', '', '募集はまだありません。'));
    else if (!shown.length) card.append(el('p', '', '条件に合う募集がありません。'));
    for (const item of shown) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.kind}／${item.title}／希望地域：${item.region || '未入力'}／条件：${item.condition || '未入力'}／登録日：${item.registeredAt || '未記録（旧登録）'}／確認状況：自己申告・未確認`), del);
      card.append(row);
    }
  };
  reqSearch.addEventListener('input', draw);
  kindFilter.addEventListener('change', draw);
  draw();
  const form = el('form', 'row');
  const kind = el('select', 'input inline-input');
  for (const k of REQUEST_KINDS) {
    const opt = el('option', '', k); opt.value = k; kind.append(opt);
  }
  const title = el('input', 'input'); title.required = true; title.placeholder = '募集内容';
  const region = el('input', 'input'); region.placeholder = '希望地域';
  const condition = el('input', 'input'); condition.placeholder = '数量・素材・納期などの条件';
  const add = el('button', 'button secondary', '登録'); add.type = 'submit';
  form.append(kind, title, region, condition, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.push({ kind: kind.value, title: title.value.trim(), region: region.value.trim(), condition: condition.value.trim(), registeredAt: new Date().toLocaleDateString('ja-JP') });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(reqSearch, kindFilter, reqCount, card, form);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', '経済産業省、中小企業庁、e-Stat、gBizINFO、法人番号公表サイト、工業統計、J-PlatPat、NEDO、JETRO、J-GoodTech、自治体オープンデータを優先して調査します。利用条件が確認できないデータは本番公開に使用しません。無断スクレイピングは禁止します。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージ・クレジットカード登録が必要な構成は採用しません。無料枠を超えた場合は処理を停止・制限します。'),
    el('p', '', 'AIは検索・整理の補助に限定します。実在しない企業・設備・技術を生成せず、製造可否・品質・納期・価格を保証しません。機密図面や非公開情報を外部AIへ送信しません。'),
    el('p', '', '在庫・供給能力・稼働状況は更新日時を表示し、古い情報を現在の状況として扱いません。'));
  root.replaceChildren(page);
}


// ===== 実データ表示（公式統計・公開データ） =====
interface StatsFile { source: string; sourceUrl: string; license: string; retrievedAt: string; note: string; indicators: Array<{indicator:string;code:string;unit:string;years:[number,number]|null}>; rows?: Array<[string,string,number,number,string]>; parts?: string[] }
interface FacilitiesFile { source: string; sourceUrl: string; license: string; retrievedAt: string; note: string; items?: Array<{name:string;category:string;address:string;lat:number;lon:number;website:string}>; parts?: string[] }

async function renderData(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '実データ'), el('p', 'lead', '公式統計と公開データの実データを表示します。出典・取得日・利用条件を明記し、未取得の値は掲載しません。'));
  const statsBox = el('div', 'card');
  const facBox = el('div', 'card');
  statsBox.append(el('p', '', '公式統計を読み込んでいます…'));
  facBox.append(el('p', '', '施設データを読み込んでいます…'));
  page.append(el('h2', '', '都道府県別 公式統計'), statsBox, el('h2', '', '施設・事業所データ（公開データ）'), facBox);
  root.replaceChildren(page);

  try {
    const res = await fetch('data/statistics.json');
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as StatsFile;
    if (!data.rows && data.parts) { data.rows = []; for (const part of data.parts) { const pr = await fetch(`data/${part}`); const pj = (await pr.json()) as {rows: Array<[string,string,number,number,string]>}; data.rows.push(...pj.rows); } }
    const statsRows = data.rows ?? [];
    const indSel = el('select', 'input');
    for (const i of data.indicators) { const o = el('option', '', `${i.indicator}（${i.unit}）`); o.value = i.indicator; indSel.append(o); }
    const yearSel = el('select', 'input');
    const search = el('input', 'input'); search.placeholder = '都道府県名で絞り込み';
    const tableBox = el('div', '');
    const drawYears = () => {
      const years = [...new Set(statsRows.filter(r => r[1] === indSel.value).map(r => r[2]))].sort((a,b)=>b-a);
      yearSel.replaceChildren(...years.map(y => { const o = el('option','',`${y}年`); o.value = String(y); return o; }));
    };
    const prevOf = (pref: string, year: number): [number, number] | null => {
      const cands = statsRows.filter(r => r[0] === pref && r[1] === indSel.value && r[2] < year).sort((a,b)=>b[2]-a[2]);
      const first = cands[0];
      return first ? [first[2], first[3]] : null;
    };
    const draw = () => {
      const q = search.value.trim();
      const rows = statsRows.filter(r => r[1] === indSel.value && r[2] === Number(yearSel.value) && (!q || r[0].includes(q)))
        .sort((a,b)=>b[3]-a[3]);
      const table = el('table', 'data-table');
      const head = el('tr','');
      for (const h of ['順位','都道府県','指標','年','値','前回調査との比較']) head.append(el('th','',h));
      table.append(head);
      rows.forEach((r, idx) => {
        const tr = el('tr','');
        const prev = prevOf(r[0], r[2]);
        let cmp = '比較できる前回値なし';
        if (prev) {
          const diff = r[3] - prev[1];
          const pct = prev[1] !== 0 ? `（${diff >= 0 ? '+' : ''}${(diff / Math.abs(prev[1]) * 100).toFixed(1)}%）` : '';
          cmp = `${prev[0]}年比 ${diff >= 0 ? '+' : ''}${diff.toLocaleString('ja-JP')} ${r[4]}${pct}`;
        }
        tr.append(el('td','',String(idx+1)), el('td','',r[0]), el('td','',r[1]), el('td','',String(r[2])), el('td','',`${r[3].toLocaleString('ja-JP')} ${r[4]}`), el('td','',cmp));
        table.append(tr);
      });
      const csvBtn = el('button','button secondary','表示中をCSVで保存');
      csvBtn.type = 'button';
      csvBtn.addEventListener('click', () => {
        const lines = ['都道府県,指標,年,値,単位,前回年,前回値,出典,取得日'];
        for (const r of rows) {
          const prev = prevOf(r[0], r[2]);
          lines.push([r[0], r[1], r[2], r[3], r[4], prev ? prev[0] : '', prev ? prev[1] : '', data.source, data.retrievedAt].join(','));
        }
        const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
        const a = el('a','');
        a.href = URL.createObjectURL(blob);
        a.download = `japan-industry-link_${indSel.value}_${yearSel.value}.csv`;
        a.click();
        URL.revokeObjectURL(a.href);
      });
      const vals = rows.map(r => r[3]);
      const summary = vals.length ? `平均 ${(vals.reduce((a,b)=>a+b,0)/vals.length).toLocaleString('ja-JP',{maximumFractionDigits:1})} ${rows[0]?.[4] ?? ''}／最大 ${Math.max(...vals).toLocaleString('ja-JP')}／最小 ${Math.min(...vals).toLocaleString('ja-JP')}（表示中の都道府県の単純集計。率・平均価格などの合計は意味を持たないため平均のみ示します）` : '';
      tableBox.replaceChildren(el('p','meta',`${rows.length}件を表示（全${statsRows.length.toLocaleString('ja-JP')}件）。${summary}。比較は同じ都道府県・指標の直近の前回掲載値との差です。`), csvBtn, table);
    };
    indSel.addEventListener('change', () => { drawYears(); draw(); });
    yearSel.addEventListener('change', draw);
    search.addEventListener('input', draw);
    drawYears(); draw();
    const src = el('a','button secondary','出典を開く'); src.href = data.sourceUrl; src.target='_blank'; src.rel='noopener noreferrer';
    statsBox.replaceChildren(
      el('p','meta',`出典：${data.source}／取得日：${data.retrievedAt}／利用条件：${data.license}`),
      el('p','meta', data.note), indSel, yearSel, search, tableBox, src);
  } catch {
    statsBox.replaceChildren(el('p','','公式統計データは未取得です。'));
  }

  try {
    const res = await fetch('data/facilities.json');
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as FacilitiesFile;
    if (!data.items && data.parts) { data.items = []; for (const part of data.parts) { const pr = await fetch(`data/${part}`); const pj = (await pr.json()) as {items: NonNullable<FacilitiesFile['items']>}; data.items.push(...pj.items); } }
    const facItems = data.items ?? [];
    const cats = [...new Set(facItems.map(i => i.category))].sort();
    const catSel = el('select','input');
    const all = el('option','','すべての分類'); all.value=''; catSel.append(all);
    for (const c of cats) { const n = facItems.filter(i => i.category===c).length; const o = el('option','',`${c}（${n}件）`); o.value=c; catSel.append(o); }
    const search = el('input','input'); search.placeholder='名称・住所で検索';
    const list = el('div','card-grid');
    const count = el('p','meta','');
    const draw = () => {
      const q = search.value.trim();
      const items = facItems.filter(i => (!catSel.value || i.category===catSel.value) && (!q || i.name.includes(q) || i.address.includes(q)));
      count.textContent = `${items.length.toLocaleString('ja-JP')}件が該当（全${facItems.length.toLocaleString('ja-JP')}件、先頭100件を表示）`;
      list.replaceChildren(...items.slice(0,100).map(i => {
        const card = el('article','card');
        card.append(el('h3','',i.name), el('p','',`分類：${i.category}`),
          el('p','',`住所：${i.address || '未確認'}`),
          el('p','meta',`位置：${i.lat.toFixed(5)}, ${i.lon.toFixed(5)}／確認状況：公開データ掲載（設備・生産能力は未掲載）`));
        const map = el('a','button secondary','地図で開く');
        map.href = `https://www.openstreetmap.org/?mlat=${i.lat}&mlon=${i.lon}#map=15/${i.lat}/${i.lon}`;
        map.target='_blank'; map.rel='noopener noreferrer'; card.append(map);
        if (i.website) { const a = el('a','button secondary','公式サイト'); a.href=i.website; a.target='_blank'; a.rel='noopener noreferrer'; card.append(a); }
        return card;
      }));
      if (!items.length) list.append(el('p','','該当するデータがありません。'));
    };
    catSel.addEventListener('change', draw);
    search.addEventListener('input', draw);
    draw();
    const src = el('a','button secondary','出典を開く'); src.href=data.sourceUrl; src.target='_blank'; src.rel='noopener noreferrer';
    facBox.replaceChildren(
      el('p','meta',`出典：${data.source}／取得日：${data.retrievedAt}／利用条件：${data.license}`),
      el('p','meta', data.note), catSel, search, count, list, src);
  } catch {
    facBox.replaceChildren(el('p','','施設データは未取得です。'));
  }
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/search')) void renderSearch();
  else if (hash.startsWith('#/technologies')) renderTechnologies();
  else if (hash.startsWith('#/regions')) void renderRegions();
  else if (hash.startsWith('#/register')) renderRegister();
  else if (hash.startsWith('#/requests')) renderRequests();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else if (hash.startsWith('#/data')) void renderData();
  else void renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
