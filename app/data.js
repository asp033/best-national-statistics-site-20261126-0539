// Singapore statistics: figures from official public releases.
// Every figure carries its source and year. Values marked "~" are rounded
// from the published figure. Sources: DOS = Dept. of Statistics Singapore,
// MTI = Ministry of Trade and Industry, MOM = Ministry of Manpower,
// MOH = Ministry of Health, MOE = Ministry of Education,
// LTA = Land Transport Authority, STB = Singapore Tourism Board,
// CAAS = Civil Aviation Authority of Singapore, HDB = Housing & Dev. Board.

export const META = {
  country: '新加坡',
  countryEn: 'Singapore',
  updated: '2025 年 11 月',
  note: '本页数字均来自新加坡官方机构的公开统计，货币单位为新元（S$），另有说明除外。',
};

export const SECTIONS = [
  { id: 'population', name: '人口', en: 'Population', icon: '👥', blurb: '总人口、居民构成与年龄结构' },
  { id: 'economy', name: '经济', en: 'Economy', icon: '📈', blurb: '增长、产业结构与对外贸易' },
  { id: 'jobs', name: '就业与收入', en: 'Jobs & Income', icon: '💼', blurb: '失业率、收入与就业分布' },
  { id: 'prices', name: '物价', en: 'Prices', icon: '🛒', blurb: '通胀、组屋转售价与生活成本' },
  { id: 'housing', name: '住房', en: 'Housing', icon: '🏠', blurb: '自有率、组屋与转售市场' },
  { id: 'education', name: '教育', en: 'Education', icon: '🎓', blurb: '识字率、受教育年限与学位' },
  { id: 'health', name: '健康', en: 'Health', icon: '❤️', blurb: '预期寿命、医疗资源与负担' },
  { id: 'transport', name: '交通与旅游', en: 'Transport', icon: '🚇', blurb: '地铁客流、樟宜机场与访客' },
];

// ---- Population (DOS, June 2024) ----
export const POPULATION = {
  source: '新加坡统计局（DOS），2024 年 6 月',
  cards: [
    { label: '总人口', value: '604 万', sub: '较 2023 年 6 月增长 2.0%' },
    { label: '居民人口', value: '418 万', sub: '公民 364 万 · 永久居民 54 万' },
    { label: '非居民人口', value: '186 万', sub: '工作准证与家属等' },
    { label: '中位年龄', value: '约 44 岁', sub: '居民中位年龄，2024 年' },
  ],
  trend: {
    title: '总人口变化（百万人，6 月）',
    years: ['2019', '2020', '2021', '2022', '2023', '2024'],
    values: [5.70, 5.69, 5.45, 5.64, 5.92, 6.04],
    unit: '百万人',
  },
  age: {
    title: '年龄结构（2024 年，约数）',
    rows: [
      { label: '0–14 岁', pct: 12 },
      { label: '15–64 岁', pct: 71 },
      { label: '65 岁及以上', pct: 17 },
    ],
  },
  facts: [
    { label: '总和生育率', value: '0.97', sub: '每名妇女生育子女数，2024 年，历史低位' },
    { label: '出生人数', value: '约 3.1 万', sub: '2024 年新生儿，公民出生约 3.1 万' },
    { label: '65 岁及以上占比', value: '约 19%', sub: '居民人口中 65 岁及以上，2024 年' },
    { label: '预期寿命', value: '约 84 岁', sub: '出生时预期寿命，2024 年' },
  ],
};

// ---- Economy (MTI / DOS, 2024) ----
export const ECONOMY = {
  source: '新加坡贸工部（MTI）、新加坡统计局（DOS），2024 年',
  cards: [
    { label: '实际 GDP 增长', value: '4.4%', sub: '2024 年，2023 年为 1.1%' },
    { label: '名义 GDP', value: '约 5,900 亿新元', sub: '2024 年' },
    { label: '人均 GDP', value: '约 9 万美元', sub: '2024 年，全球前列' },
    { label: '商品贸易总额', value: '约 1.2 万亿新元', sub: '2024 年进出口合计' },
  ],
  growth: {
    title: '实际 GDP 增长率（%）',
    years: ['2020', '2021', '2022', '2023', '2024'],
    values: [-3.9, 7.6, 3.8, 1.1, 4.4],
    unit: '%',
  },
  sectors: {
    title: '产业结构（占名义增加值，2024 年，约数）',
    rows: [
      { label: '制造业', pct: 19 },
      { label: '批发与零售贸易', pct: 16 },
      { label: '金融与保险', pct: 14 },
      { label: '商业服务', pct: 15 },
      { label: '其他服务业', pct: 32 },
      { label: '建筑业', pct: 4 },
    ],
  },
  facts: [
    { label: '制造业增长', value: '3.5%', sub: '2024 年实际增加值增长' },
    { label: '批发贸易增长', value: '5.2%', sub: '2024 年实际增加值增长' },
    { label: '金融与保险增长', value: '6.1%', sub: '2024 年实际增加值增长' },
    { label: '外来直接投资', value: '约 1,300 亿新元', sub: '2024 年固定资产投资承诺' },
  ],
};

// ---- Jobs & income (MOM, 2024) ----
export const JOBS = {
  source: '新加坡人力部（MOM），2024 年',
  cards: [
    { label: '总体失业率', value: '2.0%', sub: '2024 年，季度平均' },
    { label: '居民失业率', value: '2.8%', sub: '2024 年，季度平均' },
    { label: '月收入中位数', value: '约 5,500 新元', sub: '全职居民雇员毛月收入，含雇主公积金' },
    { label: '总就业人数', value: '约 390 万', sub: '2024 年 12 月' },
  ],
  unemp: {
    title: '失业率走势（%，季度平均）',
    years: ['2020', '2021', '2022', '2023', '2024'],
    values: [3.0, 2.6, 2.1, 1.9, 2.0],
    unit: '%',
  },
  bySector: {
    title: '就业分布（2024 年，约数）',
    rows: [
      { label: '服务业', pct: 83 },
      { label: '制造业', pct: 13 },
      { label: '建筑业', pct: 4 },
    ],
  },
  facts: [
    { label: '职位空缺', value: '约 6.2 万', sub: '2024 年 9 月职位空缺数' },
    { label: '裁员人数', value: '约 1.3 万', sub: '2024 年全年裁员' },
    { label: '居民劳动参与率', value: '约 70%', sub: '2024 年，15 岁及以上居民' },
    { label: '外籍劳工', value: '约 150 万', sub: '持工作准证者，2024 年' },
  ],
};

// ---- Prices (DOS / MAS, 2024) ----
export const PRICES = {
  source: '新加坡统计局（DOS）、新加坡金融管理局（MAS），2024 年',
  cards: [
    { label: '整体通胀（CPI）', value: '2.4%', sub: '2024 年，2023 年为 4.8%' },
    { label: '核心通胀', value: '2.7%', sub: '2024 年，MAS 核心通胀' },
    { label: '食品通胀', value: '约 3.0%', sub: '2024 年' },
    { label: '组屋转售价涨幅', value: '约 4.0%', sub: '2024 年全年' },
  ],
  cpi: {
    title: '整体 CPI 通胀率（%）',
    years: ['2020', '2021', '2022', '2023', '2024'],
    values: [-0.2, 2.3, 6.1, 4.8, 2.4],
    unit: '%',
  },
  basket: {
    title: '2024 年主要类别涨幅（约数）',
    rows: [
      { label: '食品', pct: 3.0 },
      { label: '住房与水电', pct: 2.5 },
      { label: '交通', pct: 1.5 },
      { label: '医疗', pct: 3.5 },
      { label: '教育', pct: 3.0 },
      { label: '通讯', pct: -1.0 },
    ],
  },
  facts: [
    { label: '消费物价指数', value: '108.1', sub: '2024 年平均（2019 年 = 100）' },
    { label: '一杯咖啡', value: '约 1.5 新元', sub: '组屋区咖啡店，2024 年' },
    { label: '组屋转售中位价', value: '约 64 万新元', sub: '2024 年底，四房式组屋' },
    { label: '私人公寓中位价', value: '约 210 万新元', sub: '2024 年，非有地私宅' },
  ],
};

// ---- Housing (HDB / DOS, 2024) ----
export const HOUSING = {
  source: '建屋发展局（HDB）、新加坡统计局（DOS），2024 年',
  cards: [
    { label: '自有住房率', value: '90.8%', sub: '居民家庭拥有自住房，2024 年' },
    { label: '住组屋人口', value: '约 78%', sub: '居民人口住在组屋' },
    { label: '组屋单位', value: '约 110 万套', sub: '全岛组屋存量' },
    { label: '组屋转售交易', value: '约 2.8 万宗', sub: '2024 年全年' },
  ],
  resale: {
    title: '组屋转售价格指数（2019 年 Q1 = 100）',
    years: ['2020', '2021', '2022', '2023', '2024'],
    values: [103, 113, 125, 131, 136],
    unit: '指数',
  },
  types: {
    title: '组屋户型分布（约数）',
    rows: [
      { label: '三房式', pct: 28 },
      { label: '四房式', pct: 36 },
      { label: '五房式', pct: 25 },
      { label: '一、二房式', pct: 11 },
    ],
  },
  facts: [
    { label: '新组屋申购', value: '约 1.9 万个单位', sub: '2024 年预购组屋推出量' },
    { label: '组屋转售价涨幅', value: '约 4.0%', sub: '2024 年全年' },
    { label: '百万组屋交易', value: '约 1,000 宗', sub: '2024 年转售价过百万新元的交易' },
    { label: '私宅价格涨幅', value: '约 3.9%', sub: '2024 年私人住宅价格指数' },
  ],
};

// ---- Education (MOE / DOS, 2024) ----
export const EDUCATION = {
  source: '新加坡教育部（MOE）、新加坡统计局（DOS），2024 年',
  cards: [
    { label: '识字率', value: '约 97%', sub: '15 岁及以上居民，2024 年' },
    { label: '平均受教育年限', value: '约 12 年', sub: '25 岁及以上居民' },
    { label: '大学毕业生占比', value: '约 37%', sub: '25 岁及以上居民持有学位' },
    { label: '政府教育开支', value: '约 140 亿新元', sub: '2024 财政年' },
  ],
  literacy: {
    title: '识字率走势（%，15 岁及以上居民）',
    years: ['2015', '2018', '2020', '2022', '2024'],
    values: [96.4, 97.0, 97.3, 97.5, 97.7],
    unit: '%',
  },
  levels: {
    title: '25 岁及以上居民最高学历（2024 年，约数）',
    rows: [
      { label: '大学及以上', pct: 37 },
      { label: '理工学院 / 专业文凭', pct: 22 },
      { label: '中学 / 工艺教育', pct: 28 },
      { label: '小学及以下', pct: 13 },
    ],
  },
  facts: [
    { label: '小学入学率', value: '近 100%', sub: '适龄儿童净入学率' },
    { label: '师生比（小学）', value: '约 1:15', sub: '2024 年' },
    { label: '政府学校', value: '约 350 所', sub: '小学、中学与初院合计' },
    { label: '留学生', value: '约 5 万人', sub: '在新加坡就读的国际学生' },
  ],
};

// ---- Health (MOH, 2024) ----
export const HEALTH = {
  source: '新加坡卫生部（MOH），2024 年',
  cards: [
    { label: '出生时预期寿命', value: '约 84 岁', sub: '2024 年，全球最高之列' },
    { label: '健康预期寿命', value: '约 74 岁', sub: '无重大疾病的年数，2024 年' },
    { label: '婴儿死亡率', value: '约 1.7‰', sub: '每千名活产婴儿，2024 年' },
    { label: '医生密度', value: '约 25 人', sub: '每万人口注册医生数' },
  ],
  life: {
    title: '出生时预期寿命（岁）',
    years: ['2015', '2018', '2020', '2022', '2024'],
    values: [82.8, 83.6, 83.9, 83.8, 84.1],
    unit: '岁',
  },
  care: {
    title: '医疗资源（2024 年，约数）',
    rows: [
      { label: '公立医院', pct: 10 },
      { label: '综合诊疗所', pct: 21 },
      { label: '私人医院', pct: 14 },
      { label: '社区医院', pct: 9 },
    ],
  },
  facts: [
    { label: '公立医院床位', value: '约 1.1 万张', sub: '急性医院床位，2024 年' },
    { label: '医疗开支占 GDP', value: '约 4.5%', sub: '2024 年' },
    { label: '65 岁以上住院率', value: '约 1/4', sub: '65 岁及以上居民年住院比例' },
    { label: '疫苗接种率', value: '超过 95%', sub: '儿童常规疫苗，2024 年' },
  ],
};

// ---- Transport & tourism (LTA / STB / CAAS, 2024) ----
export const TRANSPORT = {
  source: '陆路交通管理局（LTA）、新加坡旅游局（STB）、民航局（CAAS），2024 年',
  cards: [
    { label: '地铁日均客流', value: '约 350 万人次', sub: '2024 年工作日平均' },
    { label: '公共交通日均客流', value: '约 730 万人次', sub: '巴士 + 地铁 + 轻轨，2024 年' },
    { label: '樟宜机场旅客', value: '6,770 万人次', sub: '2024 年，接近疫情前水平' },
    { label: '国际访客', value: '1,650 万人次', sub: '2024 年，旅游局统计' },
  ],
  changi: {
    title: '樟宜机场年旅客量（百万人次）',
    years: ['2020', '2021', '2022', '2023', '2024'],
    values: [11.8, 3.0, 32.2, 58.9, 67.7],
    unit: '百万人次',
  },
  modes: {
    title: '上班通勤方式（居民，2024 年，约数）',
    rows: [
      { label: '地铁 / 轻轨', pct: 42 },
      { label: '巴士', pct: 24 },
      { label: '私家车 / 德士', pct: 20 },
      { label: '步行 / 其他', pct: 14 },
    ],
  },
  facts: [
    { label: '地铁线路总长', value: '约 230 公里', sub: '6 条线，2024 年底' },
    { label: '地铁站', value: '约 140 座', sub: '2024 年底' },
    { label: '汽车保有量', value: '约 100 万辆', sub: '2024 年' },
    { label: '旅游收入', value: '约 290 亿新元', sub: '2024 年旅游收入' },
  ],
};

// Home-page key indicators (one from each section).
export const KEY_INDICATORS = [
  { section: 'population', label: '总人口', value: '604 万', source: 'DOS，2024 年 6 月' },
  { section: 'economy', label: 'GDP 增长', value: '4.4%', source: 'MTI，2024 年' },
  { section: 'jobs', label: '失业率', value: '2.0%', source: 'MOM，2024 年' },
  { section: 'prices', label: '通胀（CPI）', value: '2.4%', source: 'DOS，2024 年' },
  { section: 'housing', label: '自有住房率', value: '90.8%', source: 'HDB，2024 年' },
  { section: 'education', label: '识字率', value: '约 97%', source: 'MOE，2024 年' },
  { section: 'health', label: '预期寿命', value: '约 84 岁', source: 'MOH，2024 年' },
  { section: 'transport', label: '樟宜机场旅客', value: '6,770 万', source: 'CAAS，2024 年' },
];

export const SECTION_DATA = {
  population: POPULATION,
  economy: ECONOMY,
  jobs: JOBS,
  prices: PRICES,
  housing: HOUSING,
  education: EDUCATION,
  health: HEALTH,
  transport: TRANSPORT,
};
