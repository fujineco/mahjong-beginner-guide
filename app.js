麻雀_何切る_狙える役_点数ナビ.html
￼
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>麻雀 何切る・狙える役・点数ナビ</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&family=Noto+Sans+JP:wght@500;700;900&family=Noto+Serif+JP:wght@900&display=swap" rel="stylesheet">
  <style>
    :root {
      --felt-dark: #09261b;
    }

body {
  font-family: 'Noto Sans JP', 'Inter', sans-serif;
  background-color: var(--felt-dark);
  color: #f1f5f9;
  -webkit-tap-highlight-color: transparent;
  overscroll-behavior-y: none;
}

.mahjong-felt {
  background: radial-gradient(circle at 50% 15%, #16513a 0%, #0d3525 55%, #071f16 100%);
}

.mj-tile {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: linear-gradient(165deg, #ffffff 0%, #fcf8ee 62%, #f0e6cf 100%);
  border-radius: 7px;
  border: 1.5px solid #cbbda0;
  border-top: 3.5px solid #15803d;
  border-bottom: 4.5px solid #0f5c2c;
  box-shadow:
    0 1.5px 0 #093b1c,
    0 4px 7px rgba(0, 0, 0, 0.5),
    inset 0 1px 1px rgba(255, 255, 255, 0.95);
  user-select: none;
  overflow: hidden;
  padding: 2px;
  transition: transform 0.08s ease, box-shadow 0.08s ease, opacity 0.15s ease;
}

.mj-tile svg {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  display: block;
}

.mj-tile:active:not(:disabled) {
  transform: translateY(2px);
  border-bottom-width: 2px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.55);
}

button:disabled .mj-tile {
  opacity: 0.28;
  cursor: not-allowed;
  filter: grayscale(60%);
}

.hand-tile {
  width: 2.95rem;
  height: 4.1rem;
}

@media (min-width: 420px) {
  .hand-tile {
    width: 3.2rem;
    height: 4.45rem;
  }
}

.tsumo-gap {
  margin-left: 0.45rem;
  position: relative;
}
.tsumo-gap .mj-tile {
  box-shadow: 0 0 0 2.5px #fbbf24, 0 4px 8px rgba(0, 0, 0, 0.6);
}

.key-tile {
  width: 100%;
  min-width: 2.6rem;
  height: 4.85rem;
}

.mini-tile {
  width: 2.55rem;
  height: 3.55rem;
  border-radius: 5px;
  border-top-width: 2.5px;
  border-bottom-width: 3px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.35);
}

.discard-hero-tile {
  width: 3.6rem;
  height: 5.0rem;
}
  </style>
</head>
<body class="mahjong-felt min-h-screen flex flex-col justify-between">

  <div class="max-w-xl mx-auto w-full flex-1 flex flex-col px-3 pt-2.5 pb-6 gap-3">

<!-- 1. タイトル -->
<header class="bg-black/45 border border-emerald-400/30 rounded-2xl p-3 shadow-lg">
  <div class="flex items-center gap-3">
    <span class="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-amber-400 text-slate-950 font-black text-xl shadow">雀</span>
    <div>
      <h1 class="text-lg sm:text-xl font-black tracking-tight text-white leading-tight">麻雀 何切る・狙える役・点数ナビ</h1>
      <p class="text-xs text-emerald-200 font-bold">手牌をタップして切る牌と点数を判定</p>
    </div>
  </div>
</header>

<!-- 2. 場況設定 -->
<section class="bg-black/40 border border-emerald-400/30 rounded-2xl p-3 shadow-lg space-y-2.5">
  <div class="grid grid-cols-3 gap-2">
    <!-- 立場 -->
    <div class="bg-emerald-950/85 rounded-xl p-2 border border-emerald-600/40">
      <div class="text-xs text-emerald-200 font-black mb-1.5 text-center">立場</div>
      <div class="grid grid-cols-2 gap-1">
        <button type="button" id="btnKo" class="py-2 rounded-lg font-black text-sm transition bg-amber-400 text-slate-950 shadow">子</button>
        <button type="button" id="btnOya" class="py-2 rounded-lg font-black text-sm transition text-white hover:bg-emerald-800">親</button>
      </div>
    </div>

    <!-- 場風 -->
    <div class="bg-emerald-950/85 rounded-xl p-2 border border-emerald-600/40">
      <div class="text-xs text-emerald-200 font-black mb-1.5 text-center">場風</div>
      <div class="grid grid-cols-2 gap-1">
        <button type="button" id="bakaze0" class="py-2 rounded-lg font-black text-sm transition bg-emerald-500 text-slate-950 shadow">東</button>
        <button type="button" id="bakaze1" class="py-2 rounded-lg font-black text-sm transition text-white hover:bg-emerald-800">南</button>
      </div>
    </div>

    <!-- 自風 -->
    <div class="bg-emerald-950/85 rounded-xl p-2 border border-emerald-600/40">
      <div class="text-xs text-emerald-200 font-black mb-1.5 text-center">自風</div>
      <div class="grid grid-cols-4 gap-1">
        <button type="button" id="jikaze27" class="py-2 rounded-lg font-black text-xs sm:text-sm transition text-white hover:bg-emerald-800">東</button>
        <button type="button" id="jikaze28" class="py-2 rounded-lg font-black text-xs sm:text-sm transition bg-emerald-500 text-slate-950 shadow">南</button>
        <button type="button" id="jikaze29" class="py-2 rounded-lg font-black text-xs sm:text-sm transition text-white hover:bg-emerald-800">西</button>
        <button type="button" id="jikaze30" class="py-2 rounded-lg font-black text-xs sm:text-sm transition text-white hover:bg-emerald-800">北</button>
      </div>
    </div>
  </div>

  <!-- ドラ表示牌 -->
  <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-emerald-700/40">
    <div class="flex items-center gap-2">
      <button type="button" id="btnOpenDora" class="flex items-center gap-2 bg-white hover:bg-amber-50 text-slate-900 border-2 border-amber-400 rounded-xl px-3.5 py-2 shadow transition">
        <span class="text-xs sm:text-sm font-black">ドラ表示:</span>
        <span id="doraIndDisplay" class="inline-flex items-center justify-center">
          <span class="text-sm font-black text-amber-700">なし</span>
        </span>
      </button>
      <div id="actualDoraBadge" class="hidden items-center gap-1.5 bg-amber-400 text-slate-950 rounded-xl px-3 py-1.5 shadow">
        <span class="text-xs sm:text-sm font-black">ドラ</span>
        <span id="actualDoraTile" class="inline-flex"></span>
      </div>
    </div>
  </div>
</section>

<!-- 3. 自分の手牌 -->
<section class="bg-black/45 border-2 border-emerald-400/40 rounded-2xl p-3 shadow-lg">
  <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
    <div class="flex items-center gap-2">
      <span class="text-base font-black text-white">自分の手牌</span>
      <span id="handCountBadge" class="text-sm font-black px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950">0 / 14枚</span>
      <span id="currentShantenBadge" class="text-sm font-black text-amber-300"></span>
    </div>
    <div class="flex items-center gap-2">
      <button type="button" id="btnUndo" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-white text-xs sm:text-sm font-black text-slate-900 shadow transition">
        1枚戻る
      </button>
      <button type="button" id="btnClear" class="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs sm:text-sm font-black text-white shadow transition">
        全クリア
      </button>
    </div>
  </div>

  <div id="handContainer" class="min-h-[4.6rem] flex flex-wrap items-center justify-center gap-1.5 py-2.5 px-2 bg-emerald-950/75 rounded-xl border border-emerald-700/60">
  </div>
  <p class="text-xs text-emerald-100 font-bold text-center mt-1.5">※上の牌をタップすると1枚消せます（14枚目は右端に離して表示）</p>
</section>

<!-- 5. 診断結果エリア（14枚揃うまで完全非表示） -->
<section id="resultSection" class="hidden bg-black/45 border-2 border-amber-400/40 rounded-2xl p-3 shadow-xl space-y-3">
</section>

<!-- 4. 牌選択キーボード（通常の34種のみ） -->
<section class="bg-emerald-950 border-2 border-emerald-400/45 rounded-2xl p-3 shadow-2xl space-y-3">
  <div class="flex items-center justify-between">
    <span class="text-sm font-black text-white">牌をタップして手牌に追加</span>
    <span class="text-xs font-bold text-emerald-200">通常の麻雀牌（全34種）</span>
  </div>

  <div class="space-y-1">
    <div class="text-xs font-black text-amber-300 px-1">萬子（マンズ）</div>
    <div class="grid grid-cols-5 gap-1.5" id="kb-man"></div>
  </div>

  <div class="space-y-1">
    <div class="text-xs font-black text-sky-300 px-1">筒子（ピンズ）</div>
    <div class="grid grid-cols-5 gap-1.5" id="kb-pin"></div>
  </div>

  <div class="space-y-1">
    <div class="text-xs font-black text-emerald-300 px-1">索子（ソーズ）</div>
    <div class="grid grid-cols-5 gap-1.5" id="kb-sou"></div>
  </div>

  <div class="space-y-1">
    <div class="text-xs font-black text-rose-200 px-1">字牌（東南西北・白發中）</div>
    <div class="grid grid-cols-5 gap-1.5" id="kb-jihai"></div>
  </div>
</section>
  </div>

  <!-- ドラ表示牌選択モーダル -->
  <div id="doraModal" class="fixed inset-0 z-50 hidden bg-black/80 overflow-y-auto">
    <div class="min-h-full flex items-center justify-center p-4 py-10">
      <div class="bg-emerald-950 border-2 border-amber-400 rounded-2xl max-w-md w-full p-4 shadow-2xl space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-black text-white">ドラ表示牌を選択</h3>
          <button type="button" id="btnCloseDoraTop" class="bg-slate-200 hover:bg-white text-slate-900 rounded-xl text-sm font-black px-3 py-1.5">閉じる</button>
        </div>
        <p class="text-xs text-emerald-100 font-bold">めくれている「ドラ表示牌」を選ぶと、実際のドラが自動設定されます。</p>
        <div id="doraPickerGrid" class="space-y-3 py-1"></div>
        <div class="flex justify-between pt-2.5 border-t border-emerald-800 gap-2">
          <button type="button" id="btnClearDora" class="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-white text-xs sm:text-sm font-black text-slate-900">
            ドラ表示なし
          </button>
          <button type="button" id="btnCloseDoraBottom" class="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs sm:text-sm font-black text-slate-950">
            決定
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- トースト通知 -->
  <div id="toast" class="fixed top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none opacity-0 transition-opacity duration-200 bg-slate-950 text-amber-300 border-2 border-amber-400 px-4 py-2.5 rounded-full text-sm font-black shadow-2xl">
  </div>

  <script>
    (function () {
      'use strict';

      var KANJI_NUMS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
      var JIHAI_NAMES = ['東', '南', '西', '北', '白', '發', '中'];
      var YOMI_NUMS = ['イー', 'リャン', 'サン', 'スー', 'ウー', 'ロー', 'チー', 'パー', 'キュー'];
      var JIHAI_YOMI = ['トン', 'ナン', 'シャー', 'ペー', 'ハク', 'ハツ', 'チュン'];
      var YAOCHU_IDS = [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33];

      var state = {
        isOya: false,
        bakaze: 27,
        jikaze: 28,
        doraIndicator: null,
        hand: [],
        history: []
      };

      var toastTimer = null;
      function showToast(msg) {
        var el = document.getElementById('toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.remove('opacity-0');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
          el.classList.add('opacity-0');
        }, 2000);
      }

      function getTileInfo(id) {
        if (id >= 0 && id <= 8) {
          var mNum = id + 1;
          return {
            id: id,
            fullName: KANJI_NUMS[mNum - 1] + '萬（' + YOMI_NUMS[mNum - 1] + 'マン）',
            suit: 'm',
            num: mNum
          };
        }
        if (id >= 9 && id <= 17) {
          var pNum = id - 8;
          return {
            id: id,
            fullName: KANJI_NUMS[pNum - 1] + '筒（' + YOMI_NUMS[pNum - 1] + 'ピン）',
            suit: 'p',
            num: pNum
          };
        }
        if (id >= 18 && id <= 26) {
          var sNum = id - 17;
          return {
            id: id,
            fullName: KANJI_NUMS[sNum - 1] + '索（' + YOMI_NUMS[sNum - 1] + 'ソー）',
            suit: 's',
            num: sNum
          };
        }
        var jIdx = id - 27;
        var name = JIHAI_NAMES[jIdx];
        return {
          id: id,
          fullName: name + '（' + JIHAI_YOMI[jIdx] + '）',
          suit: 'z',
          num: jIdx + 1
        };
      }

      function getActualDoraId(indicatorId) {
        if (indicatorId = null || indicatorId = undefined) return null;
        if (indicatorId >= 0 && indicatorId <= 8) return (indicatorId = 8) ? 0 : indicatorId + 1;
        if (indicatorId >= 9 && indicatorId <= 17) return (indicatorId = 17) ? 9 : indicatorId + 1;
        if (indicatorId >= 18 && indicatorId <= 26) return (indicatorId = 26) ? 18 : indicatorId + 1;
        if (indicatorId >= 27 && indicatorId <= 30) return (indicatorId = 30) ? 27 : indicatorId + 1;
        if (indicatorId >= 31 && indicatorId <= 33) return (indicatorId = 33) ? 31 : indicatorId + 1;
        return null;
      }

      /* =
       * インラインSVG麻雀牌描画（全34種・一索は伝統的な孔雀イラスト）
       * = */
      var svgCache = {};

      function buildManzuSVG(num) {
        var kanji = KANJI_NUMS[num - 1];
        return (
          '<text x="30" y="37" text-anchor="middle" font-family="Noto Serif JP, serif" font-weight="900" font-size="31" fill="#0f172a">' + kanji + '</text>' +
          '<text x="30" y="72" text-anchor="middle" font-family="Noto Serif JP, serif" font-weight="900" font-size="31" fill="#dc2626">萬</text>'
        );
      }

      function drawPinCircle(cx, cy, r, color) {
        var outer = '#14284b';
        var mid = '#2563eb';
        var inner = '#14284b';
        if (color = 'red') {
          outer = '#b91c1c';
          mid = '#ef4444';
          inner = '#991b1b';
        } else if (color = 'green') {
          outer = '#14532d';
          mid = '#16a34a';
          inner = '#14532d';
        }
        return (
          '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + outer + '"/>' +
          '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.76).toFixed(1) + '" fill="#ffffff"/>' +
          '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.60).toFixed(1) + '" fill="' + mid + '"/>' +
          '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.26).toFixed(1) + '" fill="' + inner + '"/>' +
          '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.11).toFixed(1) + '" fill="#ffffff"/>'
        );
      }

      function buildPinzuSVG(num) {
        if (num = 1) {
          return (
            '<circle cx="30" cy="42" r="22" fill="#14284b"/>' +
            '<circle cx="30" cy="42" r="18" fill="#ffffff"/>' +
            '<circle cx="30" cy="42" r="14.5" fill="#dc2626"/>' +
            '<circle cx="30" cy="42" r="9.5" fill="#ffffff"/>' +
            '<circle cx="30" cy="42" r="6.5" fill="#15803d"/>' +
            '<circle cx="30" cy="42" r="2.5" fill="#ffffff"/>'
          );
        }
        if (num = 2) {
          return drawPinCircle(30, 23, 14.5, 'green') + drawPinCircle(30, 61, 14.5, 'navy');
        }
        if (num = 3) {
          return (
            drawPinCircle(16, 18, 11.2, 'navy') +
            drawPinCircle(30, 42, 11.2, 'red') +
            drawPinCircle(44, 66, 11.2, 'green')
          );
        }
        if (num = 4) {
          return (
            drawPinCircle(18, 23, 11.5, 'navy') + drawPinCircle(42, 23, 11.5, 'green') +
            drawPinCircle(18, 61, 11.5, 'green') + drawPinCircle(42, 61, 11.5, 'navy')
          );
        }
        if (num = 5) {
          return (
            drawPinCircle(16, 19, 10.2, 'navy') + drawPinCircle(44, 19, 10.2, 'green') +
            drawPinCircle(30, 42, 10.5, 'red') +
            drawPinCircle(16, 65, 10.2, 'green') + drawPinCircle(44, 65, 10.2, 'navy')
          );
        }
        if (num = 6) {
          return (
            drawPinCircle(18, 17, 9.8, 'green') + drawPinCircle(42, 17, 9.8, 'green') +
            drawPinCircle(18, 43, 9.8, 'red') + drawPinCircle(42, 43, 9.8, 'red') +
            drawPinCircle(18, 67, 9.8, 'red') + drawPinCircle(42, 67, 9.8, 'red')
          );
        }
        if (num = 7) {
          return (
            drawPinCircle(15, 15, 8.2, 'green') + drawPinCircle(30, 22, 8.2, 'green') + drawPinCircle(45, 29, 8.2, 'green') +
            drawPinCircle(19, 48, 9.2, 'red') + drawPinCircle(41, 48, 9.2, 'red') +
            drawPinCircle(19, 69, 9.2, 'red') + drawPinCircle(41, 69, 9.2, 'red')
          );
        }
        if (num = 8) {
          var s8 = '';
          var ys = [14, 32.5, 51.5, 70];
          for (var i = 0; i < ys.length; i) {
            s8 += drawPinCircle(19, ys[i], 8.4, 'navy') + drawPinCircle(41, ys[i], 8.4, 'navy');
          }
          return s8;
        }
        if (num = 9) {
          var s9 = '';
          var rows = [
            { y: 16, col: 'red' },
            { y: 42, col: 'navy' },
            { y: 68, col: 'green' }
          ];
          var xs = [14, 30, 46];
          for (var r = 0; r < rows.length; r) {
            for (var c = 0; c < xs.length; c) {
              s9 += drawPinCircle(xs[c], rows[r].y, 7.6, rows[r].col);
            }
          }
          return s9;
        }
        return '';
      }

      function drawBambooStick(x, y, w, h, color) {
        var fill = (color = 'red') ? '#dc2626' : '#15803d';
        var stroke = (color = 'red') ? '#991b1b' : '#14532d';
        var midY = (y + h / 2).toFixed(1);
        var rx = (w / 2).toFixed(1);
        return (
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.9"/>' +
          '<line x1="' + (x + 1.5).toFixed(1) + '" y1="' + midY + '" x2="' + (x + w - 1.5).toFixed(1) + '" y2="' + midY + '" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round"/>'
        );
      }

      function buildSouzuSVG(num) {
        if (num = 1) {
          return (
            '<path d="M30 48 C13 44, 9 23, 18 13 C22 22, 25 32, 30 44 Z" fill="#16a34a" stroke="#14532d" stroke-width="1"/>' +
            '<path d="M30 48 C47 44, 51 23, 42 13 C38 22, 35 32, 30 44 Z" fill="#16a34a" stroke="#14532d" stroke-width="1"/>' +
            '<path d="M30 47 C21 34, 22 15, 30 8 C38 15, 39 34, 30 47 Z" fill="#15803d" stroke="#14532d" stroke-width="1"/>' +
            '<circle cx="19.5" cy="20" r="2.7" fill="#dc2626"/>' +
            '<circle cx="19.5" cy="20" r="1.2" fill="#fbbf24"/>' +
            '<circle cx="40.5" cy="20" r="2.7" fill="#dc2626"/>' +
            '<circle cx="40.5" cy="20" r="1.2" fill="#fbbf24"/>' +
            '<circle cx="30" cy="14" r="3.1" fill="#dc2626"/>' +
            '<circle cx="30" cy="14" r="1.4" fill="#fbbf24"/>' +
            '<path d="M25 62 L20 76 L30 71 L40 76 L35 62 Z" fill="#15803d" stroke="#14532d" stroke-width="1"/>' +
            '<line x1="26" y1="64" x2="23" y2="74" stroke="#b91c1c" stroke-width="1.6" stroke-linecap="round"/>' +
            '<line x1="34" y1="64" x2="37" y2="74" stroke="#b91c1c" stroke-width="1.6" stroke-linecap="round"/>' +
            '<ellipse cx="30" cy="52" rx="9.5" ry="12" fill="#16a34a" stroke="#14532d" stroke-width="1.1"/>' +
            '<path d="M23.5 47 C27 42.5, 33 42.5, 36.5 47 C35 55.5, 25 55.5, 23.5 47 Z" fill="#dc2626"/>' +
            '<path d="M19.5 46 C17.5 52, 20.5 59, 25 60 C25 54, 23.5 49, 19.5 46 Z" fill="#1e3a8a"/>' +
            '<path d="M40.5 46 C42.5 52, 39.5 59, 35 60 C35 54, 36.5 49, 40.5 46 Z" fill="#1e3a8a"/>' +
            '<path d="M27 43 C27 36, 28 31, 30 29 C32 31, 33 36, 33 43 Z" fill="#15803d"/>' +
            '<circle cx="30" cy="29" r="5.3" fill="#15803d" stroke="#14532d" stroke-width="1"/>' +
            '<line x1="30" y1="24" x2="26.5" y2="18.5" stroke="#dc2626" stroke-width="1.5" stroke-linecap="round"/>' +
            '<line x1="30" y1="24" x2="30" y2="17.5" stroke="#dc2626" stroke-width="1.5" stroke-linecap="round"/>' +
            '<line x1="30" y1="24" x2="33.5" y2="18.5" stroke="#dc2626" stroke-width="1.5" stroke-linecap="round"/>' +
            '<circle cx="28.3" cy="28.5" r="1.3" fill="#ffffff"/>' +
            '<circle cx="28.3" cy="28.5" r="0.65" fill="#0f172a"/>' +
            '<polygon points="34,27.8 41,29.5 34,31.2" fill="#f59e0b" stroke="#b45309" stroke-width="0.6"/>'
          );
        }
        if (num = 2) {
          return drawBambooStick(25.5, 11, 9, 28, 'green') + drawBambooStick(25.5, 45, 9, 28, 'green');
        }
        if (num = 3) {
          return (
            drawBambooStick(25.5, 11, 9, 28, 'green') +
            drawBambooStick(13.5, 45, 9, 28, 'green') +
            drawBambooStick(37.5, 45, 9, 28, 'green')
          );
        }
        if (num = 4) {
          return (
            drawBambooStick(14, 11, 9, 28, 'green') + drawBambooStick(37, 11, 9, 28, 'green') +
            drawBambooStick(14, 45, 9, 28, 'green') + drawBambooStick(37, 45, 9, 28, 'green')
          );
        }
        if (num = 5) {
          return (
            drawBambooStick(11, 11, 8.2, 28, 'green') + drawBambooStick(40.8, 11, 8.2, 28, 'green') +
            drawBambooStick(25.9, 28, 8.2, 28, 'red') +
            drawBambooStick(11, 45, 8.2, 28, 'green') + drawBambooStick(40.8, 45, 8.2, 28, 'green')
          );
        }
        if (num = 6) {
          var s6 = '';
          var xs6 = [12, 26, 40];
          for (var i = 0; i < xs6.length; i) {
            s6 += drawBambooStick(xs6[i], 11, 8, 28, 'green') + drawBambooStick(xs6[i], 45, 8, 28, 'green');
          }
          return s6;
        }
        if (num = 7) {
          var s7 = drawBambooStick(26.2, 8, 7.6, 20, 'red');
          var xs7 = [12, 26.2, 40.4];
          for (var j = 0; j < xs7.length; j) {
            s7 += drawBambooStick(xs7[j], 32, 7.6, 21, 'green') + drawBambooStick(xs7[j], 56, 7.6, 21, 'green');
          }
          return s7;
        }
        if (num = 8) {
          return (
            drawBambooStick(11, 10, 7.2, 27, 'green') +
            drawBambooStick(41.8, 10, 7.2, 27, 'green') +
            '<g transform="rotate(28 23 24)">' + drawBambooStick(19.5, 11, 7, 25, 'green') + '</g>' +
            '<g transform="rotate(-28 37 24)">' + drawBambooStick(33.5, 11, 7, 25, 'green') + '</g>' +
            drawBambooStick(11, 47, 7.2, 27, 'green') +
            drawBambooStick(41.8, 47, 7.2, 27, 'green') +
            '<g transform="rotate(-28 23 60)">' + drawBambooStick(19.5, 48, 7, 25, 'green') + '</g>' +
            '<g transform="rotate(28 37 60)">' + drawBambooStick(33.5, 48, 7, 25, 'green') + '</g>'
          );
        }
        if (num = 9) {
          var s9 = '';
          var cols = [
            { x: 11.5, col: 'green' },
            { x: 26.2, col: 'red' },
            { x: 40.9, col: 'green' }
          ];
          var ys9 = [9, 32.5, 56];
          for (var c = 0; c < cols.length; c) {
            for (var r = 0; r < ys9.length; r) {
              s9 += drawBambooStick(cols[c].x, ys9[r], 7.6, 20.5, cols[c].col);
            }
          }
          return s9;
        }
        return '';
      }

      function buildJihaiSVG(id) {
        if (id = 31) {
          return '<rect x="9" y="10" width="42" height="64" rx="4" fill="none" stroke="#93c5fd" stroke-width="1.5" opacity="0.75"/>';
        }
        var ch = JIHAI_NAMES[id - 27];
        var fill = '#0f172a';
        if (id = 32) fill = '#15803d';
        if (id = 33) fill = '#dc2626';
        return '<text x="30" y="56" text-anchor="middle" font-family="Noto Serif JP, serif" font-weight="900" font-size="40" fill="' + fill + '">' + ch + '</text>';
      }

      function renderTileHTML(id, size, extraClass) {
        var tileSize = size || 'mini';
        var extra = extraClass || '';
        var innerSvg = svgCache[id];
        if (!innerSvg) {
          var info = getTileInfo(id);
          var art = '';
          if (info.suit = 'm') art = buildManzuSVG(info.num);
          else if (info.suit = 'p') art = buildPinzuSVG(info.num);
          else if (info.suit = 's') art = buildSouzuSVG(info.num);
          else art = buildJihaiSVG(id);
          innerSvg = '<svg width="60" height="84" viewBox="0 0 60 84" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">' + art + '</svg>';
          svgCache[id] = innerSvg;
        }

        var sizeClass = 'mini-tile';
        if (tileSize = 'hand') sizeClass = 'hand-tile';
        else if (tileSize = 'key') sizeClass = 'key-tile';
        else if (tileSize = 'hero') sizeClass = 'discard-hero-tile';

        return '<span class="mj-tile ' + sizeClass + ' ' + extra + '">' + innerSvg + '</span>';
      }

      /* =
       * シャンテン数計算エンジン
       * = */
      function toCounts34(tileIds) {
        var c = [];
        for (var i = 0; i < 34; i) c.push(0);
        for (var j = 0; j < tileIds.length; j) c[tileIds[j]];
        return c;
      }

      function calcChiitoiShanten(counts) {
        var pairs = 0;
        var kinds = 0;
        for (var i = 0; i < 34; i) {
          if (counts[i] > 0) kinds;
          if (counts[i] >= 2) pairs;
        }
        var shanten = 6 - pairs;
        if (kinds < 7) shanten += (7 - kinds);
        return shanten;
      }

      function calcKokushiShanten(counts) {
        var uniqueYaochu = 0;
        var hasPair = false;
        for (var i = 0; i < YAOCHU_IDS.length; i) {
          var id = YAOCHU_IDS[i];
          if (counts[id] > 0) {
            uniqueYaochu;
            if (counts[id] >= 2) hasPair = true;
          }
        }
        return 13 - uniqueYaochu - (hasPair ? 1 : 0);
      }

      function calcStandardShanten(counts) {
        var c = counts.slice();
        var minShanten = 8;

        function scanMentsu(idx, mentsu, taatsu, hasHead) {
          var maxTaatsu = 4 - mentsu;
          var effectiveTaatsu = taatsu < maxTaatsu ? taatsu : maxTaatsu;
          var current = 8 - mentsu * 2 - effectiveTaatsu - (hasHead ? 1 : 0);
          if (current < minShanten) minShanten = current;
          if (minShanten <= -1) return;

          while (idx < 34 && c[idx] = 0) idx;
          if (idx >= 34) return;

          if (c[idx] >= 3) {
            c[idx] -= 3;
            scanMentsu(idx, mentsu + 1, taatsu, hasHead);
            c[idx] += 3;
          }

          var suitIdx = idx % 9;
          if (idx < 27 && suitIdx <= 6 && c[idx + 1] > 0 && c[idx + 2] > 0) {
            c[idx]--; c[idx + 1]--; c[idx + 2]--;
            scanMentsu(idx, mentsu + 1, taatsu, hasHead);
            c[idx]; c[idx + 1]; c[idx + 2];
          }

          if (c[idx] >= 2 && mentsu + taatsu < 4) {
            c[idx] -= 2;
            scanMentsu(idx, mentsu, taatsu + 1, hasHead);
            c[idx] += 2;
          }

          if (idx < 27 && suitIdx <= 7 && c[idx + 1] > 0 && mentsu + taatsu < 4) {
            c[idx]--; c[idx + 1]--;
            scanMentsu(idx, mentsu, taatsu + 1, hasHead);
            c[idx]; c[idx + 1];
          }

          if (idx < 27 && suitIdx <= 6 && c[idx + 2] > 0 && mentsu + taatsu < 4) {
            c[idx]--; c[idx + 2]--;
            scanMentsu(idx, mentsu, taatsu + 1, hasHead);
            c[idx]; c[idx + 2];
          }

          var save = c[idx];
          c[idx] = 0;
          scanMentsu(idx + 1, mentsu, taatsu, hasHead);
          c[idx] = save;
        }

        for (var i = 0; i < 34; i) {
          if (c[i] >= 2) {
            c[i] -= 2;
            scanMentsu(0, 0, 0, true);
            c[i] += 2;
          }
        }
        scanMentsu(0, 0, 0, false);

        return minShanten;
      }

      function getOverallShanten(counts, totalTiles) {
        var std = calcStandardShanten(counts);
        if (totalTiles >= 13) {
          var chiitoi = calcChiitoiShanten(counts);
          var kokushi = calcKokushiShanten(counts);
          return Math.min(std, chiitoi, kokushi);
        }
        return std;
      }

      function formatShantenText(shanten) {
        if (shanten = -1) return 'アガリ形！';
        if (shanten = 0) return 'テンパイ！';
        if (shanten = 1) return 'イーシャンテン';
        if (shanten = 2) return 'リャンシャンテン';
        return shanten + 'シャンテン';
      }

      /* =
       * アガリ形判定・役・符・誤解のない点数計算
       * = */
      function isYaochu(id) {
        return id >= 27 || id % 9 = 0 || id % 9 = 8;
      }

      function getYakuhaiHan(id) {
        var han = 0;
        if (id = state.bakaze) han;
        if (id = state.jikaze) han;
        if (id >= 31 && id <= 33) han;
        return han;
      }

      function getYakuhaiNames(id) {
        var names = [];
        if (id = state.bakaze) names.push('場風 ' + JIHAI_NAMES[id - 27]);
        if (id = state.jikaze) names.push('自風 ' + JIHAI_NAMES[id - 27]);
        if (id = 31) names.push('役牌 白');
        if (id = 32) names.push('役牌 發');
        if (id = 33) names.push('役牌 中');
        return names;
      }

      function calcScoreFromHanFu(han, fu, isOya, isTsumo) {
        if (han <= 0) return null;

        var basePoint = 0;
        var label = '';

        if (han >= 13) {
          basePoint = 8000;
          label = '役満';
        } else if (han >= 11) {
          basePoint = 6000;
          label = '三倍満';
        } else if (han >= 8) {
          basePoint = 4000;
          label = '倍満';
        } else if (han >= 6) {
          basePoint = 3000;
          label = '跳満';
        } else if (han >= 5 || (han = 4 && fu >= 30) || (han = 3 && fu >= 60)) {
          basePoint = 2000;
          label = '満貫';
        } else {
          basePoint = fu * Math.pow(2, han + 2);
          if (basePoint > 2000) {
            basePoint = 2000;
            label = '満貫';
          }
        }

        function round100(n) {
          return Math.ceil(n / 100) * 100;
        }

        if (isOya) {
          if (isTsumo) {
            var allPay = round100(basePoint * 2);
            return {
              total: allPay * 3,
              text: '全員から' + allPay.toLocaleString() + '点ずつ',
              label: label
            };
          } else {
            var oyaRon = round100(basePoint * 6);
            return {
              total: oyaRon,
              text: oyaRon.toLocaleString() + '点',
              label: label
            };
          }
        } else {
          if (isTsumo) {
            var koPay = round100(basePoint);
            var oyaPay = round100(basePoint * 2);
            return {
              total: koPay * 2 + oyaPay,
              text: '子から' + koPay.toLocaleString() + '点・親から' + oyaPay.toLocaleString() + '点',
              label: label
            };
          } else {
            var koRon = round100(basePoint * 4);
            return {
              total: koRon,
              text: koRon.toLocaleString() + '点',
              label: label
            };
          }
        }
      }

      function estimateScoreText(han, isOya) {
        var ronObj = calcScoreFromHanFu(han, 30, isOya, false);
        var tsumoObj = calcScoreFromHanFu(han, 30, isOya, true);
        if (!ronObj || !tsumoObj) return '';
        return 'ロン ' + ronObj.text + '（ツモ：' + tsumoObj.text + '）';
      }

      function decomposeStandardAgari(counts) {
        var results = [];
        var c = counts.slice();

        function findMentsu(idx, mentsuList, headId) {
          if (mentsuList.length = 4) {
            results.push({ head: headId, mentsu: mentsuList.slice() });
            return;
          }
          while (idx < 34 && c[idx] = 0) idx;
          if (idx >= 34) return;

          if (c[idx] >= 3) {
            c[idx] -= 3;
            mentsuList.push({ type: 'koutsu', id: idx });
            findMentsu(idx, mentsuList, headId);
            mentsuList.pop();
            c[idx] += 3;
          }

          var suitIdx = idx % 9;
          if (idx < 27 && suitIdx <= 6 && c[idx + 1] > 0 && c[idx + 2] > 0) {
            c[idx]--; c[idx + 1]--; c[idx + 2]--;
            mentsuList.push({ type: 'shuntsu', id: idx });
            findMentsu(idx, mentsuList, headId);
            mentsuList.pop();
            c[idx]; c[idx + 1]; c[idx + 2];
          }
        }

        for (var i = 0; i < 34; i) {
          if (c[i] >= 2) {
            c[i] -= 2;
            findMentsu(0, [], i);
            c[i] += 2;
          }
        }
        return results;
      }

      function evaluateAgariHand(tileIds) {
        var counts = toCounts34(tileIds);
        var actualDoraId = getActualDoraId(state.doraIndicator);

        var doraCount = 0;
        for (var i = 0; i < tileIds.length; i) {
          if (actualDoraId ! null && tileIds[i] = actualDoraId) doraCount;
        }

        var candidates = [];

        if (calcKokushiShanten(counts) = -1) {
          candidates.push({
            yakuList: [{ name: '国士無双', han: 13 }],
            han: 13,
            fu: 30,
            ronPoints: calcScoreFromHanFu(13, 30, state.isOya, false),
            tsumoPoints: calcScoreFromHanFu(13, 30, state.isOya, true)
          });
        }

        if (calcChiitoiShanten(counts) = -1) {
          var cYaku = [{ name: '七対子', han: 2 }];
          var cHan = 2;

          var allTanyao = true;
          var allYaochu = true;
          var suitMap = {};
          var hasJihai = false;

          for (var j = 0; j < tileIds.length; j) {
            var tid = tileIds[j];
            if (isYaochu(tid)) allTanyao = false;
            else allYaochu = false;
            if (tid >= 27) hasJihai = true;
            else suitMap[Math.floor(tid / 9)] = true;
          }

          if (allTanyao) {
            cYaku.push({ name: '断么九', han: 1 });
            cHan += 1;
          }
          if (allYaochu) {
            cYaku.push({ name: '混老頭', han: 2 });
            cHan += 2;
          }
          var sKeys = Object.keys(suitMap);
          if (sKeys.length = 1 && hasJihai) {
            cYaku.push({ name: '混一色', han: 3 });
            cHan += 3;
          } else if (sKeys.length = 1 && !hasJihai) {
            cYaku.push({ name: '清一色', han: 6 });
            cHan += 6;
          }

          if (doraCount > 0) {
            cYaku.push({ name: 'ドラ' + doraCount, han: doraCount });
            cHan += doraCount;
          }

          candidates.push({
            yakuList: cYaku,
            han: cHan,
            fu: 25,
            ronPoints: calcScoreFromHanFu(cHan, 25, state.isOya, false),
            tsumoPoints: calcScoreFromHanFu(cHan, 25, state.isOya, true)
          });
        }

        var decomps = decomposeStandardAgari(counts);
        for (var d = 0; d < decomps.length; d) {
          var dec = decomps[d];
          var head = dec.head;
          var mentsu = dec.mentsu;
          var yakuList = [];
          var han = 0;

          var shuntsuList = [];
          var koutsuList = [];
          for (var m = 0; m < mentsu.length; m) {
            if (mentsu[m].type = 'shuntsu') shuntsuList.push(mentsu[m]);
            else koutsuList.push(mentsu[m]);
          }

          var tanyaoOk = true;
          var suitSet = {};
          var jihaiPresent = false;
          for (var t = 0; t < tileIds.length; t) {
            var id = tileIds[t];
            if (isYaochu(id)) tanyaoOk = false;
            if (id >= 27) jihaiPresent = true;
            else suitSet[Math.floor(id / 9)] = true;
          }

          if (tanyaoOk) {
            yakuList.push({ name: '断么九', han: 1 });
            han += 1;
          }

          var isHeadYakuhai = getYakuhaiHan(head) > 0;
          var isPinfu = (shuntsuList.length = 4) && !isHeadYakuhai;
          if (isPinfu) {
            yakuList.push({ name: '平和', han: 1 });
            han += 1;
          }

          var shuntsuCounts = {};
          for (var s = 0; s < shuntsuList.length; s) {
            var sid = shuntsuList[s].id;
            shuntsuCounts[sid] = (shuntsuCounts[sid] || 0) + 1;
          }
          var iipeikouPairs = 0;
          for (var key in shuntsuCounts) {
            if (shuntsuCounts[key] >= 2) iipeikouPairs += Math.floor(shuntsuCounts[key] / 2);
          }
          if (iipeikouPairs = 2) {
            yakuList.push({ name: '二盃口', han: 3 });
            han += 3;
          } else if (iipeikouPairs = 1) {
            yakuList.push({ name: '一盃口', han: 1 });
            han += 1;
          }

          for (var k = 0; k < koutsuList.length; k) {
            var kid = koutsuList[k].id;
            var yh = getYakuhaiHan(kid);
            if (yh > 0) {
              var names = getYakuhaiNames(kid);
              for (var nIdx = 0; nIdx < names.length; nIdx) {
                yakuList.push({ name: names[nIdx], han: 1 });
                han += 1;
              }
            }
          }

          if (shuntsuList.length >= 3) {
            for (var n = 0; n <= 6; n) {
              var hasM = false;
              var hasP = false;
              var hasS = false;
              for (var x = 0; x < shuntsuList.length; x) {
                if (shuntsuList[x].id = n) hasM = true;
                if (shuntsuList[x].id = 9 + n) hasP = true;
                if (shuntsuList[x].id = 18 + n) hasS = true;
              }
              if (hasM && hasP && hasS) {
                yakuList.push({ name: '三色同順', han: 2 });
                han += 2;
                break;
              }
            }

            for (var suit = 0; suit < 3; suit) {
              var base = suit * 9;
              var h123 = false;
              var h456 = false;
              var h789 = false;
              for (var y = 0; y < shuntsuList.length; y) {
                if (shuntsuList[y].id = base) h123 = true;
                if (shuntsuList[y].id = base + 3) h456 = true;
                if (shuntsuList[y].id = base + 6) h789 = true;
              }
              if (h123 && h456 && h789) {
                yakuList.push({ name: '一気通貫', han: 2 });
                han += 2;
                break;
              }
            }
          }

          if (koutsuList.length = 4) {
            yakuList.push({ name: '対々和', han: 2 });
            han += 2;
            yakuList.push({ name: '三暗刻', han: 2 });
            han += 2;
          } else if (koutsuList.length = 3) {
            yakuList.push({ name: '三暗刻', han: 2 });
            han += 2;
          }

          var allMentsuYaochu = isYaochu(head);
          for (var my = 0; my < mentsu.length; my) {
            var mm = mentsu[my];
            if (mm.type = 'koutsu') {
              if (!isYaochu(mm.id)) allMentsuYaochu = false;
            } else {
              var sn = mm.id % 9;
              if (sn ! 0 && sn ! 6) allMentsuYaochu = false;
            }
          }

          if (allMentsuYaochu) {
            if (shuntsuList.length = 0) {
              yakuList.push({ name: '混老頭', han: 2 });
              han += 2;
            } else if (jihaiPresent) {
              yakuList.push({ name: '混全帯么九', han: 2 });
              han += 2;
            } else {
              yakuList.push({ name: '純全帯么九', han: 3 });
              han += 3;
            }
          }

          var sangenKoutsu = 0;
          for (var sk = 0; sk < koutsuList.length; sk) {
            if (koutsuList[sk].id >= 31 && koutsuList[sk].id <= 33) sangenKoutsu;
          }
          var isSangenHead = (head >= 31 && head <= 33);
          if (sangenKoutsu = 3) {
            yakuList.push({ name: '大三元', han: 13 });
            han += 13;
          } else if (sangenKoutsu = 2 && isSangenHead) {
            yakuList.push({ name: '小三元', han: 2 });
            han += 2;
          }

          var suitKeyCount = Object.keys(suitSet).length;
          if (suitKeyCount = 1 && jihaiPresent) {
            yakuList.push({ name: '混一色', han: 3 });
            han += 3;
          } else if (suitKeyCount = 1 && !jihaiPresent) {
            yakuList.push({ name: '清一色', han: 6 });
            han += 6;
          }

          if (han > 0 && doraCount > 0) {
            yakuList.push({ name: 'ドラ' + doraCount, han: doraCount });
            han += doraCount;
          }

          var ronFu = 20;
          var tsumoFu = 20;
          if (isPinfu) {
            ronFu = 30;
            tsumoFu = 20;
          } else {
            var baseFu = 20;
            if (head = state.bakaze) baseFu += 2;
            if (head = state.jikaze) baseFu += 2;
            if (head >= 31 && head <= 33) baseFu += 2;

            for (var fk = 0; fk < koutsuList.length; fk) {
              baseFu += isYaochu(koutsuList[fk].id) ? 8 : 4;
            }
            ronFu = Math.max(30, Math.ceil((baseFu + 10) / 10) * 10);
            tsumoFu = Math.max(30, Math.ceil((baseFu + 2) / 10) * 10);
          }

          var effectiveHan = han > 0 ? han : 1;
          var ronPoints = calcScoreFromHanFu(effectiveHan, ronFu, state.isOya, false);
          var tsumoPoints = calcScoreFromHanFu(effectiveHan, tsumoFu, state.isOya, true);

          candidates.push({
            yakuList: han > 0 ? yakuList : [{ name: '立直（門前想定）', han: 1 }],
            han: effectiveHan,
            fu: ronFu,
            ronPoints: ronPoints,
            tsumoPoints: tsumoPoints
          });
        }

        candidates.sort(function (a, b) {
          var pa = a.ronPoints ? a.ronPoints.total : 0;
          var pb = b.ronPoints ? b.ronPoints.total : 0;
          if (pb ! pa) return pb - pa;
          return b.han - a.han;
        });

        return candidates[0] || null;
      }

      /* =
       * 何切る・狙える役・想定点数シミュレーション
       * = */
      function analyzePotentialYaku(tileIds13, counts13) {
        var potential = [];
        var estimatedHan = 0;

        var actualDoraId = getActualDoraId(state.doraIndicator);
        var doraTotal = 0;
        for (var i = 0; i < tileIds13.length; i) {
          if (actualDoraId ! null && tileIds13[i] = actualDoraId) doraTotal;
        }

        var yaochuCount = 0;
        for (var y = 0; y < 34; y) {
          if (isYaochu(y)) yaochuCount += counts13[y];
        }
        if (yaochuCount = 0) {
          potential.push('タンヤオ');
          estimatedHan += 1;
        } else if (yaochuCount = 1) {
          potential.push('タンヤオ移行可');
        }

        var yakuhaiFound = [];
        for (var z = 27; z <= 33; z) {
          if (counts13[z] >= 2 && getYakuhaiHan(z) > 0) {
            yakuhaiFound.push(JIHAI_NAMES[z - 27]);
            estimatedHan += getYakuhaiHan(z);
          }
        }
        if (yakuhaiFound.length > 0) {
          potential.push('役牌(' + yakuhaiFound.join('・') + ')');
        }

        var suitCounts = [0, 0, 0];
        var jihaiCount = 0;
        for (var s = 0; s < 27; s) suitCounts[Math.floor(s / 9)] += counts13[s];
        for (var j = 27; j < 34; j) jihaiCount += counts13[j];

        var maxSuitVal = Math.max(suitCounts[0], suitCounts[1], suitCounts[2]);
        var maxSuitIdx = suitCounts.indexOf(maxSuitVal);
        var suitNames = ['萬子', '筒子', '索子'];
        if (maxSuitVal = 13) {
          potential.push('清一色(' + suitNames[maxSuitIdx] + ')');
          estimatedHan += 6;
        } else if (maxSuitVal + jihaiCount >= 11 && maxSuitVal >= 7) {
          if (jihaiCount = 0 && maxSuitVal >= 11) {
            potential.push('清一色狙い');
            estimatedHan += 6;
          } else {
            potential.push('混一色(' + suitNames[maxSuitIdx] + ')');
            estimatedHan += 3;
          }
        }

        var pairs = 0;
        var koutsuNum = 0;
        for (var p = 0; p < 34; p) {
          if (counts13[p] >= 2) pairs;
          if (counts13[p] >= 3) koutsuNum;
        }
        if (pairs >= 4) {
          potential.push('七対子(' + pairs + '対子)');
          if (pairs >= 5) estimatedHan = Math.max(estimatedHan, 2);
        }
        if (koutsuNum >= 2 && pairs >= 4) {
          potential.push('トイトイ/三暗刻');
          estimatedHan += 2;
        }

        for (var n = 0; n <= 6; n) {
          var matchSuits = 0;
          for (var su = 0; su < 3; su) {
            var b = su * 9 + n;
            var hit = (counts13[b] > 0 ? 1 : 0) + (counts13[b + 1] > 0 ? 1 : 0) + (counts13[b + 2] > 0 ? 1 : 0);
            if (hit >= 2) matchSuits;
          }
          if (matchSuits = 3) {
            potential.push('' + (n + 1) + (n + 2) + (n + 3) + '三色');
            estimatedHan += 2;
            break;
          }
        }

        for (var su2 = 0; su2 < 3; su2) {
          var distinctInSuit = 0;
          for (var n2 = 0; n2 < 9; n2) {
            if (counts13[su2 * 9 + n2] > 0) distinctInSuit;
          }
          if (distinctInSuit >= 7 && maxSuitVal < 11) {
            potential.push('一気通貫');
            estimatedHan += 2;
            break;
          }
        }

        if (jihaiCount = 0 && koutsuNum = 0 && pairs <= 2) {
          potential.push('平和');
          estimatedHan += 1;
        }

        if (doraTotal > 0) {
          potential.push('ドラ' + doraTotal);
          estimatedHan += doraTotal;
        }

        if (potential.length = 0) {
          potential.push('立直・役牌狙い');
        }

        var finalHan = Math.max(1, estimatedHan);
        return {
          yakuTags: potential,
          estimatedHan: finalHan,
          scoreSummaryText: estimateScoreText(finalHan, state.isOya)
        };
      }

      function analyzeNanikiru(hand14) {
        var visibleCounts = toCounts34(hand14);
        if (state.doraIndicator ! null) visibleCounts[state.doraIndicator];

        var seenDiscard = {};
        var uniqueDiscardIds = [];
        for (var i = 0; i < hand14.length; i) {
          var id = hand14[i];
          if (!seenDiscard[id]) {
            seenDiscard[id] = true;
            uniqueDiscardIds.push(id);
          }
        }

        var evaluations = [];
        for (var u = 0; u < uniqueDiscardIds.length; u) {
          var discardId = uniqueDiscardIds[u];
          var removeIdx = hand14.indexOf(discardId);
          var remaining13 = [];
          for (var r = 0; r < hand14.length; r) {
            if (r ! removeIdx) remaining13.push(hand14[r]);
          }
          var counts13 = toCounts34(remaining13);
          var shantenAfter = getOverallShanten(counts13, 13);

          var ukeireTiles = [];
          var totalUkeireCount = 0;

          for (var drawId = 0; drawId < 34; drawId) {
            var leftInWall = Math.max(0, 4 - visibleCounts[drawId]);
            if (leftInWall = 0) continue;

            counts13[drawId];
            var newShanten = getOverallShanten(counts13, 14);
            counts13[drawId]--;

            if (newShanten < shantenAfter) {
              ukeireTiles.push({ id: drawId, count: leftInWall });
              totalUkeireCount += leftInWall;
            }
          }

          var potentialInfo = analyzePotentialYaku(remaining13, counts13);

          evaluations.push({
            discardId: discardId,
            shanten: shantenAfter,
            ukeireTiles: ukeireTiles,
            totalUkeireCount: totalUkeireCount,
            potentialInfo: potentialInfo
          });
        }

        evaluations.sort(function (a, b) {
          if (a.shanten ! b.shanten) return a.shanten - b.shanten;
          if (b.totalUkeireCount ! a.totalUkeireCount) return b.totalUkeireCount - a.totalUkeireCount;
          if (b.ukeireTiles.length ! a.ukeireTiles.length) return b.ukeireTiles.length - a.ukeireTiles.length;
          return b.potentialInfo.estimatedHan - a.potentialInfo.estimatedHan;
        });

        return evaluations;
      }

      /* =
       * UI更新・イベント制御
       * = */
      function sortHand(tileIds) {
        return tileIds.slice().sort(function (a, b) { return a - b; });
      }

      function setOya(isOya) {
        state.isOya = isOya;
        if (isOya && state.jikaze ! 27) {
          state.jikaze = 27;
        } else if (!isOya && state.jikaze = 27) {
          state.jikaze = 28;
        }
        updateAllUI();
      }

      function setBakaze(id) {
        state.bakaze = id;
        updateAllUI();
      }

      function setJikaze(id) {
        state.jikaze = id;
        state.isOya = (id = 27);
        updateAllUI();
      }

      function openDoraModal() {
        var modal = document.getElementById('doraModal');
        modal.classList.remove('hidden');
        renderDoraPicker();
      }

      function closeDoraModal() {
        var modal = document.getElementById('doraModal');
        modal.classList.add('hidden');
      }

      function setDoraIndicator(id) {
        if (id ! null) {
          var inHand = 0;
          for (var i = 0; i < state.hand.length; i) {
            if (state.hand[i] = id) inHand;
          }
          if (inHand >= 4) {
            showToast('手牌で既に4枚使われている牌です');
            return;
          }
        }
        state.doraIndicator = id;
        closeDoraModal();
        updateAllUI();
      }

      function addTileToHand(id) {
        if (state.hand.length >= 14) {
          showToast('手牌は14枚までです');
          return;
        }
        var usedInHand = 0;
        for (var i = 0; i < state.hand.length; i) {
          if (state.hand[i] = id) usedInHand;
        }
        var usedInDora = (state.doraIndicator = id) ? 1 : 0;
        if (usedInHand + usedInDora >= 4) {
          showToast('同じ牌は4枚までしか選べません');
          return;
        }

        state.hand.push(id);
        state.history.push(id);
        updateAllUI();
      }

      function removeTileAt(sortedIndex) {
        var sorted = sortHand(state.hand);
        var targetId = sorted[sortedIndex];
        if (targetId = undefined) return;

        var idx = state.hand.indexOf(targetId);
        if (idx ! -1) {
          state.hand.splice(idx, 1);
        }
        updateAllUI();
      }

      function undoLastTile() {
        if (state.hand.length = 0) return;
        while (state.history.length > 0) {
          var lastId = state.history.pop();
          var idx = state.hand.indexOf(lastId);
          if (idx ! -1) {
            state.hand.splice(idx, 1);
            updateAllUI();
            return;
          }
        }
        state.hand.pop();
        updateAllUI();
      }

      function clearHand() {
        state.hand = [];
        state.history = [];
        updateAllUI();
      }

      function updateSettingsUI() {
        var btnKo = document.getElementById('btnKo');
        var btnOya = document.getElementById('btnOya');
        if (state.isOya) {
          btnOya.className = 'py-2 rounded-lg font-black text-sm transition bg-amber-400 text-slate-950 shadow';
          btnKo.className = 'py-2 rounded-lg font-black text-sm transition text-white hover:bg-emerald-800';
        } else {
          btnKo.className = 'py-2 rounded-lg font-black text-sm transition bg-amber-400 text-slate-950 shadow';
          btnOya.className = 'py-2 rounded-lg font-black text-sm transition text-white hover:bg-emerald-800';
        }

        document.getElementById('bakaze0').className = state.bakaze = 27
          ? 'py-2 rounded-lg font-black text-sm transition bg-emerald-500 text-slate-950 shadow'
          : 'py-2 rounded-lg font-black text-sm transition text-white hover:bg-emerald-800';
        document.getElementById('bakaze1').className = state.bakaze = 28
          ? 'py-2 rounded-lg font-black text-sm transition bg-emerald-500 text-slate-950 shadow'
          : 'py-2 rounded-lg font-black text-sm transition text-white hover:bg-emerald-800';

        var zList = [27, 28, 29, 30];
        for (var i = 0; i < zList.length; i) {
          var z = zList[i];
          var el = document.getElementById('jikaze' + z);
          el.className = state.jikaze = z
            ? 'py-2 rounded-lg font-black text-xs sm:text-sm transition bg-emerald-500 text-slate-950 shadow'
            : 'py-2 rounded-lg font-black text-xs sm:text-sm transition text-white hover:bg-emerald-800';
        }

        var doraIndEl = document.getElementById('doraIndDisplay');
        var actualBadge = document.getElementById('actualDoraBadge');
        var actualTileEl = document.getElementById('actualDoraTile');

        if (state.doraIndicator ! null) {
          doraIndEl.innerHTML = renderTileHTML(state.doraIndicator, 'mini');
          var actualId = getActualDoraId(state.doraIndicator);
          actualTileEl.innerHTML = renderTileHTML(actualId, 'mini');
          actualBadge.classList.remove('hidden');
          actualBadge.classList.add('flex');
        } else {
          doraIndEl.innerHTML = '<span class="text-sm font-black text-amber-700">なし</span>';
          actualBadge.classList.add('hidden');
          actualBadge.classList.remove('flex');
        }
      }

      function renderHandSlots() {
        var container = document.getElementById('handContainer');
        var countBadge = document.getElementById('handCountBadge');
        var shantenBadge = document.getElementById('currentShantenBadge');

        var sorted = sortHand(state.hand);
        countBadge.textContent = sorted.length + ' / 14枚';

        if (sorted.length >= 13) {
          var counts = toCounts34(sorted);
          var s = getOverallShanten(counts, sorted.length);
          shantenBadge.textContent = '【' + formatShantenText(s) + '】';
        } else {
          shantenBadge.textContent = '';
        }

        if (sorted.length = 0) {
          container.innerHTML = '<span class="text-sm font-bold text-emerald-200 py-3">下の牌ボタンをタップして14枚選んでください</span>';
          return;
        }

        var html = '';
        for (var i = 0; i < sorted.length; i) {
          var id = sorted[i];
          var gap = (sorted.length = 14 && i = 13) ? 'tsumo-gap' : '';
          html += '<button type="button" data-hand-idx="' + i + '" title="タップで削除" class="' + gap + ' focus:outline-none">' +
            renderTileHTML(id, 'hand') +
            '</button>';
        }
        container.innerHTML = html;
      }

      function renderKeyboard() {
        var usedCounts = toCounts34(state.hand);
        if (state.doraIndicator ! null) usedCounts[state.doraIndicator];
        var isHandFull = state.hand.length >= 14;

        function buildSuitKeys(startId, count, targetElId) {
          var el = document.getElementById(targetElId);
          if (!el) return;
          var html = '';
          for (var i = 0; i < count; i) {
            var id = startId + i;
            var disabled = isHandFull || usedCounts[id] >= 4;
            var info = getTileInfo(id);
            html += '<button type="button" data-tile-id="' + id + '" ' + (disabled ? 'disabled' : '') + ' aria-label="' + info.fullName + '" class="w-full flex items-center justify-center focus:outline-none">' +
              renderTileHTML(id, 'key') +
              '</button>';
          }
          el.innerHTML = html;
        }

        buildSuitKeys(0, 9, 'kb-man');
        buildSuitKeys(9, 9, 'kb-pin');
        buildSuitKeys(18, 9, 'kb-sou');
        buildSuitKeys(27, 7, 'kb-jihai');
      }

      function renderDoraPicker() {
        var container = document.getElementById('doraPickerGrid');
        var rows = [
          { start: 0, count: 9 },
          { start: 9, count: 9 },
          { start: 18, count: 9 },
          { start: 27, count: 7 }
        ];
        var html = '';
        for (var rIdx = 0; rIdx < rows.length; rIdx) {
          var r = rows[rIdx];
          html += '<div class="grid grid-cols-5 gap-1.5 justify-items-center">';
          for (var i = 0; i < r.count; i) {
            var id = r.start + i;
            html += '<button type="button" data-dora-id="' + id + '" class="focus:outline-none">' +
              renderTileHTML(id, 'mini') +
              '</button>';
          }
          html += '</div>';
        }
        container.innerHTML = html;
      }

      function renderResults() {
        var container = document.getElementById('resultSection');
        if (state.hand.length < 14) {
          container.classList.add('hidden');
          container.innerHTML = '';
          return;
        }

        container.classList.remove('hidden');

        var sorted = sortHand(state.hand);
        var counts14 = toCounts34(sorted);
        var shanten14 = getOverallShanten(counts14, 14);
        var html = '';

        if (shanten14 = -1) {
          var agari = evaluateAgariHand(sorted);
          if (agari && agari.han > 0) {
            var yakuBadges = '';
            for (var y = 0; y < agari.yakuList.length; y) {
              var yItem = agari.yakuList[y];
              yakuBadges += '<span class="inline-flex items-center gap-1 bg-amber-100 border border-amber-500 text-slate-950 px-2.5 py-1 rounded-lg text-xs sm:text-sm font-black">' +
                yItem.name + ' <span class="text-rose-700">' + yItem.han + '翻</span>' +
                '</span>';
            }

            var labelBadge = agari.ronPoints.label
              ? '<span class="ml-1.5 text-sm font-black text-white bg-amber-600 px-2.5 py-0.5 rounded-lg">' + agari.ronPoints.label + '</span>'
              : '';

            html +=
              '<div class="bg-white text-slate-950 border-4 border-amber-400 rounded-2xl p-3.5 shadow-xl space-y-2.5">' +
                '<div class="flex items-center justify-between">' +
                  '<span class="bg-rose-600 text-white text-sm font-black px-3 py-1 rounded-full shadow">和了（アガリ）成立！</span>' +
                  '<span class="text-sm font-black text-slate-700">' + (state.isOya ? '親' : '子') + '</span>' +
                '</div>' +
                '<div class="flex flex-wrap items-baseline justify-between border-b-2 border-slate-200 pb-2 gap-2">' +
                  '<div>' +
                    '<span class="text-xl sm:text-2xl font-black text-slate-900">' + agari.han + '翻 ' + agari.fu + '符</span>' +
                    labelBadge +
                  '</div>' +
                  '<div class="text-right">' +
                    '<div class="text-lg sm:text-xl font-black text-rose-700 tracking-tight">ロン ' + agari.ronPoints.text + '</div>' +
                    '<div class="text-xs sm:text-sm font-black text-slate-800">ツモ：' + agari.tsumoPoints.text + '</div>' +
                  '</div>' +
                '</div>' +
                '<div class="flex flex-wrap gap-1.5 pt-0.5">' + yakuBadges + '</div>' +
              '</div>';
          }
        }

        var ranking = analyzeNanikiru(sorted);
        var showCount = Math.min(4, ranking.length);

        html +=
          '<div class="flex items-center justify-between pt-1">' +
            '<h2 class="text-sm sm:text-base font-black text-white flex items-center gap-2">' +
              '<span class="w-3 h-3 rounded-full bg-amber-400"></span>' +
              '切るべき牌の候補（受け入れ順）' +
            '</h2>' +
            '<span class="text-xs font-bold text-amber-200">上位' + showCount + '候補</span>' +
          '</div>';

        for (var idx = 0; idx < showCount; idx) {
          var item = ranking[idx];
          var isBest = (idx = 0);
          var cardStyle = isBest
            ? 'border-4 border-amber-400 bg-white text-slate-950 shadow-xl'
            : 'border-2 border-emerald-400/60 bg-slate-50 text-slate-950 shadow-md';

          var rankBadge = isBest
            ? '<span class="bg-rose-600 text-white text-xs sm:text-sm font-black px-2.5 py-0.5 rounded-full shadow">1位 一番おすすめ</span>'
            : '<span class="bg-slate-700 text-white text-xs font-black px-2.5 py-0.5 rounded-full">' + (idx + 1) + '位候補</span>';

          var shantenStyle = item.shanten = 0
            ? 'text-rose-700 bg-rose-100 border-rose-400'
            : 'text-emerald-900 bg-emerald-100 border-emerald-500';

          var discardInfo = getTileInfo(item.discardId);

          var ukeireHtml = '';
          if (item.ukeireTiles.length > 0) {
            var miniTiles = '';
            for (var u = 0; u < item.ukeireTiles.length; u) {
              var uItem = item.ukeireTiles[u];
              miniTiles += '<div class="inline-flex flex-col items-center bg-emerald-900/10 rounded-lg p-1 border border-slate-300">' +
                renderTileHTML(uItem.id, 'mini') +
                '<span class="text-xs font-black text-slate-900 mt-0.5">残' + uItem.count + '枚</span>' +
                '</div>';
            }
            ukeireHtml =
              '<div class="mt-2.5 pt-2 border-t-2 border-slate-200">' +
                '<div class="flex items-center justify-between mb-1.5">' +
                  '<span class="text-xs sm:text-sm font-black text-slate-700">有効牌（引くと進む牌）</span>' +
                  '<span class="text-sm sm:text-base font-black text-emerald-800">' + item.ukeireTiles.length + '種 ' + item.totalUkeireCount + '枚</span>' +
                '</div>' +
                '<div class="flex flex-wrap gap-1.5">' + miniTiles + '</div>' +
              '</div>';
          } else {
            ukeireHtml = '<div class="mt-2 text-xs sm:text-sm font-black text-rose-700">※有効牌の残りがありません</div>';
          }

          var pot = item.potentialInfo;
          var yakuStr = pot.yakuTags.join('・');
          var scoreStr = pot.scoreSummaryText
            ? pot.estimatedHan + '翻目安 ／ ' + pot.scoreSummaryText
            : '';

          html +=
            '<div class="' + cardStyle + ' rounded-2xl p-3 transition">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<div class="flex items-center gap-2.5">' +
                  '<div class="shrink-0">' + renderTileHTML(item.discardId, 'hero') + '</div>' +
                  '<div class="space-y-1">' +
                    '<div class="flex flex-wrap items-center gap-1.5">' +
                      rankBadge +
                      '<span class="text-xs sm:text-sm font-black px-2 py-0.5 rounded-lg border ' + shantenStyle + '">' +
                        formatShantenText(item.shanten) +
                      '</span>' +
                    '</div>' +
                    '<div class="text-base sm:text-lg font-black text-slate-950 leading-snug">' +
                      '「' + discardInfo.fullName + '」を切る' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<div class="text-right shrink-0 bg-emerald-50 border border-emerald-300 rounded-xl px-2.5 py-1.5">' +
                  '<div class="text-[11px] font-black text-emerald-900">受け入れ</div>' +
                  '<div class="text-lg sm:text-xl font-black text-emerald-800">' + item.totalUkeireCount + '<span class="text-xs font-black ml-0.5">枚</span></div>' +
                '</div>' +
              '</div>' +
              '<div class="mt-2.5 bg-amber-50 border border-amber-300 rounded-xl px-3 py-2 space-y-1">' +
                '<div class="text-xs sm:text-sm text-slate-900">' +
                  '<span class="font-black text-amber-800">狙える役：</span>' +
                  '<span class="font-black text-slate-950">' + yakuStr + '</span>' +
                '</div>' +
                '<div class="text-xs sm:text-sm font-black text-rose-700">' +
                  'アガリ点数目安：' + scoreStr +
                '</div>' +
              '</div>' +
              ukeireHtml +
            '</div>';
        }

        container.innerHTML = html;
      }

      function updateAllUI() {
        updateSettingsUI();
        renderHandSlots();
        renderKeyboard();
        renderResults();
      }

      function bindEvents() {
        document.getElementById('btnKo').addEventListener('click', function () { setOya(false); });
        document.getElementById('btnOya').addEventListener('click', function () { setOya(true); });
        document.getElementById('bakaze0').addEventListener('click', function () { setBakaze(27); });
        document.getElementById('bakaze1').addEventListener('click', function () { setBakaze(28); });

        var zIds = [27, 28, 29, 30];
        for (var i = 0; i < zIds.length; i) {
          (function (zid) {
            document.getElementById('jikaze' + zid).addEventListener('click', function () {
              setJikaze(zid);
            });
          })(zIds[i]);
        }

        document.getElementById('btnOpenDora').addEventListener('click', openDoraModal);
        document.getElementById('btnCloseDoraTop').addEventListener('click', closeDoraModal);
        document.getElementById('btnCloseDoraBottom').addEventListener('click', closeDoraModal);
        document.getElementById('btnClearDora').addEventListener('click', function () { setDoraIndicator(null); });

        document.getElementById('btnUndo').addEventListener('click', undoLastTile);
        document.getElementById('btnClear').addEventListener('click', clearHand);

        // 手牌スロット削除（イベント委譲）
        document.getElementById('handContainer').addEventListener('click', function (e) {
          var btn = e.target.closest('button[data-hand-idx]');
          if (btn) {
            var idx = parseInt(btn.getAttribute('data-hand-idx'), 10);
            if (!isNaN(idx)) removeTileAt(idx);
          }
        });

        // 牌キーボード追加（イベント委譲）
        var kbContainers = ['kb-man', 'kb-pin', 'kb-sou', 'kb-jihai'];
        for (var k = 0; k < kbContainers.length; k++) {
          document.getElementById(kbContainers[k]).addEventListener('click', function (e) {
            var btn = e.target.closest('button[data-tile-id]');
            if (btn && !btn.disabled) {
              var tid = parseInt(btn.getAttribute('data-tile-id'), 10);
              if (!isNaN(tid)) addTileToHand(tid);
            }
          });
        }

        // ドラ表示牌ピッカー（イベント委譲）
        document.getElementById('doraPickerGrid').addEventListener('click', function (e) {
          var btn = e.target.closest('button[data-dora-id]');
          if (btn) {
            var did = parseInt(btn.getAttribute('data-dora-id'), 10);
            if (!isNaN(did)) setDoraIndicator(did);
          }
        });
      }

      if (document.readyState = 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
          bindEvents();
          updateAllUI();
        });
      } else {
        bindEvents();
        updateAllUI();
      }
    })();
  </script>

</body>
</html>



