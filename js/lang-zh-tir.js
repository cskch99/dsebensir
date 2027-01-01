/* Chinese wording for total-internal-reflection.html — terminology follows the
 * HKEAA DSE Physics curriculum & assessment guide (Chinese OCR).
 * Keys are exact text-node contents (trimmed); rules handle dynamic strings. */
window.LANG_ZH = {
  '@title': '全內反射 — 實驗 2.2 | 互動模擬 | DSE Ben Sir',

  /* breadcrumb / hero */
  'Waves': '波動',
  'Total internal reflection': '全內反射',
  'Total Internal Reflection — Experiment 2.2': '全內反射 — 實驗 2.2',
  'The classic ray-box experiment as a living dark-room bench: shine a beam into a semicircular acrylic block on a 360° protractor, slow down through the critical angle, and watch the refracted ray fade while the reflected ray swells to full brightness. Every beam obeys the real Fresnel energy split — not a cartoon.':
    '把經典的光源箱實驗搬上暗房實驗桌：把光線射入置於 360° 量角器上的半圓形有機玻璃塊，慢慢越過臨界角，看著折射光線消退，反射光線則增強至全亮。每一條光線都服從真實的菲涅爾能量分配 — 不是卡通。',

  /* stage */
  'EXPERIMENT 2.2 · SEMICIRCULAR BLOCK ON A 360° PROTRACTOR': '實驗 2.2 · 半圓形玻璃塊置於 360° 量角器上',
  'Drag the ray box to aim the beam \u00a0·\u00a0 use the sliders for θ₁, n₁ and n₂':
    '拖動光源箱以對準光線 \u00a0·\u00a0 用滑桿調校 θ₁、n₁ 和 n₂',

  /* live readout */
  'Live readout': '即時讀數',
  'Incidence θ₁': '入射角 θ₁',
  'Refraction θ₂': '折射角 θ₂',
  'Critical angle C': '臨界角 C',
  'Regime': '狀態',
  'no TIR possible': '不可能發生全內反射',
  'Reflected R': '反射 R',
  'Refracted T': '折射 T',
  /* status badge (rewritten on every slider input) */
  'Partial Reflection & Refraction': '部分反射與折射',
  'Near Critical Angle': '接近臨界角',
  'Total Internal Reflection': '全內反射',

  /* controls */
  'Controls': '控制面板',
  'Angle of incidence θ₁': '入射角 θ₁',
  'Step 0.2° — or drag the ray box on the canvas.': '步進 0.2° — 或直接在畫布上拖動光源箱。',
  'Block index n₁': '玻璃塊折射率 n₁',
  'Acrylic ≈ 1.49, glass ≈ 1.50, dense flint ≈ 1.80.':
    '有機玻璃 ≈ 1.49，玻璃 ≈ 1.50，重火石玻璃 ≈ 1.80。',
  'Outer index n₂': '外部介質折射率 n₂',
  'Air = 1.00. Raise it above n₁ to immerse the block — total internal reflection then becomes impossible.':
    '空氣 = 1.00。把它調至高於 n₁，把玻璃塊浸入較光密的介質 — 全內反射便不可能發生。',

  /* the physics */
  'The physics': '物理原理',
  '— Snell’s law at the flat face.': '— 平直界面上的折射定律。',
  '— the critical angle, defined only when n₁ > n₂. For θ₁ ≥ C the refracted ray vanishes:':
    '— 臨界角，只在 n₁ > n₂ 時存在。當 θ₁ ≥ C 時，折射光線消失：',
  'total internal reflection': '全內反射',
  'Beam brightness is the': '光線亮度是',
  'unpolarised Fresnel split': '非偏振菲涅爾分配',
  '— so the reflected ray genuinely starts dim (~4% at normal incidence) and flares as θ₁ → C.':
    '— 所以反射光線確實由暗淡開始（正入射時約 4%），並隨 θ₁ → C 而增亮。',

  /* how to run it */
  'How to run it': '實驗步驟',
  'The semicircular block sits on the protractor with its straight edge on the 90°–90° line and its centre on the protractor’s centre.':
    '半圓形玻璃塊放在量角器上，直邊對準 90°–90° 線，圓心對準量角器的中心。',
  'Aim the ray box so the beam heads for the centre of the block through the curved edge (it enters along a radius, undeviated).':
    '對準光源箱，使光線經曲面射向玻璃塊的中心（沿半徑進入，不偏折）。',
  'Slowly increase θ₁ and watch the refracted ray dim and bend towards 90°, while the reflected ray brightens.':
    '慢慢增大 θ₁，觀察折射光線變暗並偏向 90°，同時反射光線變亮。',
  'When the refraction angle almost reaches 90°, that θ₁ is the critical angle C.':
    '當折射角接近 90° 時，該 θ₁ 就是臨界角 C。',
  'Increase θ₁ further — the refracted ray disappears completely and the reflected ray carries the full beam.':
    '再增大 θ₁ — 折射光線完全消失，反射光線承擔全部光束。',
  'Precaution:': '注意：',
  'in a real lab the ray box becomes very hot after it is switched on — be careful when moving it. (This one is safe to drag.)':
    '在真實實驗中，光源箱開啟後會很熱 — 移動時請小心。（這一個可以安全拖動。）',

  /* chrome not covered by the CORE dictionary */
  'Open menu': '開啟選單',
  /* override CORE 's'→'秒' so the R<sub>s</sub> subscript in the Fresnel
   * formula stays a literal subscript letter */
  's': 's',
  'WhatsApp: +852 9163 4049': 'WhatsApp：+852 9163 4049',
  'Interactive simulation: a ray box sends a light beam into a semicircular glass block on a protractor; the beam partially reflects and refracts until total internal reflection occurs.':
    '互動模擬：光源箱把光線射入量角器上的半圓形玻璃塊；光線部分反射、部分折射，直至發生全內反射。'
};

/* rules for dynamic text: canvas fillText (ray labels) */
window.LANG_ZH_RULES = [
  [/incident ray/, '入射光線'],
  [/reflected ray/, '反射光線'],
  [/refracted ray/, '折射光線']
];