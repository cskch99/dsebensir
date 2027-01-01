/* Chinese wording for refraction-angles.html — terminology follows the HKEAA
 * DSE Physics curriculum & assessment guide (Chinese OCR).
 * Keys are exact text-node contents (trimmed); rules handle dynamic strings. */
window.LANG_ZH = {
  '@title': '入射角與折射角 — 實驗 2.1 | 互動模擬 | DSE Ben Sir',

  /* breadcrumb / hero */
  'Waves': '波動',
  'Angles of incidence & refraction': '入射角與折射角',
  'Angles of Incidence & Refraction — Experiment 2.1': '入射角與折射角 — 實驗 2.1',
  'Direct a ray from the straight edge into the centre of a semicircular block and watch it bend':
    '把光線由直邊射入半圓形玻璃塊的中心，觀察它進入玻璃時向法線',
  'toward': '偏向',
  'the normal as it enters the glass. Read θ₁ and θ₂ straight off the protractor, then compare the two ratios the experiment is really about:':
    '折。從量角器直接讀出 θ₁ 和 θ₂，然後比較這個實驗真正重要的兩個比值：',
  'i/r': 'i/r',
  '(which drifts) and': '（會漂移）以及',
  'sin i / sin r': 'sin i / sin r',
  '(which stays fixed at the refractive index n).': '（固定於折射率 n）。',

  /* stage */
  'EXPERIMENT 2.1 · RAY FROM THE STRAIGHT EDGE INTO THE CENTRE': '實驗 2.1 · 光線由直邊射向中心',
  'Drag the ray box to aim the beam \u00a0·\u00a0 use the sliders for θ₁ and n':
    '拖動光源箱以對準光線 \u00a0·\u00a0 用滑桿調校 θ₁ 和 n',

  /* live readout */
  'Live readout': '即時讀數',
  'Incidence θ₁ (i)': '入射角 θ₁ (i)',
  'Refraction θ₂ (r)': '折射角 θ₂ (r)',
  'Ratio i ∕ r': '比值 i ∕ r',
  'not constant': '並非常數',
  'sin i ∕ sin r': 'sin i ∕ sin r',
  '= n · constant': '= n · 常數',
  'The angle ratio': '角度比值',
  'i/r drifts': 'i/r 會漂移',
  'as you change θ₁, but': '— 改變 θ₁ 時，但',
  'sin i / sin r stays at n': 'sin i / sin r 保持於 n',
  '— that is Snell’s law, and why we use sines, not angles, to describe refraction.':
    '— 這就是折射定律，也是我們用正弦值而非角度來描述折射的原因。',
  /* dynamic insight (rewritten on every slider input) */
  'At θ₁ =': '在 θ₁ =',
  ', i/r =': '，i/r =',
  'but sin i / sin r =': '但 sin i / sin r =',
  '= n. Turn θ₁ and notice: the sine ratio never moves.':
    '= n。轉動 θ₁ 便會見到：正弦比值從不移動。',

  /* controls */
  'Controls': '控制面板',
  'Angle of incidence θ₁': '入射角 θ₁',
  'Step 0.2° — or drag the ray box on the canvas.': '步進 0.2° — 或直接在畫布上拖動光源箱。',
  'Block refractive index n': '玻璃塊折射率 n',
  'Acrylic ≈ 1.49, glass ≈ 1.50. The beam travels from air (n = 1.00) into the block.':
    '有機玻璃 ≈ 1.49，玻璃 ≈ 1.50。光線由空氣（n = 1.00）射入玻璃塊。',

  /* Snell graph card */
  'Snell’s law graph': '折射定律圖線',
  'Every (sin r, sin i) pair lands on a': '每對 (sin r, sin i) 都落在',
  'straight line through the origin': '過原點的一條直線上',
  '— its slope is the refractive index': '— 其斜率就是折射率',
  '. That is exactly why': '。這正是',
  'sin i / sin r is constant': 'sin i / sin r 是常數',
  ', while i / r is not. Move the n slider and watch the slope change.':
    '，而 i / r 則不是。移動 n 滑桿，觀察斜率變化。',

  /* the physics */
  'The physics': '物理原理',
  'air': '空氣',
  '— Snell’s law at the flat face (air → glass bends': '— 平直界面上的折射定律（空氣 → 玻璃向',
  'the normal, so r < i).': '法線折，所以 r < i)。',
  'The ray is aimed at the': '光線對準玻璃塊的',
  'centre': '中心',
  'of the block. Inside the glass it travels along a': '。在玻璃內，它沿著',
  'radius': '半徑',
  ', and every normal to a circular arc passes through the centre — so it meets the curved face head-on and':
    '移動，而圓弧上任何法線都通過圓心 — 所以光線垂直射向曲面並',
  'leaves without bending again': '不再折而離開',
  '. That is why θ₁ and θ₂ can be read straight off the protractor.':
    '。這就是 θ₁ 和 θ₂ 可直接從量角器讀出的原因。',
  'Going from a less dense to a denser medium,': '由光疏介質進入光密介質時，',
  'total internal reflection cannot occur': '不可能發生全內反射',
  'here — a refracted ray always exists.': '— 折射光線總存在。',

  /* how to run it */
  'How to run it': '實驗步驟',
  'The semicircular block sits on the protractor with its straight edge on the 90°–90° line and its centre on the protractor’s centre.':
    '半圓形玻璃塊放在量角器上，直邊對準 90°–90° 線，圓心對準量角器的中心。',
  'Direct the ray from the': '把光線由',
  'straight edge': '直邊',
  'towards the centre of the block.': '射向玻璃塊的中心。',
  'Record the angle of refraction θ₂ for different angles of incidence θ₁.':
    '記錄不同入射角 θ₁ 對應的折射角 θ₂。',
  'Compute sin θ₁ and sin θ₂, and plot sin θ₁ against sin θ₂ to study the relationship between the two angles.':
    '計算 sin θ₁ 和 sin θ₂，並以 sin θ₁ 對 sin θ₂作圖，研究兩個角之間的關係。',
  'Precaution:': '注意：',
  'in a real lab the ray box becomes very hot after it is switched on — be careful when moving it. (This one is safe to drag.)':
    '在真實實驗中，光源箱開啟後會很熱 — 移動時請小心。（這一個可以安全拖動。）',

  /* chrome not covered by the CORE dictionary */
  'Open menu': '開啟選單',
  'WhatsApp: +852 9163 4049': 'WhatsApp：+852 9163 4049',
  'Interactive simulation: a ray box sends a beam from air into a semicircular glass block on a protractor; the beam refracts toward the normal and the ratios i/r and sin i / sin r are shown.':
    '互動模擬：光源箱把光線由空氣射入量角器上的半圓形玻璃塊；光線向法線折射，並顯示 i/r 和 sin i / sin r 兩個比值。',
  'Graph of sin theta i against sin theta r: a straight line through the origin whose slope is the refractive index.':
    'sin theta i 對 sin theta r 的圖線：過原點的直線，斜率為折射率。'
};

/* rules for dynamic text: canvas fillText (graph axes, ray labels) */
window.LANG_ZH_RULES = [
  [/sin r\s+\(refraction\)/, 'sin r（折射）'],
  [/sin i\s+\(incidence\)/, 'sin i（入射）'],
  [/incident ray/, '入射光線'],
  [/reflected ray/, '反射光線'],
  [/refracted ray/, '折射光線']
];