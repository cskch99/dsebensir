/* Chinese wording for suvat-car.html — terminology follows the HKEAA
 * DSE Physics curriculum & assessment guide (hkeaa-c-schema.pdf). */
window.LANG_ZH = {
  '@title': 'SUVAT — 一維車運動模擬器 | 互動課 | DSE Ben Sir',

  'SUVAT car motion': 'SUVAT 車運動',
  'SUVAT — 1D Car Motion Simulator': 'SUVAT — 一維車運動模擬器',
  'Uniformly accelerated straight-line motion, live: set the initial velocity, acceleration and run time, then watch the car travel while the displacement–time and velocity–time graphs are drawn in real time.':
    '均勻加速直線運動，實時演示：設定初速度、加速度和運行時間，看著車前進，同時位移–時間和速度–時間圖實時繪製。',

  'Initial velocity\u00a0 u \u00a0=': '初速度 u =',
  'Acceleration\u00a0 a \u00a0=': '加速度 a =',
  'Max simulation time\u00a0 t': '最長模擬時間 t',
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