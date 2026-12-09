// カニ量計算ツール
// 基準: むき身 1人 300〜400g(中央値350g) / 姿・肩脚 1人 500g
// 鍋の具の一つ: 上記の約6割 / 贈答: メイン基準で0.5kg単位に切り上げ
function computeKani(people, style, form) {
  var per = form === "kata" ? 500 : 350;
  if (style === "nabe") per = Math.round(per * 0.6);
  var kg = (people * per) / 1000;
  if (style === "gift") kg = Math.ceil(kg * 2) / 2;
  var low = Math.round((kg * 4950) / 100) * 100;
  var high = Math.round((kg * 11900) / 100) * 100;
  return { kg: kg, budgetLow: low, budgetHigh: high };
}
if (typeof module !== "undefined" && module.exports) module.exports = { computeKani: computeKani };
(function () {
  var formEl = typeof document !== "undefined" && document.getElementById("kani-calc");
  if (!formEl) return;
  formEl.addEventListener("submit", function (e) {
    e.preventDefault();
    var people = Math.max(1, Math.min(30, parseInt(document.getElementById("c-people").value, 10) || 1));
    var style = document.getElementById("c-style").value;
    var form = document.getElementById("c-form").value;
    var r = computeKani(people, style, form);
    document.getElementById("r-kg").textContent = r.kg.toFixed(1) + " kg";
    document.getElementById("r-budget").textContent =
      r.budgetLow.toLocaleString("ja-JP") + "〜" + r.budgetHigh.toLocaleString("ja-JP") + " 円";
  });
})();
