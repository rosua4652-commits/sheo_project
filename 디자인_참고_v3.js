function buildV3(d,specHTML){
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ch=d.chart;const chart=ch&&ch.rows?`<div class="tw"><table class="t3"><thead><tr>${ch.head.map(h=>`<th>${e(h)}</th>`).join('')}</tr></thead><tbody>${ch.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${e(c)}</td>`:`<th>${e(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
const hero=d.ghost||d.wear[0];
return `<style>
.v3{color:var(--color-ink);padding:4px 0 32px;font-feature-settings:"tnum"}
.v3 img{display:block;width:100%;height:auto}
.v3 .kick{font-size:13px;font-weight:700;color:var(--color-point);margin:0 0 10px}
.v3 h2{font-size:28px;line-height:1.22;font-weight:800;letter-spacing:-.045em;margin:0}
.v3 .lead{font-size:16px;line-height:1.75;color:var(--color-ink-2);margin:14px 0 0}
.v3 .pts{list-style:none;padding:0;margin:22px 0 0;display:flex;flex-wrap:wrap;gap:8px}
.v3 .pts li{font-size:13px;font-weight:600;border:1px solid var(--color-line);padding:7px 12px;border-radius:999px;background:#fff}
.v3 .hero{margin:28px -16px 0;background:#f4f4f2}
.v3 .hero img{aspect-ratio:4/5;object-fit:contain;mix-blend-mode:multiply}
.v3 section{margin-top:60px}
.v3 h3{font-size:21px;font-weight:800;letter-spacing:-.04em;margin:0 0 6px}
.v3 .sub{font-size:14px;color:var(--color-mute);margin:0 0 18px;line-height:1.6}
.v3 .wear{display:grid;grid-template-columns:1fr 1fr;gap:6px}.v3 .wear img:only-child{grid-column:1/-1}
.v3 .wear img{aspect-ratio:4/5;object-fit:cover;object-position:center top;background:#fff}
.v3 .wear img:first-child{grid-column:1/-1}
.v3 .wl{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;font-size:12px;color:var(--color-mute)}
.v3 .det{display:grid;gap:28px}
.v3 .det figure{margin:0}
.v3 .det img{aspect-ratio:1/1;object-fit:cover;background:#eee}
.v3 .det figcaption{padding:14px 2px 0}
.v3 .det b{display:flex;align-items:center;gap:10px;font-size:17px;letter-spacing:-.03em}
.v3 .det b i{font-style:normal;font-size:12px;font-weight:800;color:#fff;background:var(--color-ink);width:22px;height:22px;border-radius:50%;display:inline-grid;place-items:center}
.v3 .det p{margin:6px 0 0 32px;font-size:14px;line-height:1.65;color:var(--color-ink-2)}
.v3 .cols{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:8px}.v3 .cols figure{margin:0}.v3 .cols img{aspect-ratio:4/5;object-fit:contain;background:#fff;border:1px solid var(--color-line)}.v3 .cols figcaption{font-size:14px;font-weight:700;padding:10px 2px 0}
.v3 .spec{border-top:1.5px solid var(--color-ink)}
.v3 .tw{overflow-x:auto}
.v3 .t3{width:100%;border-collapse:collapse;font-size:14px;text-align:center;min-width:320px}
.v3 .t3 th,.v3 .t3 td{padding:12px 4px;border-bottom:1px solid var(--color-line)}
.v3 .t3 thead th{font-size:12px;color:var(--color-mute);font-weight:600;border-bottom:1.5px solid var(--color-ink)}
.v3 .t3 tbody th{font-weight:800}
.v3 .note{font-size:12px;color:var(--color-mute);margin-top:10px;line-height:1.6}
.v3 .care{font-size:14px;line-height:1.75;color:var(--color-ink-2);background:#f6f6f4;padding:16px 18px}
@media (min-width:1024px){
 .v3 .top{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
 .v3 h2{font-size:38px}.v3 .lead{font-size:17px}
 .v3 .hero{margin:0}
 .v3 section{margin-top:88px}
 .v3 h3{font-size:24px}
 .v3 .wear{grid-template-columns:1.25fr 1fr 1fr;gap:10px}
 .v3 .wear img:first-child{grid-column:auto}
 .v3 .wl{display:none}
 .v3 .cols{grid-template-columns:repeat(4,1fr);gap:12px}
 .v3 .det{gap:56px}
 .v3 .det figure{display:grid;grid-template-columns:1.1fr 1fr;gap:48px;align-items:center}
 .v3 .det figure:nth-child(even) img{order:2}
 .v3 .det figcaption{padding:0}
 .v3 .det b{font-size:22px}.v3 .det p{font-size:16px;margin-left:32px}
}
</style>
<div class="v3">
 <div class="top">
  <div><p class="kick">SHEO ${e(d.cat||'')}</p><h2>${e(d.name)}</h2><p class="lead">${e(d.lead)}</p>
  ${d.details.length?`<ul class="pts">${d.details.map(x=>`<li>${e(x.name)}</li>`).join('')}</ul>`:''}</div>
  <div class="hero"><img src="${hero}" alt="${e(d.name)}"></div>
 </div>
 ${d.wear.length?`<section><h3>입은 모습</h3><p class="sub">${d.wear.length>2?'앞, 옆, 뒤에서 본 모습이에요.':'입었을 때 모습이에요.'}</p>
  <div class="wear">${d.wear.map(u=>`<img src="${u}" alt="${e(d.name)} 착용">`).join('')}</div></section>`:''}
 ${d.colors&&d.colors.length>1?`<section><h3>색상</h3><p class="sub">${d.colors.length}가지 색이 있어요.</p><div class="cols" style="--n:${Math.min(d.colors.length,3)}">${d.colors.map(c=>`<figure><img src="${c.img}" alt="${e(d.name)} ${e(c.name)}"><figcaption>${e(c.name)}</figcaption></figure>`).join('')}</div></section>`:''}
 ${d.details.length?`<section><h3>디테일</h3><p class="sub">가까이에서 본 모습이에요.</p><div class="det">${d.details.map((x,i)=>`<figure><img src="${x.img}" alt="${e(x.name)}"><figcaption><b><i>${i+1}</i>${e(x.name)}</b><p>${e(x.text)}</p></figcaption></figure>`).join('')}</div></section>`:''}
 <section><h3>소재·정보</h3><div class="spec">${specHTML||''}</div></section>
 ${chart?`<section><h3>사이즈</h3><p class="sub">바닥에 펼쳐 잰 단면 길이(cm)예요. 재는 방법에 따라 1~3cm 차이가 날 수 있어요.</p>${chart}</section>`:''}
 <section><h3>세탁·관리</h3><p class="care">${e(d.care)}</p></section>
</div>`}
module.exports={buildV3};
