import { useState } from 'react';
import { toneLabel, type WindowId, type Tone } from './model';
import { tintOpacity } from './tintSelection';
import { sideArtwork } from './vehicleArtwork';

type Props = { values: Record<WindowId, Tone>; glass: number; selected: WindowId[]; onSelect: (id: WindowId) => void; original: boolean; night: boolean };

export default function TintCar({ values, selected, onSelect, original, night }: Props) {
  const [failed, setFailed] = useState(false);
  const visible = [{ id: 'on' as const, label: 'Ön yan camlar', path: sideArtwork.frontSide },
    { id: 'arka' as const, label: 'Arka yan camlar', path: sideArtwork.rearSide }];
  return <div className={'cz-photo-preview' + (night ? ' is-night' : '')}>
    {failed ? <p role="status">Araç fotoğrafı yüklenemedi. Cam seçimlerini aşağıdaki kontrollerden yapabilirsiniz.</p> :
      <svg className="cz-tint-car cz-photo-car" viewBox="0 0 1600 893" role="group" aria-label="Yandan araç fotoğrafında ön ve arka yan camları seçin">
        <image href={sideArtwork.image} width="1600" height="893" onError={() => setFailed(true)} />
        {visible.map(window => {
          const tone = values[window.id];
          // Source photo is already dark: overlays illustrate relative tint only; no fake untinted reconstruction.
          const opacity = tintOpacity(tone, original);
          return <g key={window.id} className="cz-window" role="button" tabIndex={0} aria-label={window.label + ', ' + toneLabel(tone)} aria-pressed={selected.includes(window.id)}
            onClick={() => onSelect(window.id)} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(window.id); } }}>
            <path d={window.path} fill="#02060b" fillOpacity={opacity} stroke={selected.includes(window.id) ? '#ffae32' : 'transparent'} strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </g>;
        })}
      </svg>}
    <div className="cz-hidden-glass" aria-label="Bu açıdan görünmeyen cam seçimleri">
      {([{ id: 'oncam', label: 'Ön cam' }, { id: 'arkacam', label: 'Arka cam' }] as const).map(w =>
        <button key={w.id} type="button" aria-pressed={selected.includes(w.id)} onClick={() => onSelect(w.id)}><strong>{w.label} · {toneLabel(values[w.id])}</strong><span>Bu açıdan görünmez · seçimi düzenle</span></button>)}
    </div>
  </div>;
}
