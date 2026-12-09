// 贈答の予算別導線（#1930）
// 予算帯の商品は /column/oseibo/ の検証済み価格例（かに本舗、2026-10-25確認）のみ。
// 量の基準はトップの計算ツールと同じ：むき身 1人300〜400g（中央350g）、姿・肩脚 1人500g前後。
// 贈答は合計を0.5kg単位に切り上げ（calc.js と同じ考え方）。
var GIFT_PRODUCTS = [
  {band: "b1", name: "特大7L〜5L 生ずわい半むき身満足セット", capacity: "1kg", price: 8800},
  {band: "b1", name: "超特大10L〜8L 生ずわい半むき身満足セット", capacity: "1kg", price: 9900},
  {band: "b1", name: "プレミアム10L 生ずわい半むき身満足セット", capacity: "1kg", price: 11900},
  {band: "b2", name: "3L〜2L 生ずわい半むき身満足セット", capacity: "4kg", price: 19800},
  {band: "b2", name: "超特大10L〜8L 生ずわい半むき身満足セット", capacity: "3kg", price: 19800},
  {band: "b3", name: "プレミアム10L 生ずわい半むき身満足セット", capacity: "6kg", price: 39800}
];
function computeGift(people, form, band) {
  var per = form === "kata" ? 500 : 350;
  var low = form === "kata" ? people * 0.5 : people * 0.3;
  var high = form === "kata" ? people * 0.5 : people * 0.4;
  var kg = Math.ceil((people * per / 1000) * 2) / 2;
  var items = GIFT_PRODUCTS.filter(function (p) { return p.band === band; });
  return { kgLow: low, kgHigh: high, kg: kg, items: items };
}
if (typeof module !== "undefined" && module.exports) module.exports = { computeGift: computeGift, GIFT_PRODUCTS: GIFT_PRODUCTS };
(function () {
  var formEl = typeof document !== "undefined" && document.getElementById("gift-flow");
  if (!formEl) return;
  function render() {
    var people = parseInt(document.getElementById("g-people").value, 10) || 2;
    var form = document.getElementById("g-form").value;
    var band = document.getElementById("g-budget").value;
    var r = computeGift(people, form, band);
    document.getElementById("g-kg").textContent = r.kgLow.toFixed(1) + "〜" + r.kgHigh.toFixed(1) + " kg（0.5kg単位に切り上げると " + r.kg.toFixed(1) + " kg）";
    var maxCap = 0;
    var html = r.items.map(function (p) {
      var cap = parseFloat(p.capacity);
      if (cap > maxCap) maxCap = cap;
      return "<tr><td>" + p.name + "</td><td>" + p.capacity + "</td><td>" + p.price.toLocaleString("ja-JP") + "円</td></tr>";
    }).join("");
    document.getElementById("g-list").innerHTML = html;
    document.getElementById("g-note").textContent = maxCap < r.kg
      ? "目安の量 " + r.kg.toFixed(1) + " kg に対して、この予算帯の商品1点では足りない場合があります。複数点の組み合わせか、上の予算帯もご覧ください。"
      : "目安の量 " + r.kg.toFixed(1) + " kg に対して、上の商品1点で足りる目安です。価格はかに本舗・2026-10-25確認のものです。";
  }
  ["g-people", "g-form", "g-budget"].forEach(function (id) {
    document.getElementById(id).addEventListener("change", render);
  });
  render();
})();
