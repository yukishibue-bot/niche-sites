// アフィリエイトリンク集約ファイル。
// 提携が済んだら、下の空文字を正式なアフィリエイトURLに差し替えるだけで全ボタンに反映されます。
// 手順はサイト直下の AFFILIATE_TODO.md を参照。コードを推測で作らないこと。
window.AFF = {
  // A8 かに本舗（サイトID 058・即時提携・2026-12-04取得）素材ID 002
  // 2026-12-25 停止: A8緊急連絡（プログラム停止・販売サイト障害）により広告配信を停止し空文字化。
  // 空文字の間は下のフォールバック（#）が使われ、広告リンクは配信されない。再開時は渋江さん指示で戻す。
  a8Kanihonpo: "",
  // もしも経由・楽天市場（メディア登録2026-12-04、提携中。メディア自体は審査中）
  rakutenCrab: "https://af.moshimo.com/af/c/click?a_id=5960521&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fsearch.rakuten.co.jp%2Fsearch%2Fmall%2F%25E3%2582%25BA%25E3%2583%25AF%25E3%2582%25A4%25E3%2582%25AC%25E3%2583%258B%2F",
  // もしも経由・楽天市場 海鮮マーケット大倉の商品別リンク（2026-12-04取得）
  rakutenOkura: "https://af.moshimo.com/af/c/click?a_id=5960521&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fkm-okura%2Fok0100%2F"
};
window.AFF_FALLBACK = {
  // アフィリエイトURL未設定時のフォールバック（非アフィリエイトURL）
  a8Kanihonpo: "",
  rakutenCrab: "https://search.rakuten.co.jp/search/mall/%E3%82%BA%E3%83%AF%E3%82%A4%E3%82%AC%E3%83%8B/",
  rakutenOkura: "https://item.rakuten.co.jp/km-okura/ok0100/"
};
(function () {
  var AFF = window.AFF || {};
  var FB = window.AFF_FALLBACK || {};
  var KEYS = { a8: "a8Kanihonpo", rakuten: "rakutenCrab", okura: "rakutenOkura" };
  document.querySelectorAll("[data-aff]").forEach(function (el) {
    var key = KEYS[el.getAttribute("data-aff")] || "rakutenCrab";
    el.setAttribute("href", AFF[key] ? AFF[key] : (FB[key] || "#"));
    el.setAttribute("rel", "sponsored nofollow noopener");
    el.setAttribute("target", "_blank");
  });
})();
