// 商品一覧の絞り込み・並び替え
// items: {store, type, price, kg, weight} の配列を想定した純粋関数（node検証用に export）
function filterItems(items, store, type) {
  return items.filter(function (it) {
    if (store && store !== "all" && it.store !== store) return false;
    if (type && type !== "all" && it.type !== type) return false;
    return true;
  });
}
function sortItems(items, key) {
  var arr = items.slice();
  if (key === "kg") arr.sort(function (a, b) { return a.kg - b.kg; });
  else if (key === "price") arr.sort(function (a, b) { return a.price - b.price; });
  else if (key === "weight") arr.sort(function (a, b) { return b.weight - a.weight; });
  return arr;
}
// ---- ポイント自動生成（ルールベース） ----
// items の各要素: {name, store, type, price, kg, weight, net(g数値|null), ship("free"|"included"|null)}
// 全商品の統計（順位・最大・最小・同名セット比較）から事実文だけを生成し、
// 優先順位（順位系 > 特徴系 > 送料）で上位3件を返す。同率は順位を共有する（1＋自分より小さい個数）。
var TYPE_LABEL = { zuwai: "ズワイ", beni: "紅ズワイ" };
function fmtYen(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
function fmtWeight(w) { return w >= 1 ? w + "kg" : Math.round(w * 1000) + "g"; }
function rankAsc(items, val, key) {
  var r = 1;
  items.forEach(function (u) { if (u[key] < val) r++; });
  return r;
}
function countEq(items, val, key) {
  var c = 0;
  items.forEach(function (u) { if (u[key] === val) c++; });
  return c;
}
function maxL(name) {
  var m = String(name).match(/(\d+)L/g);
  if (!m) return 0;
  return Math.max.apply(null, m.map(function (x) { return parseInt(x, 10); }));
}
function formText(name) {
  if (name.indexOf("棒肉ポーション") >= 0) return "棒肉ポーション（殻を外した身）";
  if (name.indexOf("半むき身") >= 0) return "半むき身（殻の一部を外した状態）";
  if (name.indexOf("むき身ポーション") >= 0) return "むき身ポーション（殻を外した身）";
  if (name.indexOf("むき身") >= 0) return "むき身（殻を外した身）";
  return null;
}
function generatePoints(items, idx) {
  var it = items[idx];
  var total = items.length;
  var cands = [];
  function push(pri, text) { cands.push({ pri: pri, text: text }); }
  // 順位系：全体のkg単価
  var kgRank = rankAsc(items, it.kg, "kg");
  if (kgRank === 1 && countEq(items, it.kg, "kg") === 1) push(100, "掲載" + total + "商品でkg単価がいちばん安い");
  else if (kgRank <= 3) push(98, "掲載" + total + "商品中、kg単価の安さで第" + kgRank + "位");
  // 順位系：種類内のkg単価
  var sameType = items.filter(function (u) { return u.type === it.type; });
  var tRank = rankAsc(sameType, it.kg, "kg");
  var tLabel = (TYPE_LABEL[it.type] || it.type) + sameType.length + "商品中";
  if (tRank === 1 && countEq(sameType, it.kg, "kg") === 1) push(96, tLabel + "でkg単価が最安");
  else if (tRank === 1) push(96, tLabel + "、kg単価の安さで同率1位");
  else if (tRank === 2) push(94, tLabel + "、kg単価の安さで2位");
  // 順位系：全体の価格
  var pRank = rankAsc(items, it.price, "price");
  if (pRank === 1 && countEq(items, it.price, "price") === 1) push(95, "掲載" + total + "商品で価格がいちばん安い");
  else if (pRank <= 3) push(93, "掲載" + total + "商品中、価格の安さで第" + pRank + "位");
  // 順位系：容量の最大・最小（同値は全タイルに付く）
  var weights = items.map(function (u) { return u.weight; });
  if (it.weight === Math.max.apply(null, weights)) push(90, "掲載" + total + "商品中で最大容量の" + fmtWeight(it.weight));
  if (it.weight === Math.min.apply(null, weights)) push(90, "掲載" + total + "商品中で最小容量の" + fmtWeight(it.weight));
  // 特徴系：同じセットの最小容量とのkg単価差
  var sameName = items.filter(function (u) { return u.name === it.name; });
  if (sameName.length > 1) {
    var smallest = sameName.reduce(function (a, b) { return a.weight <= b.weight ? a : b; });
    if (smallest !== it && it.kg < smallest.kg) {
      push(88, "同じセットの" + fmtWeight(smallest.weight) + "より、kg単価が" + fmtYen(smallest.kg - it.kg) + "円安い");
    }
  }
  // 特徴系：net表記
  if (it.net) push(70, "正味（net）" + it.net + "gと明記。氷を除いた身の量が分かる");
  // 特徴系：サイズ規格の最大（商品名のL表記から）
  var gMaxL = Math.max.apply(null, items.map(function (u) { return maxL(u.name); }));
  if (gMaxL > 0 && maxL(it.name) === gMaxL) push(65, "サイズ規格は" + gMaxL + "L。掲載商品でいちばん大きい");
  // 特徴系：人数換算（計算ツールの基準 むき身1人300〜400g。正味がある商品は正味量で換算）
  var grams = it.net ? it.net : it.weight * 1000;
  var lo = Math.floor(grams / 400), hi = Math.floor(grams / 300);
  if (lo >= 1) push(60, "むき身で1人300〜400gとして" + (lo === hi ? "約" + lo + "人分" : "約" + lo + "〜" + hi + "人分"));
  // 特徴系：形態（商品名から）
  var f = formText(it.name);
  if (f) push(45, f);
  // 送料
  if (it.ship === "free") push(40, "送料無料（8,000円以上で無料になる条件に届く価格）");
  else if (it.ship === "included") push(40, "送料込みの値段");
  cands.sort(function (a, b) { return b.pri - a.pri; });
  return cands.slice(0, 3).map(function (c) { return c.text; });
}
// ---- 編集部コメント自動生成（ルールベース） ----
// レビューではない。味・食感には一切触れず、価格・容量・kg単価・表記・送料の
// 掲載データから言える分析だけを、プロファイル別のテンプレートで3文に組み立てる。
// 各スロットは必ず1文（。は1つ）で作り、文の選択は idx 由来の決定的シードでずらして
// 全タイルで同じ文面の繰り返しを避ける。
function pickVar(arr, seed) { return arr[Math.abs(seed) % arr.length]; }
function servingsOf(it) {
  var grams = it.net ? it.net : it.weight * 1000;
  var lo = Math.floor(grams / 400), hi = Math.floor(grams / 300);
  if (lo < 1) { lo = 1; hi = Math.max(hi, 1); }
  return { lo: lo, hi: hi, text: lo === hi ? "約" + lo + "人分" : "約" + lo + "〜" + hi + "人分" };
}
function generateComment(items, idx) {
  var it = items[idx];
  var total = items.length;
  var tLabel = TYPE_LABEL[it.type] || it.type;
  var sameType = items.filter(function (u) { return u.type === it.type; });
  var kgRank = rankAsc(items, it.kg, "kg");
  var tRank = rankAsc(sameType, it.kg, "kg");
  var sv = servingsOf(it);
  var sentences = [];
  // 同じプロファイル（形態・送料・容量帯など）の先行タイル数を数え、バリエーション選択をずらす
  var profCount = function (keyFn) {
    var k = keyFn(it), c = 0;
    for (var j = 0; j < idx; j++) { if (keyFn(items[j]) === k) c++; }
    return c;
  };

  // 第1文：kg単価の順位と、その意味（高単価の場合は理由側の節を同じ文に続ける）
  var gMaxL = Math.max.apply(null, items.map(function (u) { return maxL(u.name); }));
  var weightsAll = items.map(function (u) { return u.weight; });
  var highClause;
  if (it.net) highClause = "ただ、これは正味（net）" + it.net + "gで割った単価なので、総重量表示の商品とそのまま並べて比べるわけにはいきません";
  else if (gMaxL > 0 && maxL(it.name) === gMaxL) highClause = "そのかわり規格は" + gMaxL + "L、掲載商品ではいちばん大きいサイズです";
  else if (it.weight === Math.min.apply(null, weightsAll)) highClause = "容量が小さいぶん、量あたりで見るとどうしても割高に出ます";
  else highClause = "とはいえ" + tLabel + "の中だけなら、安い順に第" + tRank + "位につけています";
  var aRank = [];
  if (kgRank <= 3) aRank.push("kg単価は掲載" + total + "商品中、安いほうから第" + kgRank + "位。量のわりに、値段はけっこう抑えめです。");
  if (tRank <= 2) aRank.push(tLabel + sameType.length + "商品で並べると、kg単価は安い順に第" + tRank + "位です。");
  if (kgRank === 1 && countEq(items, it.kg, "kg") === 1) {
    sentences.push(pickVar([
      "kg単価は" + fmtYen(it.kg) + "円/kg。掲載" + total + "商品の中で、これがいちばん安いです。",
      "掲載" + total + "商品でkg単価最安、" + fmtYen(it.kg) + "円/kgです。同じ予算なら、量はここがいちばん多く取れる計算ですね。"
    ], idx));
  } else if (tRank === 1 && countEq(sameType, it.kg, "kg") === 1) {
    sentences.push(pickVar([
      tLabel + "だけで見ると、kg単価は" + fmtYen(it.kg) + "円/kgで最安です。",
      tLabel + "の掲載商品だと、kg単価はここが最安。量あたりの値段を比べるなら、まずここを基準に見てください。"
    ], idx + 1));
  } else if (aRank.length) {
    sentences.push(pickVar(aRank, idx + 2));
  } else if (kgRank >= total - 4) {
    sentences.push(pickVar([
      "kg単価は" + fmtYen(it.kg) + "円/kg。掲載商品の中だと高めの部類で、" + highClause + "。",
      "kg単価" + fmtYen(it.kg) + "円/kgは、掲載" + total + "商品で並べると高い側で、" + highClause + "。"
    ], idx + 3));
  } else {
    sentences.push(pickVar([
      "kg単価は" + fmtYen(it.kg) + "円/kg。掲載商品の中では" + (kgRank <= total / 2 ? "中ほど" : "中ほどからやや高め") + "の位置です。",
      "kg単価" + fmtYen(it.kg) + "円/kgは掲載商品だと" + (kgRank <= total / 2 ? "中ほど" : "やや高め") + "。なので、決め手は単価より容量や規格のほうになります。"
    ], idx + 4));
  }

  // 第2文：同じセットの容量違いとの単価差があればそれ、なければ容量と用途の目安
  var sameName = items.filter(function (u) { return u.name === it.name; });
  var cText = null;
  if (sameName.length > 1) {
    var smallest = sameName.reduce(function (a, b) { return a.weight <= b.weight ? a : b; });
    var biggest = sameName.reduce(function (a, b) { return a.weight >= b.weight ? a : b; });
    if (smallest !== it && it.kg < smallest.kg) {
      cText = pickVar([
        "同じセットの" + fmtWeight(smallest.weight) + "と比べて、kg単価は" + fmtYen(smallest.kg - it.kg) + "円安いです。量を増やすほど割安になるつくりですね。",
        fmtWeight(smallest.weight) + "のセットとはkg単価で" + fmtYen(smallest.kg - it.kg) + "円の差。まとめて買えば、そのぶん単価は下がります。"
      ], idx + 5);
    } else if (biggest !== it && biggest.kg < it.kg) {
      cText = pickVar([
        "同じセットに大きい" + fmtWeight(biggest.weight) + "もあります。そっちはkg単価が" + fmtYen(it.kg - biggest.kg) + "円安いので、量が要るなら一度見比べてみてください。",
        "同じセットの" + fmtWeight(biggest.weight) + "にすると、kg単価は" + fmtYen(it.kg - biggest.kg) + "円下がります。量を持て余さないなら、単価では大きいほうが得です。"
      ], idx + 5);
    }
  }
  var svPart = (it.net ? "正味" + it.net + "gで" : "容量" + fmtWeight(it.weight) + "で") + sv.text + "が目安、";
  var bTail;
  if (it.weight >= 6) bTail = ["掲載商品の中でも最大級の量です。大人数の集まりや贈答で、まとめて用意するときの容量ですね。", "これはもう、人が大勢集まる日や、贈答で数をそろえたいときの量です。", "大人数の席でも贈答でも、一度でまとめて用意できます。"];
  else if (it.weight >= 3) bTail = ["家族で鍋を囲む日にちょうど合わせやすい量です。", "家族単位の食卓なら使いやすい量です。", "家族の食事で主役に据えるなら、これくらいあると扱いやすいです。"];
  else if (it.weight >= 2) bTail = ["自宅用にも贈答にも寄せられる、中くらいの量です。", "少人数の家族から贈答まで、わりと幅広く回せる容量です。", "自宅でも贈り物でも使える、ちょうど真ん中あたりの量です。"];
  else if (it.weight >= 1) bTail = ["少人数の食卓ならこれで合います。", "まず量の感覚をつかみたいなら、扱いやすい容量です。", "少人数で量を確かめるには、これで十分です。"];
  else bTail = ["掲載商品ではいちばん小さいです。少人数で試すための量ですね。", "掲載商品で最小。まず少しだけ試したいときの選択肢になります。", "少量から確かめたい人向けの量です。"];
  var bText = svPart + pickVar(bTail, profCount(function (u) { return u.weight + "|" + (u.net || 0); }));
  sentences.push(cText || bText);

  // 第3文：net表記・形態・送料・（第2文で使わなかった容量文）からプロファイルで回す
  var thirds = [];
  var dSeed = idx + 7 + profCount(function (u) { return u.net ? "net" : "gross"; });
  if (it.net) thirds.push(pickVar([
    "正味（net）" + it.net + "gの表記あり。届く身の量は、注文前にちゃんと把握できます。",
    "net" + it.net + "gは氷（グレーズ）を除いた量です。kg単価も、この正味で割って出しています。",
    "正味（net）" + it.net + "gが明記されているので、総重量表示の商品と比べるときも、こっちは正味の数字で考えられます。"
  ], dSeed));
  else thirds.push(pickVar([
    "net表記はなく、殻や氷込みの総重量表示です。kg単価は総重量で割った数字として見てください。",
    "総重量表示なので、殻の割合しだいで食べられる量は変わります。単価はあくまで目安ですね。",
    "表示は氷（グレーズ）と殻を含めた総重量です。実際に食べられる量は、形態によって変わってきます。"
  ], dSeed));
  var formKey = it.name.indexOf("棒肉ポーション") >= 0 ? "bou" :
    it.name.indexOf("半むき身") >= 0 ? "han" :
    it.name.indexOf("むき身ポーション") >= 0 ? "muki-p" :
    it.name.indexOf("むき身") >= 0 ? "muki" : null;
  var FORM_COMMENTS = {
    "bou": ["棒肉ポーションで殻は外してあります。鍋にそのまま入れられるので、手間はかかりません。",
            "殻のない棒肉ポーション。解凍したら、すぐ調理に回せます。"],
    "han": ["半むき身で、殻の一部は外してあります。姿のままの商品より下ごしらえは楽です。",
            "殻の一部を外した半むき身なので、食べる前の手間は、姿のまま届く商品より少なめで済みます。",
            "半むき身です。殻をむく手間は、そのぶん減ります。"],
    "muki-p": ["殻を外したむき身ポーションです。解凍して、そのまま使えます。",
               "殻のないむき身ポーションなので、使う分だけ取り出せるのが便利です。"],
    "muki": ["殻を外したむき身。食べるまでに手間はかかりません。",
             "むき身なので、盛り付けまではすぐです。"]
  };
  if (formKey) thirds.push(pickVar(FORM_COMMENTS[formKey], profCount(function (u) {
    return u.name.indexOf("棒肉ポーション") >= 0 ? "bou" : u.name.indexOf("半むき身") >= 0 ? "han" :
      u.name.indexOf("むき身ポーション") >= 0 ? "muki-p" : u.name.indexOf("むき身") >= 0 ? "muki" : null;
  })));
  var shipSeed = profCount(function (u) { return u.ship; });
  if (it.ship === "free") thirds.push(pickVar([
    "価格が送料無料の条件（8,000円以上）に届いています。送料を足さずに、総額がそのまま読めます。",
    "8,000円以上で送料無料。この価格なら、その条件はちゃんと満たしています。",
    "8,000円以上の送料無料に入る価格です。送料の計算は要りません。"
  ], shipSeed));
  else if (it.ship === "included") thirds.push(pickVar([
    "送料込みの価格です。別に送料を足す必要はありません。",
    "送料込みなので、表示価格がそのまま支払う額です。"
  ], shipSeed));
  if (cText) thirds.push(bText);
  sentences.push(thirds[Math.abs(idx) % thirds.length]);

  return sentences.join("");
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { filterItems: filterItems, sortItems: sortItems, generatePoints: generatePoints, generateComment: generateComment };
}
(function () {
  if (typeof document === "undefined") return;
  var grid = document.getElementById("product-grid");
  if (!grid) return;
  var tiles = Array.prototype.slice.call(grid.querySelectorAll(".tile"));
  var data = tiles.map(function (el) {
    var nameEl = el.querySelector(".tile-name");
    return {
      el: el,
      name: nameEl ? nameEl.textContent.trim() : "",
      store: el.getAttribute("data-store"),
      type: el.getAttribute("data-type"),
      price: parseInt(el.getAttribute("data-price"), 10) || 0,
      kg: parseInt(el.getAttribute("data-kg"), 10) || 0,
      weight: parseFloat(el.getAttribute("data-weight")) || 0,
      net: parseInt(el.getAttribute("data-net"), 10) || null,
      ship: el.getAttribute("data-ship") || null
    };
  });
  // ポイントを自動生成して各タイルへ差し込む（購入ボタンの上）
  data.forEach(function (it, i) {
    var points = generatePoints(data, i);
    if (!points.length) return;
    var box = document.createElement("div");
    box.className = "tile-points";
    var head = document.createElement("p");
    head.className = "points-head";
    head.textContent = "ポイント";
    box.appendChild(head);
    var ul = document.createElement("ul");
    points.forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      ul.appendChild(li);
    });
    box.appendChild(ul);
    var body = it.el.querySelector(".tile-body");
    var buy = it.el.querySelector(".tile-buy");
    if (body && buy) body.insertBefore(box, buy);
    else if (body) body.appendChild(box);
  });
  // 編集部コメントを自動生成して各タイルへ差し込む（ポイントの下、購入ボタンの上）
  data.forEach(function (it, i) {
    var comment = generateComment(data, i);
    if (!comment) return;
    var box = document.createElement("div");
    box.className = "tile-comment";
    var head = document.createElement("p");
    head.className = "comment-head";
    head.textContent = "編集部コメント";
    box.appendChild(head);
    var p = document.createElement("p");
    p.className = "comment-body";
    p.textContent = comment;
    box.appendChild(p);
    var body = it.el.querySelector(".tile-body");
    var buy = it.el.querySelector(".tile-buy");
    if (body && buy) body.insertBefore(box, buy);
    else if (body) body.appendChild(box);
  });
  var state = { store: "all", type: "all", sort: "default" };
  var countEl = document.getElementById("shop-count");

  function apply() {
    var visible = filterItems(data, state.store, state.type);
    var ordered = sortItems(visible, state.sort);
    // 並び替えは DOM の順序を組み替え、非該当は非表示にする
    ordered.forEach(function (it) { grid.appendChild(it.el); });
    data.forEach(function (it) {
      it.el.style.display = visible.indexOf(it) >= 0 ? "" : "none";
    });
    if (countEl) countEl.textContent = "全" + data.length + "商品中 " + visible.length + "商品を表示";
  }

  function bindGroup(id, key) {
    var box = document.getElementById(id);
    if (!box) return;
    box.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-val]");
      if (!btn) return;
      state[key] = btn.getAttribute("data-val");
      box.querySelectorAll("button[data-val]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      apply();
    });
  }
  bindGroup("filter-store", "store");
  bindGroup("filter-type", "type");
  var sortSel = document.getElementById("sort-sel");
  if (sortSel) {
    sortSel.addEventListener("change", function () {
      state.sort = sortSel.value;
      apply();
    });
  }
  apply();
})();
