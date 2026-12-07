/* 選び方診断（5問・#2063）＋比較（#1911）。データはメーカー公表値のみ（確認日：2026-11-18）。未確認は「公表なし」。診断結果は公表価格の安い順で上位5件まで表示。 */
const MODELS = [{"id": "r01", "maker": "池田屋", "makerSlug": "ikedaya", "model": "No.51 防水クラリーノ ベーシック シンプルステッチ", "price": 59000, "priceText": "59,000円", "weightMin": null, "weightMax": null, "weightText": "公表なし", "material": "防水クラリーノ（人工皮革）", "materialCat": "クラリーノ", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.pikachan.com/"}, {"id": "r02", "maker": "中村鞄製作所", "makerSlug": "nakamura", "model": "ベルエース", "price": 61600, "priceText": "61,600円", "weightMin": 1160, "weightMax": 1160, "weightText": "約1,160g", "material": "ベルエース（オリジナル人工皮革）", "materialCat": "人工皮革", "a4": true, "a4Text": "A4フラット対応", "source": "https://nakamura-kaban.net/"}, {"id": "r03", "maker": "フィットちゃん（株式会社ハシモト）", "makerSlug": "fitchan", "model": "ベーシック超軽量", "price": 62700, "priceText": "62,700円 通常価格（早割価格は含まない）", "weightMin": 880, "weightMax": 880, "weightText": "880g前後", "material": "クラリーノ（人工皮革）", "materialCat": "クラリーノ", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.fit-chan.com/"}, {"id": "r04", "maker": "セイバン（天使のはね）", "makerSlug": "seiban", "model": "モデルロイヤル クラシック", "price": 64900, "priceText": "64,900円", "weightMin": 1230, "weightMax": 1230, "weightText": "1,230g", "material": "アンジュエールグロス（人工皮革）", "materialCat": "人工皮革", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.seiban.co.jp/"}, {"id": "r05", "maker": "セイバン（天使のはね）", "makerSlug": "seiban", "model": "スゴ軽 エアー", "price": 64900, "priceText": "64,900円", "weightMin": 990, "weightMax": 990, "weightText": "約990g", "material": "公表なし", "materialCat": "公表なし", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.seiban.co.jp/"}, {"id": "r06", "maker": "セイバン（天使のはね）", "makerSlug": "seiban", "model": "モデルロイヤル ナチュール", "price": 70400, "priceText": "70,400円", "weightMin": 1250, "weightMax": 1250, "weightText": "1,250g", "material": "アンジュエールグロス（人工皮革）", "materialCat": "人工皮革", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.seiban.co.jp/"}, {"id": "r07", "maker": "中村鞄製作所", "makerSlug": "nakamura", "model": "牛革ボルサ", "price": 73700, "priceText": "73,700円", "weightMin": 1260, "weightMax": 1260, "weightText": "約1,260g", "material": "牛革", "materialCat": "牛革", "a4": true, "a4Text": "A4フラット対応", "source": "https://nakamura-kaban.net/"}, {"id": "r08", "maker": "土屋鞄製造所", "makerSlug": "tsuchiya", "model": "オリジナルモデル クラリーノ®・エフ", "price": 75000, "priceText": "75,000円", "weightMin": 1130, "weightMax": 1130, "weightText": "1,130g前後", "material": "クラリーノ®・エフ（人工皮革）", "materialCat": "クラリーノ", "a4": true, "a4Text": "A4フラット対応", "source": "https://tsuchiya-randoseru.jp/"}, {"id": "r09", "maker": "鞄工房山本", "makerSlug": "yamamoto", "model": "ブラウニー・ノイ", "price": 75900, "priceText": "75,900円", "weightMin": 1280, "weightMax": 1280, "weightText": "1,180〜1,280g前後（人工皮革モデルの公表範囲）", "material": "人工皮革", "materialCat": "人工皮革", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.kabankobo.com/"}, {"id": "r10", "maker": "池田屋", "makerSlug": "ikedaya", "model": "No.05 防水牛革プレミアム カラーステッチ", "price": 77000, "priceText": "77,000円", "weightMin": 1300, "weightMax": 1300, "weightText": "約1,300g", "material": "イタリア製防水牛革", "materialCat": "牛革", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.pikachan.com/"}, {"id": "r11", "maker": "フィットちゃん（株式会社ハシモト）", "makerSlug": "fitchan", "model": "フロル／安ピカッ／楽ッション", "price": 78980, "priceText": "78,980円", "weightMin": 1250, "weightMax": 1250, "weightText": "1,250g前後", "material": "クラリーノ（人工皮革）", "materialCat": "クラリーノ", "a4": true, "a4Text": "A4フラット対応", "source": "https://shop.fit-chan.com/shop/g/gFIT-265AZR-319/"}, {"id": "r12", "maker": "生田鞄", "makerSlug": "ikuta", "model": "RANDSEL MADE ORDER Basic", "price": 79200, "priceText": "79,200円 オーダーメイド定額制（組み合わせで価格不変）", "weightMin": 1320, "weightMax": 1320, "weightText": "1,320g", "material": "本革（牛革）", "materialCat": "牛革", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.randsel.jp/ikutarandsel_catalog2027_vertical.pdf"}, {"id": "r13", "maker": "土屋鞄製造所", "makerSlug": "tsuchiya", "model": "オリジナルモデル 牛革", "price": 85000, "priceText": "85,000円", "weightMin": 1340, "weightMax": 1340, "weightText": "1,340g前後", "material": "牛革", "materialCat": "牛革", "a4": true, "a4Text": "A4フラット対応", "source": "https://tsuchiya-randoseru.jp/"}, {"id": "r14", "maker": "土屋鞄製造所", "makerSlug": "tsuchiya", "model": "RECO プラス（牛革ハイブリッド）", "price": 89000, "priceText": "89,000円", "weightMin": 1290, "weightMax": 1290, "weightText": "1,290g前後", "material": "牛革ハイブリッド", "materialCat": "牛革", "a4": true, "a4Text": "A4フラット対応", "source": "https://tsuchiya-randoseru.jp/"}, {"id": "r15", "maker": "生田鞄", "makerSlug": "ikuta", "model": "RANDSEL MADE ORDER Classic", "price": 89100, "priceText": "89,100円 オーダーメイド定額制（組み合わせで価格不変）", "weightMin": 1320, "weightMax": 1320, "weightText": "1,320g", "material": "本革（牛革）", "materialCat": "牛革", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.randsel.jp/ikutarandsel_catalog2027_vertical.pdf"}, {"id": "r16", "maker": "鞄工房山本", "makerSlug": "yamamoto", "model": "ニュー・アンティーク", "price": 89900, "priceText": "89,900円", "weightMin": 1380, "weightMax": 1380, "weightText": "1,360〜1,380g前後（牛革モデルの公表範囲）", "material": "牛革", "materialCat": "牛革", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.kabankobo.com/"}, {"id": "r17", "maker": "中村鞄製作所", "makerSlug": "nakamura", "model": "コードバン", "price": 99000, "priceText": "99,000円", "weightMin": 1360, "weightMax": 1360, "weightText": "約1,360g", "material": "コードバン（馬革）", "materialCat": "コードバン", "a4": true, "a4Text": "A4フラット対応", "source": "https://nakamura-kaban.net/"}, {"id": "r18", "maker": "池田屋", "makerSlug": "ikedaya", "model": "No.00 防水コードバン", "price": 120000, "priceText": "120,000円", "weightMin": 1400, "weightMax": 1400, "weightText": "約1,400g", "material": "防水コードバン（馬革）", "materialCat": "コードバン", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.pikachan.com/"}, {"id": "r19", "maker": "鞄工房山本", "makerSlug": "yamamoto", "model": "コードバン・アンティーク", "price": 139900, "priceText": "139,900円 価格は仕様により139,900円〜149,900円", "weightMin": 1540, "weightMax": 1540, "weightText": "1,480〜1,540g前後（コードバンモデルの公表範囲）", "material": "コードバン（馬革）", "materialCat": "コードバン", "a4": true, "a4Text": "A4フラット対応", "source": "https://www.kabankobo.com/"}];

const selected = new Set();
function yen(n){ return n.toLocaleString('ja-JP') + '円'; }
function modelById(id){ return MODELS.find(function(m){ return m.id === id; }); }
function fmtWeight(m){ return m.weightText; }
function finderFilter(){
  var budget = document.getElementById('f-budget').value;
  var weight = document.getElementById('f-weight').value;
  var mat = document.getElementById('f-material').value;
  var a4only = document.getElementById('f-a4').checked;
  var makerEl = document.getElementById('f-maker');
  var maker = makerEl ? makerEl.value : '';
  return MODELS.filter(function(m){
    if (budget && m.price > parseInt(budget, 10)) return false;
    if (weight) {
      if (m.weightMax === null) return false; /* 重さ公表なしは断定できないため対象外 */
      if (m.weightMax > parseInt(weight, 10)) return false;
    }
    if (mat && m.materialCat !== mat) return false;
    if (a4only && !m.a4) return false;
    if (maker && m.makerSlug !== maker) return false;
    return true;
  });
}
function renderFinder(){
  var box = document.getElementById('finder-results');
  if (!box) return;
  var list = finderFilter();
  var count = document.getElementById('finder-count');
  if (count) count.textContent = '診断結果：該当 ' + list.length + '件 / 全19モデル（確認日：2026-11-18）' + (list.length > 5 ? '（公表価格の安い順で上位5件を表示しています。全件は条件別ページと価格の安い順ページで確認できます）' : '');
  if (!list.length) {
    box.innerHTML = '<p>条件に合うモデルが見つかりませんでした。条件を変更してください。予算・重さの上限を緩めるか、素材・メーカーの指定を外すと見られるモデルが広がります。重さ・素材が「公表なし」のモデルは、その条件を指定した絞り込みには含まれません。</p>';
    return;
  }
  list = list.slice(0, 5);
  var h = '<table class="compare"><thead><tr><th>メーカー</th><th>モデル</th><th>公表価格（税込）</th><th>公表重量</th><th>主素材</th><th>A4フラットファイル</th><th>出典</th></tr></thead><tbody>';
  list.forEach(function(m){
    h += '<tr><td data-label="メーカー"><a href="/makers/' + m.makerSlug + '/">' + m.maker + '</a></td>'
      + '<td data-label="モデル">' + m.model + '</td>'
      + '<td data-label="公表価格（税込）" class="price">' + m.priceText + '</td>'
      + '<td data-label="公表重量" class="weight">' + fmtWeight(m) + '</td>'
      + '<td data-label="主素材">' + m.material + '</td>'
      + '<td data-label="A4フラットファイル">' + m.a4Text + '</td>'
      + '<td data-label="出典"><a href="' + m.source + '" rel="nofollow">公式ページ</a></td></tr>';
  });
  var tail = '<p class="note-list">※ 並びは公表価格（税込）の安い順です。価格が「〜」表記のモデルは下限価格で判定しています。重さが範囲表記のモデルは上限値で判定しています。次の行動：総額（税込）を公式で確認する／<a href="/conditions/">条件別ランキングで比べる</a>／公式販売ページで最新価格を確認する。</p>';
  if (list.length < 3) tail = '<p class="note-list">※ 該当は3件未満です。条件を1つ外すと、見られるモデルが広がります。</p>' + tail;
  box.innerHTML = h + '</tbody></table>' + tail;
}
function renderCompare(){
  var panel = document.getElementById('compare-panel');
  if (!panel) return;
  if (!selected.size) {
    panel.innerHTML = '<p>比較するモデルに、表の「比較」欄でチェックを入れてください（最大4件まで）。</p>';
    return;
  }
  var list = Array.from(selected).map(modelById);
  var h = '<p><b>比較中：' + list.length + '件</b>（最大4件） <button type="button" id="compare-clear">選択をクリア</button></p>';
  h += '<table class="compare"><thead><tr><th>項目</th>';
  list.forEach(function(m){ h += '<th>' + m.model + '<br><span style="font-weight:400">' + m.maker + '</span></th>'; });
  h += '</tr></thead><tbody>';
  var rows = [
    ['公表価格（税込）', function(m){ return m.priceText; }],
    ['公表重量', function(m){ return fmtWeight(m); }],
    ['主素材', function(m){ return m.material; }],
    ['A4フラットファイル', function(m){ return m.a4Text; }],
    ['メーカー', function(m){ return '<a href="/makers/' + m.makerSlug + '/">' + m.maker + '</a>'; }],
    ['出典', function(m){ return '<a href="' + m.source + '" rel="nofollow">公式ページ</a>（確認日：2026-11-18）'; }],
  ];
  rows.forEach(function(r){
    h += '<tr><td data-label="項目"><b>' + r[0] + '</b></td>';
    list.forEach(function(m){ h += '<td data-label="' + r[0] + '">' + r[1](m) + '</td>'; });
    h += '</tr>';
  });
  panel.innerHTML = h + '</tbody></table>';
  var btn = document.getElementById('compare-clear');
  if (btn) btn.addEventListener('click', function(){
    selected.clear();
    document.querySelectorAll('.compare-check').forEach(function(c){ c.checked = false; });
    renderCompare();
  });
}
document.addEventListener('DOMContentLoaded', function(){
  ['f-budget','f-weight','f-material','f-a4','f-maker'].forEach(function(id){
    var el = document.getElementById(id);
    if (el) el.addEventListener('change', renderFinder);
  });
  renderFinder();
  document.querySelectorAll('.compare-check').forEach(function(c){
    c.addEventListener('change', function(){
      if (c.checked) {
        if (selected.size >= 4) { c.checked = false; alert('比較は最大4件までです。'); return; }
        selected.add(c.dataset.model);
      } else { selected.delete(c.dataset.model); }
      renderCompare();
    });
  });
  renderCompare();
});
