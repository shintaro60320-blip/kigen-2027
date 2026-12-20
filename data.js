// 2027年の期限（2026-12-21 時点の調べ・一次資料は各行の u）。guess=公式の発表前で前の年の例から置いた日付／local=自治体で違う
window.KIGEN_Q = [
  { k: 'shohi', t: '消費税', def: 'no', opts: [['no', '納めていない（免税）'], ['yes', '納めている（インボイス登録など）']] },
  { k: 'hito', t: '人を雇っている', def: 'no', opts: [['no', '雇っていない'], ['yes', '給料を払っている（源泉徴収あり）']] },
  { k: 'yotei', t: '予定納税', def: 'no', opts: [['no', '通知が来ていない'], ['yes', '通知が来る（前年の所得税が15万円以上）']] },
  { k: 'shokyaku', t: '仕事用の機械・備品', def: 'yes', opts: [['yes', 'ある（減価償却している機械・備品）'], ['no', 'ない']] },
  { k: 'aoshinsei', t: '青色申告', def: 'ao', opts: [['ao', 'もう青色'], ['shiro', '白色（2027年から青色にしたい）'], ['shiro2', '白色のまま']] },
  { k: 'chiho', t: '住民税・事業税の目安', def: 'yes', opts: [['yes', '入れる（自治体で違う）'], ['no', '入れない']] }
];
var NTA_SHOTOKU = 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2020.htm';
window.KIGEN_ROWS = [
  { d: '2027-01-20', t: '源泉所得税（納期の特例）7〜12月分の納付', if: { hito: ['yes'] }, n: '納期の特例の承認を受けている人。特例が無い人は毎月10日に納めます。', u: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2505.htm', src: '国税庁' },
  { d: '2027-02-01', t: '法定調書合計表・源泉徴収票（税務署）／給与支払報告書（市区町村）', if: { hito: ['yes'] }, n: '原則1/31が日曜のため2/1。士業などへの報酬を払った場合も対象になることがあります。', u: 'https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/01.htm', src: '国税庁' },
  { d: '2027-02-01', t: '償却資産の申告（固定資産税）', if: { shokyaku: ['yes'] }, guess: true, local: true, n: '原則1/31（2027年は日曜）。持っている資産が少なくても「該当なし」の申告を求める市区町村があります。', u: 'https://www.tax.metro.tokyo.lg.jp/kazei/work/shokyak_sis', src: '東京都主税局（例）' },
  { d: '2027-02-16', t: '確定申告の受付が始まる（2026年分）', n: '3/15 まで。早めに出すと還付も早い。', u: NTA_SHOTOKU, src: '国税庁' },
  { d: '2027-03-15', t: '所得税の確定申告・納付（2026年分）', u: NTA_SHOTOKU, src: '国税庁' },
  { d: '2027-03-15', t: '青色申告承認申請書（2027年分から青色にする）', if: { aoshinsei: ['shiro'] }, n: '1/16 以後に開業した人は開業から2か月以内。', u: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2070.htm', src: '国税庁' },
  { d: '2027-03-31', t: '消費税・地方消費税の申告・納付（2026年分）', if: { shohi: ['yes'] }, n: '2割特例はこの申告（2026年分）まで。2027年分・2028年分は「3割特例」（免税から登録した個人事業者・使えるかは個別に確かめる）。', u: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6601.htm', src: '国税庁' },
  { d: '2027-04-23', t: '所得税の振替納税の引き落とし（2026年分）', guess: true, n: '国税庁は「確定次第掲載」。前の年（2025年分）は4/23。振替納税の届出をした人だけ。', u: 'https://www.nta.go.jp/taxes/nozei/nofu/24200042/noufu_kigen.htm', src: '国税庁' },
  { d: '2027-04-30', t: '消費税の振替納税の引き落とし（2026年分）', if: { shohi: ['yes'] }, n: '振替納税の届出をした人だけ。', u: 'https://www.nta.go.jp/publication/pamph/pdf/0026010-079_02.pdf', src: '国税庁（手引）' },
  { d: '2027-06-15', t: '予定納税額の通知が届くころ', if: { yotei: ['yes'] }, u: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2040.htm', src: '国税庁' },
  { d: '2027-06-30', t: '住民税（普通徴収）第1期', if: { chiho: ['yes'] }, guess: true, local: true, n: '6・8・10・翌1月の4回が多い。日付はお住まいの市区町村の納付書で確かめる。', u: 'https://www.city.shinjuku.lg.jp/hoken/file04_04_00001.html', src: '新宿区（例）' },
  { d: '2027-07-12', t: '源泉所得税（納期の特例）1〜6月分の納付', if: { hito: ['yes'] }, guess: true, n: '原則7/10（2027年は土曜）。', u: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2505.htm', src: '国税庁' },
  { d: '2027-08-02', t: '予定納税 第1期', if: { yotei: ['yes'] }, n: '7/31 が土曜のため 8/2。', u: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2040.htm', src: '国税庁' },
  { d: '2027-08-31', t: '住民税 第2期', if: { chiho: ['yes'] }, guess: true, local: true, u: 'https://www.city.shinjuku.lg.jp/hoken/file04_04_00001.html', src: '新宿区（例）' },
  { d: '2027-08-31', t: '個人事業税 第1期', if: { chiho: ['yes'] }, guess: true, local: true, n: '決まった業種で、所得が290万円（事業主控除）を超える人。8月・11月が多い。', u: 'https://www.tax.metro.tokyo.lg.jp/kazei/work/kojin_ji', src: '東京都主税局（例）' },
  { d: '2027-11-01', t: '住民税 第3期', if: { chiho: ['yes'] }, guess: true, local: true, n: '10/31 が日曜のため繰り下げ（新宿区の例）。', u: 'https://www.city.shinjuku.lg.jp/hoken/file04_04_00001.html', src: '新宿区（例）' },
  { d: '2027-11-30', t: '予定納税 第2期', if: { yotei: ['yes'] }, u: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2040.htm', src: '国税庁' },
  { d: '2027-11-30', t: '個人事業税 第2期', if: { chiho: ['yes'] }, guess: true, local: true, u: 'https://www.tax.metro.tokyo.lg.jp/kazei/work/kojin_ji', src: '東京都主税局（例）' },
  { d: '2027-12-27', t: '年内に済ませること：帳簿の締め・領収書の整理・来年の青色申告の準備', n: '期限ではなく段取りの目安（年末年始の休み前）。', u: '', src: '' }
];
