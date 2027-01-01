/* Chinese wording for Introduction-to-Coordinates-Interactive.html —
 * terminology follows the HKEAA DSE curriculum guide (坐標/原點/象限/軸/距離)
 * and the page's own glosses (平移/反射/旋轉).
 * Keys are exact text-node contents (trimmed; nbsp written as \u00a0).
 * data-zh keys hold full Chinese HTML for prose blocks with inline markup. */
window.LANG_ZH = {
  '@title': '第十章 — 坐標簡介 · 互動筆記 | DSE Ben Sir',

  /* breadcrumb tail (the "/ …" node pattern in lang.js) */
  'Introduction to Coordinates': '坐標簡介',

  /* header */
  '📐 Chapter 10 — Introduction to Coordinates': '📐 第十章 — 坐標簡介',
  'c-sub': '中一數學 · 互動概念筆記 — 工作紙的每個概念，附可拖曳、滑動和變換的實時座標平面。',

  /* TOC */
  '10.1 Coordinate System': '10.1 座標系',
  '10.2 Distance': '10.2 距離',
  '10.3 Areas': '10.3 面積',
  '10.4 Translation': '10.4 平移',
  '10.4 Reflection': '10.4 反射',
  '10.4 Rotation': '10.4 旋轉',
  'Worked Examples': '例題',
  'Quiz': '小測',

  /* section headings (data-zh blocks carry the inline gloss spans) */
  'c-h2s1': '10.1 平面直角座標系',
  '10.2 \u00a0Distance Between Two Points': '10.2 兩點之間的距離',
  '10.3 \u00a0Areas of Plane Figures on the Coordinate Plane': '10.3 座標平面上平面圖形的面積',
  'c-h2s4': '10.4 變換 — A. 平移',
  'c-h2s5': '10.4 變換 — B. 反射（軸對稱）',
  'c-h2s6': '10.4 變換 — C. 繞原點旋轉',
  'c-h2s7': '例題索引 <span style="font-weight:400;color:var(--muted);font-size:.8em">點擊上方任一 ▸ 展開</span>',
  '⚡ Quick check — 8 questions': '⚡ 快速檢測 — 8 題',

  /* 10.1 prose */
  'c-101p': '一條<b>水平數線</b>（向右遞增，0 以左為負）與一條<b>垂直數線</b>（向上遞增，0 以下為負）相交，構成<b>笛卡爾座標平面</b>。',
  'c-101ul': '<li>水平線是 <b>x 軸</b>；垂直線是 <b>y 軸</b>；它們相交於<b>原點 O(0, 0)</b>。</li><li>兩軸把平面分成四個區域，稱為<b>象限</b>：I、II、III、IV（由右上角起逆時針）。</li>',
  'c-101key': '<b>重點：</b>一個點以<b>有序對 (x, y)</b> 表示 — 先 <b>x 坐標</b>（離 y 軸的水平距離），後 <b>y 坐標</b>（離 x 軸的垂直距離）。次序很重要：(3, 1) ≠ (1, 3)。',
  'The four quadrants': '四個象限',
  'c-101axes': '<b>在軸上：</b>x 軸上的點 y 坐標為 0 → (x, 0)；y 軸上的點 x 坐標為 0 → (0, y)；原點是 (0, 0)。軸上的點<b>不</b>屬於任何象限。',
  'Vertical & horizontal lines': '垂直線與水平線',
  'c-101vh': '<li>同一條<b>垂直</b>線段上所有點有相同的 <b>x 坐標</b> → 線段連接 (x, y₁) 和 (x, y₂)。</li><li>同一條<b>水平</b>線段上所有點有相同的 <b>y 坐標</b> → 線段連接 (x₁, y) 和 (x₂, y)。</li>',

  /* quadrant table */
  'Quadrant I': '第一象限',
  'Quadrant II': '第二象限',
  'Quadrant III': '第三象限',
  'Quadrant IV': '第四象限',
  'x-coordinate': 'x 坐標',
  'y-coordinate': 'y 坐標',
  'signs (x, y)': '符號 (x, y)',

  /* lab titles */
  'INTERACTIVE': '互動',
  'Plane Explorer — click to place, drag to move point P': '平面探索器 — 點擊放置、拖曳移動點 P',
  'Intersection of line segments — drag W, X, Y, Z': '線段相交 — 拖曳 W、X、Y、Z',
  'Constant-coordinate rule — slide along the dashed lines': '坐標不變規則 — 沿虛線滑動',
  'Distance Lab — drag A and B onto the same row / column': '距離實驗室 — 拖曳 A、B 至同行 / 同列',
  'Rectangle EFGH — drag any corner': '長方形 EFGH — 拖曳任一角',
  'Right triangle — drag A and C (B follows)': '直角三角形 — 拖曳 A 和 C（B 跟隨）',
  'Trapezium — slide the parallel sides a, b and the height h': '梯形 — 滑動平行邊 a、b 及高 h',
  'Translation Lab — drag P, then slide a and c': '平移實驗室 — 拖曳 P，然後滑動 a 和 c',
  'Reflection Lab — pick the mirror, drag P': '反射實驗室 — 選擇鏡線、拖曳 P',
  'Rotation Lab — drag P, pick angle & direction': '旋轉實驗室 — 拖曳 P、選擇角度與方向',

  /* readout labels */
  'Point P': '點 P',
  'Quadrant': '象限',
  'Distance to y-axis (|x|)': '到 y 軸的距離 (|x|)',
  'Distance to x-axis (|y|)': '到 x 軸的距離 (|y|)',
  'Sign pattern': '符號模式',
  'P = WX ∩ YZ': 'P = WX ∩ YZ',
  'WX meets x-axis': 'WX 與 x 軸的交點',
  'WX meets y-axis': 'WX 與 y 軸的交點',
  'YZ meets x-axis': 'YZ 與 x 軸的交點',
  'YZ meets y-axis': 'YZ 與 y 軸的交點',
  'Point on vertical line': '垂直線上的點',
  'Point on horizontal line': '水平線上的點',
  'Relation': '關係',
  'Working': '計算過程',
  'Length': '長度',
  'Vertices': '頂點',
  'Width × Height': '寬 × 高',
  'Area': '面積',
  'AB × BC (legs)': 'AB × BC（兩股）',
  'Area = ½·base·height': '面積 = ½·底·高',
  'Image P′': '像 P′',
  'Rule': '規則',
  'Rule used': '所用規則',
  'Mirror': '鏡線',
  'Mapping': '對應法則',
  'Movement': '移動',

  /* hints (data-zh prose) */
  'c-hint-exp': '拖曳 P：觀察象限徽章和符號變化。準確落在軸上，便知它<b>不屬任何象限</b>。',
  'c-hint-inter': '這是例 4。拖曳任何端點 — 每個交點實時更新。工作紙組合下：P(1, 1)，WX 與軸交於 (2, 0) 和 (0, 2)，YZ 交於 (−1, 0) 和 (0, ½)。',
  'c-hint-lines': '拖曳紅點沿垂直線移動：它的 <b>x 永不改變</b>。拖曳藍點沿水平線移動：它的 <b>y 永不改變</b>。',
  'c-hint-dist': '嘗試把 A 和 B 對齊成水平或垂直 — 公式欄會自動填入。第三個預設顯示斜線段：其長度需要兩股 Δx、Δy（畢氏定理，稍後處理）。',
  'c-hint-rect': '例 16 類型：E(−3,3)、F(−3,−1)、G(4,−1) ⇒ H(4,3)，面積 7 × 4 = 28。',
  'c-hint-tri': '例 17 類型：AB ∥ y 軸，BC ∥ x 軸。A(−4,2)、C(8,−4) ⇒ B(−4,−4)，面積 ½×6×12 = 36。',
  'c-hint-trap': '例 20 類型：高是兩條水平平行邊之間的垂直距離。',
  'c-hint-translab': '例 25 類型：A(3,5) 向右 6 → (9,5)；向上 10 → (3,15)。例 27：兩次移動合併成一次跳躍。',
  'c-hint-refl': '注意：PP′ ⊥ 鏡線，且兩點到鏡線距離相同。例 31 類型：Q(−5,−5) 對 y = −2 反射 → (−5, 1)。',
  'The arc shows the sweep. Rotation preserves distance from O — check OP = OP′ in the readout.':
    '弧線顯示掃描方向。旋轉保持到 O 的距離不變 — 在讀數中檢查 OP = OP′。',
  'Reflection across y = k doubles the gap: if the point is k units above the line, the image is k units below → y changes by 2k.':
    '對 y = k 反射會雙倍距離：若點在線上方 k 個單位，像就在线下方 k 個單位 → y 改變 2k。',

  /* controls */
  'Worksheet set: W(−1,3) X(2,0) Y(−3,−1) Z(5,3)': '工作紙組合：W(−1,3) X(2,0) Y(−3,−1) Z(5,3)',
  'Ex 7: CE horizontal': '例 7：CE 水平',
  'Ex 9: PQ vertical': '例 9：PQ 垂直',
  'Slanted (needs Pythagoras)': '斜線段（要用畢氏定理）',
  'x-axis': 'x 軸',
  'y-axis': 'y 軸',
  'horizontal y = k': '水平 y = k',
  'vertical x = k': '垂直 x = k',
  'anti-clockwise ↺': '逆時針 ↺',
  'clockwise ↻': '順時針 ↻',
  'vertical line\u00a0 x =': '垂直線\u00a0 x =',
  'horizontal line\u00a0 y =': '水平線\u00a0 y =',
  'bottom base b =': '下底 b =',
  'top base a =': '上底 a =',
  'height h =': '高 h =',
  'horizontal shift a =': '水平移動 a =',
  'vertical shift c =': '垂直移動 c =',
  '(right +, left −)': '（右為 +，左為 −）',
  '(up +, down −)': '（上為 +，下為 −）',

  /* 10.2 cards */
  'Horizontal segment': '水平線段',
  'A(x₁, y) and B(x₂, y) — same y-coordinate:': 'A(x₁, y) 和 B(x₂, y) — y 坐標相同：',
  'The distance is the difference of the x-coordinates, made positive.': '距離是 x 坐標的差，取其正數。',
  'Vertical segment': '垂直線段',
  'C(x, y₁) and D(x, y₂) — same x-coordinate:': 'C(x, y₁) 和 D(x, y₂) — x 坐標相同：',
  'The distance is the difference of the y-coordinates, made positive.': '距離是 y 坐標的差，取其正數。',
  'c-102key': '<b>為何用絕對值？</b>長度永遠不會是負的 — |a − b| = |b − a|，所以由哪一點減起也無關緊要。',

  /* 10.3 card */
  'c-103p1': '策略：把各邊放在<b>水平 / 垂直線</b>上，使長度可由 10.2 得出，然後用',
  'rectangle = l × w \u00a0·\u00a0 triangle = ½ × base × height \u00a0·\u00a0 trapezium = ½(a + b) × h':
    '長方形 = l × w \u00a0·\u00a0 三角形 = ½ × 底 × 高 \u00a0·\u00a0 梯形 = ½(a + b) × h',
  'c-103p2': '對於斜線圖形，把它們<b>切割</b>成長方形和直角三角形（或從包圍長方形減去角落部分）。只有水平 / 垂直線段的長度可直接讀出。',

  /* 10.4 A card + table */
  'c-104ap': '平移把每一點沿<b>相同方向移動相同距離</b>。形狀和大細永遠不變。',
  'P(x, y) →': 'P(x, y) →',
  'right by a units': '向右移 a 個單位',
  'left by b units': '向左移 b 個單位',
  'upwards by c units': '向上移 c 個單位',
  'downwards by d units': '向下移 d 個單位',
  'c-hint-trans': '水平移動改變 <b>x 坐標</b>；垂直移動改變 <b>y 坐標</b>。兩次移動可以合併：向右 3 再向上 2 將 (x, y) → (x+3, y+2)。',

  /* 10.4 B card + table */
  'c-104bp': '反射將一點越過鏡線翻轉。像與原點到鏡線的距離相同，且連接兩點的線段<b>垂直於鏡線</b>。',
  'Example': '例子',
  'line y = k (horizontal), point k units away': '直線 y = k（水平），點離線 k 個單位',
  '(x, y) → (x, y ∓ 2k depending on side)': '(x, y) → (x, y ∓ 2k，視乎點在哪一側)',
  'A(x,y) above y=k → (x, y − 2k)': 'A(x,y) 在 y=k 上方 → (x, y − 2k)',
  'line x = k (vertical), point k units away': '直線 x = k（垂直），點離線 k 個單位',
  '(x, y) → (x ∓ 2k depending on side)': '(x, y) → (x ∓ 2k，視乎點在哪一側)',
  'B(x,y) right of x=k → (x − 2k, y)': 'B(x,y) 在 x=k 右方 → (x − 2k, y)',

  /* 10.4 C card + table */
  'Rotating P(x, y) about O through 90°, 180° or 270° (anti-clockwise unless stated):':
    '將 P(x, y) 繞 O 旋轉 90°、180° 或 270°（除非另有說明，均為逆時針）：',
  'Rotation (anti-clockwise)': '旋轉（逆時針）',
  'What changes': '改變之處',
  'x and y swap, then signs follow the new quadrant': 'x 和 y 互換，然後符號按新象限決定',
  'both signs flip (same as reflecting in both axes)': '兩個符號都反轉（等於對兩軸同時反射）',
  'c-104cp2': '<b>順時針</b> 90° = 逆時針 270°：(x, y) → (y, −x)。順時針 180° = 逆時針 180°。',
  'c-104ckey': '<b>工作紙方法：</b>(1) 90°/270° 時坐標<b>互換</b>（先不理符號）；180° 時兩者都不變。(2) 然後按像所落在的象限加上符號：I (+,+)、II (−,+)、III (−,−)、IV (+,−)。',

  /* worked-example index */
  'Worked-example index': '例題索引',
  'c-idx': '本頁每個手風琴涵蓋工作紙例題：<b>4–7</b> 繪點與相交 · <b>8–15</b> 距離與周界 · <b>16–24</b> 面積 · <b>25–29</b> 平移 · <b>30–33</b> 反射 · <b>34–39</b> 旋轉與複合。練習 35（掃描中圖形部分不清）與例 34 方法相同：把旋轉法則套用到坐標並求未知數。',

  /* example summaries */
  'Example 8 — M(b, −4), N(7, −4), MN ∥ x-axis, MN = 18. Find b.': '例 8 — M(b, −4)、N(7, −4)，MN ∥ x 軸，MN = 18。求 b。',
  'Example 9 — P(3, a), Q(3, −2), PQ ∥ y-axis, PQ = 6. Find a.': '例 9 — P(3, a)、Q(3, −2)，PQ ∥ y 軸，PQ = 6。求 a。',
  'Example 10 — Rectangle-ish quadrilateral P(−9,7), Q(−9,2), R(5,2), S(5,7): side lengths and perimeter.':
    '例 10 — 近似長方形的四邊形 P(−9,7)、Q(−9,2)、R(5,2)、S(5,7)：各邊長度與周界。',
  'Example 11 — A(1,3), C(7,−2) opposite vertices of rectangle ABCD, AB ∥ y-axis, BC ∥ x-axis.':
    '例 11 — A(1,3)、C(7,−2) 是長方形 ABCD 的對角頂點，AB ∥ y 軸，BC ∥ x 軸。',
  'Example 12 — A(a, 7), B(4, 7), AB = 5. Find a.': '例 12 — A(a, 7)、B(4, 7)，AB = 5。求 a。',
  'Example 13 — A(2−h, −4), B(4h+5, −4), AB = 18. Find h.': '例 13 — A(2−h, −4)、B(4h+5, −4)，AB = 18。求 h。',
  'Example 14 — C(4, 7), D(4, −2d+3), CD vertical, CD = 14. Find d.': '例 14 — C(4, 7)、D(4, −2d+3)，CD 垂直，CD = 14。求 d。',
  'Example 15 — ABCDEF: AB, CD ∥ y-axis; BC, DE ∥ x-axis; A(−2,−2), E(3,1), F(3,−2). Perimeter?':
    '例 15 — ABCDEF：AB、CD ∥ y 軸；BC、DE ∥ x 軸；A(−2,−2)、E(3,1)、F(3,−2)。周界？',
  'Example 16 — Rectangle EFGH: E(−3,3), F(−3,−1), G(4,−1). Find H and the area.': '例 16 — 長方形 EFGH：E(−3,3)、F(−3,−1)、G(4,−1)。求 H 及面積。',
  'Example 17 — Right-angled triangle ABC, AB ∥ y-axis, A(−4,2), C(8,−4).': '例 17 — 直角三角形 ABC，AB ∥ y 軸，A(−4,2)、C(8,−4)。',
  'Examples 18–22 & 24 — triangle, parallelogram, trapezium, quadrilaterals (figure work).':
    '例 18–22 及 24 — 三角形、平行四邊形、梯形、四邊形（圖形運算）。',
  'Examples 25–29 — translation drills': '例 25–29 — 平移練習',
  'Examples 30–33 — reflection drills': '例 30–33 — 反射練習',
  'Example 34 — four rotation drills': '例 34 — 四道旋轉練習',
  'Examples 36–38 — combined transformations': '例 36–38 — 複合變換',
  'Example 39 — reflect, translate, identify the quadrilateral': '例 39 — 反射、平移、辨識四邊形',

  /* example bodies (data-zh, full Chinese HTML) */
  'c-ex8': '<ul class="steps"><li>MN 是水平的（y 同為 −4），所以 MN = |b − 7| = 18。</li><li>b − 7 = 18 或 b − 7 = −18。</li></ul><b class="ans">b = 25 或 b = −11</b> — 兩個位置，各在 N 的一邊。',
  'c-ex9': '<ul class="steps"><li>PQ 是垂直的（x 同為 3），所以 PQ = |a − (−2)| = |a + 2| = 6。</li><li>a + 2 = 6 或 a + 2 = −6。</li></ul><b class="ans">a = 4 或 a = −8</b>。',
  'c-ex10': '<ul class="steps"><li>PQ 垂直：|7 − 2| = 5；\u00a0QR 水平：|5 − (−9)| = 14；\u00a0RS 垂直：5；\u00a0SP 水平：14。</li><li>周界 = 5 + 14 + 5 + 14。</li></ul><b class="ans">周界 = 38 個單位</b>。',
  'c-ex11': '<ul class="steps"><li>B 與 A 同 x、與 C 同 y → B(1, −2)；\u00a0D 與 C 同 x、與 A 同 y → D(7, 3)。</li><li>AB = |3 − (−2)| = 5，BC = |7 − 1| = 6。</li></ul><b class="ans">B(1, −2)、D(7, 3)；周界 = 2(5 + 6) = 22 個單位</b>。',
  'c-ex12': '<ul class="steps"><li>|a − 4| = 5 → a − 4 = 5 或 a − 4 = −5。</li></ul><b class="ans">a = 9 或 a = −1</b>（A 可在 B 的左邊或右邊。）',
  'c-ex13': '<ul class="steps"><li>y 同為 −4 → AB = |(4h+5) − (2−h)| = |3h + 3| = 18。</li><li>3h + 3 = 18 → h = 5；\u00a0或 3h + 3 = −18 → h = −7。</li></ul><b class="ans">h = 5 或 h = −7</b>。',
  'c-ex14': '<ul class="steps"><li>x 同為 4 → CD = |7 − (−2d+3)| = |2d + 4| = 14。</li><li>2d + 4 = 14 → d = 5；\u00a0或 2d + 4 = −14 → d = −9。</li></ul><b class="ans">d = 5 或 d = −9</b>。',
  'c-ex15': '<ul class="steps"><li>AB + CD = EF = |1 − (−2)| = 3（所有垂直步加起來等於 EF）。</li><li>BC + DE = AF = |3 − (−2)| = 5（所有水平步加起來等於 AF）。</li><li>周界 = (AB+CD) + (BC+DE) + EF + FA = 3 + 5 + 3 + 5。</li></ul><b class="ans">周界 = 16 個單位</b>。',
  'c-ex16': '<ul class="steps"><li>H 補成長方形：與 G 同 x、與 E 同 y → <b>H(4, 3)</b>。</li><li>EF = |3 − (−1)| = 4，FG = |4 − (−3)| = 7。</li></ul><b class="ans">面積 = 4 × 7 = 28 平方單位</b>。',
  'c-ex17': '<ul class="steps"><li>B 是直角頂點：與 A 同 x、與 C 同 y → <b>B(−4, −4)</b>。</li><li>AB = |2 − (−4)| = 6，BC = |8 − (−4)| = 12。</li></ul><b class="ans">面積 = ½ × 6 × 12 = 36 平方單位</b>。',
  'c-ex18': '<ul class="steps"><li><b>三角形：</b>選一條水平邊作底；高是對頂點到該邊的垂直距離。若沒有水平/垂直的邊，把三角形包在長方形內，減去角落的直角三角形。</li><li><b>平行四邊形（例 19）：</b>底 × 高，高是兩條平行邊之間的垂直距離（用水平邊作底）。</li><li><b>梯形（例 20）：</b>½ ×（兩平行邊之和）× 高。</li><li><b>四邊形（例 21、22）：</b>用水平/垂直對角線或輔助線分割成三角形 + 梯形（或兩個三角形），再相加。例如例 21 的 A(−2,5)、B(−2,−2)、C(4,−4)、D(2,−2)：沿水平線 y = −2 切開 → 上面三角形 + 下面梯形；只有水平/垂直長度可直接讀出。</li><li><b>例 24（複合圖形）：</b>分割成長方形和三角形，例如 AB = 3 − (−?) 的差法，再相加。</li></ul><p class="hint">統一規則：<b>從格線讀出的每個長度必須是水平或垂直的</b>；斜線長度只經 ½·底·高 或畢氏定理出現。</p>',
  'c-ex25': '<ul class="steps"><li><b>25.</b> A(3,5)：向右 6 → <b>A₁(9, 5)</b>；向上 10 → <b>A₂(3, 15)</b>。</li><li><b>26.</b> B(2,−1)：向左 3 → <b>B₁(−1, −1)</b>；向下 4 → <b>B₂(2, −5)</b>。</li><li><b>27.</b> A(−2,1) 向右 3 再向上 2 → x：−2+3 = 1，y：1+2 = 3 → <b>A₁(1, 3)</b>。</li><li><b>28.</b> A(1,−5) 向下移 k 個單位至 B(1,−12)：−5 − k = −12 → <b>k = 7</b>。</li><li><b>29.</b> M(1, 2−y) 向左 5 個單位至 N(4+x, 5)：x 坐標 1−5 = −4 = 4+x → <b>x = −8</b>；y 不變：2−y = 5 → <b>y = −3</b>。所以 <b>M(1, 5)、N(−4, 5)</b>。</li></ul>',
  'c-ex30': '<ul class="steps"><li><b>30.</b> A(−2,3) 對 x 軸反射 → <b>A₁(−2, −3)</b>；\u00a0B(1,−4) 對 y 軸反射 → <b>B₁(−1, −4)</b>。</li><li><b>31.</b> Q(−5,−5)；L₁：y = −2（Q 在其下 3）→ <b>Q₁(−5, 1)</b>；L₂：x = −3（Q 在其左 2）→ <b>Q₂(−1, −5)</b>。</li><li><b>32.</b> A(x+2, 3) 對 x 軸反射 → B(−2, y−1)：A 的像是 (x+2, −3)，所以 x+2 = −2 且 −3 = y−1 → <b>x = −4、y = −2</b>；因此 <b>A(−2, 3)、B(−2, −3)</b>。</li><li><b>33.</b> P(3, 2y+1) 對 y 軸反射 → Q(−x+2, 5)：P 的像是 (−3, 2y+1)，所以 −x+2 = −3 且 2y+1 = 5 → <b>x = 5、y = 2</b>；因此 <b>P(3, 5)、Q(−3, 5)</b>。</li></ul>',
  'c-ex34': '<ul class="steps"><li><b>(a)</b> A(3,9)，180°（順逆時針同）：兩個符號都反轉 → <b>B(−3, −9)</b>。</li><li><b>(b)</b> M(−2,5)，逆時針 270°：(x,y)→(y,−x) → <b>N(5, 2)</b>（第一象限：符號 +,+）。</li><li><b>(c)</b> P(4,−6)，逆時針 90°：(x,y)→(−y,x) → <b>Q(6, 4)</b>（第一象限）。</li><li><b>(d)</b> R(−1,−4)，順時針 90° = 逆時針 270°：(x,y)→(y,−x) → <b>S(−4, 1)</b>（第二象限）。</li></ul>',
  'c-ex36': '<ul class="steps"><li><b>36.</b> S(4,−2)：對 x 軸反射 → (4, 2)；順時針旋轉 90° (x,y)→(y,−x) → <b>T(2, −4)</b>。</li><li><b>37.</b> C(5,1)：向左 6 → (−1, 1)；旋轉 180° → <b>D(1, −1)</b>。</li><li><b>38.</b> A(0,5)：逆時針旋轉 90° (x,y)→(−y,x) → (−5, 0)；向上 3 → <b>B(−5, 3)</b>。\u00a0△OAB：底 OA = 5 在 y 軸上，高 = B 的水平距離 = 5 → <b>面積 = ½ × 5 × 5 = 12.5</b>。</li></ul>',
  'c-ex39': '<ul class="steps"><li><b>(a)</b> B(5,−2) 對 x 軸反射 → <b>C(5, 2)</b>。</li><li><b>(b)</b> A(−3,−2) 向上 6 → <b>D(−3, 4)</b>。</li><li><b>(c)</b> A(−3,−2)、B(5,−2)、C(5,2)、D(−3,4)：AD 和 BC 都是垂直的 → AD ∥ BC，所以 ABCD 是<b>梯形</b>。</li><li><b>(d)</b> 平行邊 AD = |4−(−2)| = 6、BC = |2−(−2)| = 4；兩者距離 = |5−(−3)| = 8。面積 = ½(6+4)×8 = <b>40 平方單位</b>。</li></ul>',

  /* quiz stems, options, feedback */
  'The point (−3, 5) lies in…': '點 (−3, 5) 位於…',
  '✔ x < 0, y > 0 → Quadrant II.': '✔ x < 0、y > 0 → 第二象限。',
  '✘ Negative x, positive y → Quadrant II (top-left).': '✘ x 為負、y 為正 → 第二象限（左上）。',
  'Any point on the y-axis has…': 'y 軸上任何一點的…',
  'y-coordinate 0': 'y 坐標為 0',
  'x-coordinate 0': 'x 坐標為 0',
  'both coordinates 0': '兩個坐標都是 0',
  'equal coordinates': '兩個坐標相等',
  '✔ On the y-axis you have not moved sideways, so x = 0.': '✔ 在 y 軸上沒有水平移動，所以 x = 0。',
  '✘ The y-axis is the line x = 0 — every point there has x-coordinate 0.': '✘ y 軸就是直線 x = 0 — 其上每一點的 x 坐標都是 0。',
  'Length of the segment joining (2, −3) and (8, −3) is…': '連接 (2, −3) 和 (8, −3) 的線段長度是…',
  '✔ Same y → horizontal segment: |8 − 2| = 6 units.': '✔ y 相同 → 水平線段：|8 − 2| = 6 個單位。',
  "✘ Same y-coordinate → subtract the x's: |8 − 2| = 6 units.": "✘ y 坐標相同 → 相減 x：|8 − 2| = 6 個單位。",
  'A(a, 7) and B(4, 7) with AB = 5. Then a is…': 'A(a, 7) 和 B(4, 7)，AB = 5。則 a 是…',
  '9 or −1': '9 或 −1',
  '9 only': '只有 9',
  '−1 only': '只有 −1',
  '✔ |a − 4| = 5 gives two solutions: a = 9 or a = −1.': '✔ |a − 4| = 5 有兩個解：a = 9 或 a = −1。',
  '✘ Absolute value equations have two branches: a − 4 = ±5.': '✘ 絕對值方程有兩支：a − 4 = ±5。',
  'Reflect (−2, 3) in the x-axis. The image is…': '將 (−2, 3) 對 x 軸反射。其像是…',
  '✔ x-axis reflection: (x, y) → (x, −y).': '✔ 對 x 軸反射：(x, y) → (x, −y)。',
  '✘ Only the y-coordinate changes sign: (−2, 3) → (−2, −3).': '✘ 只有 y 坐標變號：(−2, 3) → (−2, −3)。',
  'Rotate (3, 5) through 180° about the origin. The image is…': '將 (3, 5) 繞原點旋轉 180°。其像是…',
  '✔ 180° flips both signs: (x, y) → (−x, −y).': '✔ 180° 將兩個符號都反轉：(x, y) → (−x, −y)。',
  '✘ 180° about O sends (x, y) to (−x, −y) — the point diametrically opposite.': '✘ 繞 O 旋轉 180° 將 (x, y) 送到 (−x, −y) — 即直徑相對的點。',
  'A(1, −5) is translated k units downwards to B(1, −12). k = …': 'A(1, −5) 向下平移 k 個單位至 B(1, −12)。k = …',
  '✔ −5 − k = −12 → k = 7 (distances are positive).': '✔ −5 − k = −12 → k = 7（距離為正）。',
  '✘ Moving down subtracts: −5 − k = −12 → k = 7.': '✘ 向下移動要減去：−5 − k = −12 → k = 7。',
  'S(4, −2) is reflected in the x-axis, then rotated 90° clockwise about O. The final image T is…':
    '將 S(4, −2) 對 x 軸反射，再繞 O 順時針旋轉 90°。最後的像 T 是…',
  '✔ Step 1: (4, −2) → (4, 2). Step 2 clockwise 90°: (x, y) → (y, −x) → (2, −4).':
    '✔ 第一步：(4, −2) → (4, 2)。第二步順時針 90°：(x, y) → (y, −x) → (2, −4)。',
  '✘ Do it in order: reflection gives (4, 2); clockwise 90° maps (x, y) → (y, −x), giving (2, −4).':
    '✘ 按次序做：反射得 (4, 2)；順時針 90° 將 (x, y) 映射為 (y, −x)，得 (2, −4)。',

  /* footer */
  'c-foot': '由 <b>S1_Ch10_Introduction_to_Coordinates_Completed-compressed.pdf</b>（21 頁）生成 — 所有概念筆記、公式、例題及互動實驗集於一個檔案。可離線使用；拖曳點、滑動控制項、顯示答案。'
};

/* dynamic strings: canvas fillText, slider readouts, mirror labels, titles */
window.LANG_ZH_RULES = [
  [/^Quadrant (I{1,3}|IV)$/, '第$1象限'],
  [/^Q(I{1,3}|IV)$/, '象限 $1'],
  [/ sq units/, ' 平方單位'],
  [/(\d[\d.]*) units?\b/, '$1 個單位'],
  [/horizontal line\s+y = (-?\d+)/, '水平線 y = $1'],
  [/vertical line\s+x = (-?\d+)/, '垂直線 x = $1'],
  [/→ x stays/, '→ x 保持'],
  [/→ y stays/, '→ y 保持'],
  [/^x-axis\s+\(y = 0\)$/, 'x 軸（y = 0）'],
  [/^y-axis\s+\(x = 0\)$/, 'y 軸（x = 0）'],
  [/^on an axis \(no quadrant\)$/, '在軸上（不屬任何象限）'],
  [/^no intersection \(segments miss\)$/, '沒有交點（線段不相交）'],
  [/^horizontal \(same y\)$/, '水平（y 相同）'],
  [/^vertical \(same x\)$/, '垂直（x 相同）'],
  [/^slanted — not horizontal\/vertical$/, '斜線 — 非水平/垂直'],
  [/  \(clockwise\)/, '  （順時針）'],
  [/ \(Pythagoras, later\)/, '（畢氏定理，稍後處理）'],
  [/^no move$/, '沒有移動'],
  [/right (\d+)/, '向右 $1'],
  [/left (\d+)/, '向左 $1'],
  [/up (\d+)/, '向上 $1'],
  [/down (\d+)/, '向下 $1']
];