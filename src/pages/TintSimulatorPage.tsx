import DirectionIcon from '../components/ui/DirectionIcon';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import ToolShell, { ShareSelection } from '../components/simulators/ToolShell';
import TintCar from '../components/simulators/TintCar';
import { windows, toneLabel, readTint, transmission, format, type WindowId, type Tone } from '../components/simulators/model';
import { toggleWindow, applyTone, toneFromDarkness, darknessFromTone } from '../components/simulators/tintSelection';
import '../components/simulators/tint-controls.css';

export default function TintSimulatorPage() {
  const [params, setParams] = useSearchParams();
  const state = readTint(params);
  const [selected, setSelected] = useState<WindowId[]>(['on', 'arka']);
  const [original, setOriginal] = useState(false);
  const [night, setNight] = useState(false);
  const first = selected[0];
  const tone = first ? state.tones[first] : 'yok';
  const mixed = selected.some(id => state.tones[id] !== tone);
  const names = windows.filter(w => selected.includes(w.id)).map(w => w.label).join(', ');
  function toggle(id: WindowId) { setSelected(previous => toggleWindow(previous, id)); }
  function setTone(value: Tone) {
    setOriginal(false);
    setParams(previous => applyTone(previous, selected, value), { replace: true, preventScrollReset: true });
  }
  const quote = new URLSearchParams(params); quote.set('hizmet', 'cam-filmi'); quote.set('simulator', 'cam-filmi');
  const calc = new URLSearchParams({ cam: String(state.glass), filmvlt: String(tone === 'yok' ? 100 : Number(tone.slice(1))) });

  return <ToolShell title="Cam filmi simülatörü" intro="Bir veya birden fazla cam grubu seçin. Koyuluk barını hareket ettirerek seçtiğiniz camları birlikte ayarlayın.">
    <div className="cz-workspace cz-tint-workspace">
      <div className={'cz-stage ' + (night ? 'cz-night' : '')}>
        <div className="cz-toolbar">
          <button type="button" onClick={() => setOriginal(!original)} aria-pressed={original}>{original ? 'Seçilen tonları göster' : 'Kaynak fotoğrafla karşılaştır'} ⇄</button>
          <button type="button" onClick={() => setNight(!night)} aria-pressed={night}>{night ? 'Gündüze geç' : 'Gece ortamını göster'}</button>
        </div>
        <TintCar values={state.tones} glass={state.glass} selected={selected} onSelect={toggle} original={original} night={night}/>
        <p className="cz-caption">Turuncu çerçeveli camlar birlikte düzenlenir. Fotoğraftaki camlar zaten koyudur; “Ek ton yok” kaynak fotoğrafı korur. Görünüm temsilîdir.</p>
      </div>
      <aside className="cz-controls cz-tint-controls" tabIndex={0} aria-label="Cam seçimi ve koyuluk ayarları; küçük ekranlarda bu panelin içinde kaydırabilirsiniz">
        <p className="cz-kicker">1 / CAMLARI SEÇİN</p><h2>Birlikte seçin, birlikte ayarlayın.</h2>
        <p>Camın üzerine tekrar dokunarak seçimden çıkarabilirsiniz. Seçimden çıkarmak mevcut tonunu silmez.</p>
        <div className="cz-window-tabs" role="group" aria-label="Birlikte düzenlenecek cam grupları">
          {windows.map(w => <button type="button" key={w.id} aria-pressed={selected.includes(w.id)} onClick={() => toggle(w.id)}><span className="cz-tint-check" aria-hidden="true">{selected.includes(w.id) ? '✓' : '+'}</span><span>{w.label}<small>{toneLabel(state.tones[w.id])}</small></span></button>)}
        </div>
        <div className="cz-tint-shortcuts"><button type="button" onClick={() => setSelected(windows.map(w => w.id))}>Tümünü seç</button><button type="button" onClick={() => setSelected([])}>Seçimi temizle</button></div>
        <div className="cz-tint-range">
          <p className="cz-kicker">2 / KOYULUĞU AYARLAYIN</p>
          <label htmlFor="cz-tint-darkness">Ek koyuluk <strong>{!first ? 'Cam seçin' : mixed ? 'Farklı tonlar' : '%' + darknessFromTone(tone)}</strong></label>
          <input id="cz-tint-darkness" type="range" min="0" max="95" step="1" value={darknessFromTone(tone)} disabled={!first} aria-describedby="cz-tint-range-help" aria-valuetext={mixed ? 'Seçili camlarda farklı tonlar var; değişiklik hepsine uygulanır' : 'Ek koyuluk yüzde ' + darknessFromTone(tone)} onChange={e => setTone(toneFromDarkness(Number(e.target.value)))}/>
          <div className="cz-tint-range-ends"><span>Ek ton yok</span><span>Daha koyu <DirectionIcon direction="right"/></span></div>
          <p id="cz-tint-range-help">{!first ? 'Barı kullanmak için en az bir cam grubu seçin.' : mixed ? 'Seçili camlarda farklı tonlar var. Barı hareket ettirdiğinizde hepsine aynı ton uygulanır.' : 'Bar yalnızca seçili camları değiştirir; sağa gittikçe koyuluk artar.'}</p>
          <p className="cz-tint-selection" role="status">{first ? selected.length + ' grup seçili: ' + names : 'Cam seçilmedi.'}</p>
          <button className="cz-secondary" type="button" disabled={!first} onClick={() => setTone('yok')}>Seçili camların ek tonunu kaldır</button>
        </div>
        <details className="cz-tint-calculation"><summary>Teknik hesap: fabrika camı varsayımı</summary>
          <label className="cz-field">Cam geçirgenliği: %{format(state.glass)}<input type="range" min="0" max="100" value={state.glass} onChange={e => { const value = e.target.value; setParams(previous => { const next = new URLSearchParams(previous); next.set('cam', value); return next; }, { replace: true, preventScrollReset: true }); }}/></label>
          <p>Bu ayar aşağıdaki hesapları değiştirir. Görseli koyulaştırmak için yukarıdaki ek koyuluk barını kullanın. %80 bir örnek varsayımdır.</p>
        </details>
        <dl className="cz-metrics">{windows.map(w => <div key={w.id}><dt>{w.label} · tahmini toplam VLT</dt><dd>%{format(transmission(state.glass, state.tones[w.id] === 'yok' ? 100 : Number(state.tones[w.id].slice(1))))}</dd></div>)}</dl>
        <Link className="button-primary" to={'/teklif?' + quote}>Bu seçim için teklif al <DirectionIcon direction="right"/></Link>
        {first && !mixed && <Link to={'/araclar/cam-filmi-gecirgenlik-hesaplayici?' + calc}>Seçili tonun hesabını incele <DirectionIcon direction="right"/></Link>}
        <ShareSelection/>
      </aside>
    </div>
    <div className="cz-info"><h2>Ton seçimi, ürün seçiminin ilk adımıdır.</h2><p>Ek koyuluk görsel bir tercihtir; teknik film VLT değeri barın ters yönünde değişir. Kaynak fotoğrafın gerçek geçirgenliği bilinmez. Ön ve arka cam bu açıdan görünmez; seçimleri teklif mesajına eklenir. Ürün belgesi ve araç üzerinde numuneyle karar verin.</p><Link to="/rehber/cam-filmi-simulatoru-nasil-kullanilir">Simülatör kullanım rehberi <DirectionIcon direction="right"/></Link></div>
  </ToolShell>;
}
