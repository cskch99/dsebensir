/* Chinese wording for suvat-throw-upward.html — terminology follows the
 * HKEAA DSE Physics curriculum & assessment guide (hkeaa-c-schema.pdf). */
window.LANG_ZH = {
  '@title': 'SUVAT — 上拋球模擬器 | 互動課 | DSE Ben Sir',

  'SUVAT ball thrown upward': 'SUVAT 上拋球',
  'SUVAT — Ball Thrown Upward Simulator': 'SUVAT — 上拋球模擬器',
  'A ball thrown straight up under gravity: set the initial velocity — acceleration is always −9.81 m/s² — then watch the ball rise and fall while the displacement–time, velocity–time and acceleration–time graphs are drawn in real time.':
    '在重力下豎直上拋的球：設定初速度 — 加速度永遠是 −9.81 米/秒² — 看著球上升和下落，同時位移–時間、速度–時間和加速度–時間圖實時繪製。',
  'a = −9.81 m/s² (always)': 'a = −9.81 米/秒²（永遠）',
  'upward is positive · run time fixed at 12 s': '向上為正 · 運行時間固定為 12 秒',

  'Initial velocity\u00a0 u \u00a0=': '初速度 u =',
  'm': '米',

  '▶ Start': '▶ 開始',
  '⏸ Pause / Resume': '⏸ 暫停 / 繼續',
  '↺ Reset': '↺ 重設'
};

window.LANG_ZH_RULES = [
  [/(\d[\d.]*)\s*m\/s²/, '$1 米/秒²'],
  [/(\d[\d.]*)\s*m\/s/, '$1 米/秒'],
  [/(\d[\d.]*)\s*m\b/, '$1 米'],
  [/(\d[\d.]*)\s*s\b/, '$1 秒'],
  [/running/, '運行中'],
  [/paused/, '暫停中'],
  [/finished/, '已完成']
];