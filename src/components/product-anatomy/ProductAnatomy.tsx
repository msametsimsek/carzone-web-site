import DirectionIcon from '../ui/DirectionIcon';
import { publicAsset } from '../../lib/publicAsset';
import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { MotionValue } from 'motion/react';
import type { Layer, ProductMode } from './types';
import { products } from './data.js';
import '../ppf/ppf-package.css';
import './product-anatomy.css';

const modes: ProductMode[] = ['ppf', 'multimedia'];

function LayerArt({ layer }: { layer: Layer }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [layer.image]);
  if (layer.image && !failed) return <img src={publicAsset(layer.image)} alt="" width="480" height="300" loading="lazy" decoding="async" draggable={false} onError={() => setFailed(true)} />;
  return <svg viewBox="0 0 320 190" aria-hidden="true">
    <rect x="8" y="8" width="304" height="174" rx="16" fill={layer.color} fillOpacity={layer.kind === 'film' ? '.55' : '1'} stroke="#ffffff" strokeOpacity=".65" />
    {layer.kind === 'film' && <path d="M25 145L265 25M60 170L295 50" stroke="white" strokeOpacity=".35" strokeWidth="3" />}
    {(layer.kind === 'glass' || layer.kind === 'panel') && <><rect x="24" y="24" width="272" height="142" rx="8" fill="#111c2d" /><path d="M40 140L125 45H265L180 140Z" fill="#ffffff" fillOpacity=".13" /></>}
    {layer.kind === 'board' && <><rect x="115" y="55" width="90" height="80" rx="8" fill="#142b25" />{[40, 70, 100, 130, 160].map(n => <path key={n} d={`M25 ${n}H95V95H115M205 95H225V${n}H295`} fill="none" stroke="#d8bd69" strokeWidth="3" />)}</>}
    {layer.kind === 'cooler' && Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${30 + i * 23} 25v140`} stroke="#535d6b" strokeWidth="8" />)}
    {layer.kind === 'socket' && [40, 120, 200].map(x => <g key={x}><rect x={x} y="65" width="65" height="60" rx="5" fill="#232b35" /><path d={`M${x + 12} 85h40m-40 12h40m-40 12h40`} stroke="#e5c26d" strokeWidth="4" /></g>)}
  </svg>;
}

function AnatomyLayer({ layer, index, count, mode, progress, active, select, detailId }: {
  layer: Layer; index: number; count: number; mode: ProductMode;
  progress: MotionValue<number>; active: boolean; select: () => void; detailId: string;
}) {
  const center = index - (count - 1) / 2;
  const phase = useTransform(progress, [index * .035, 1], [0, 1]);
  const x = useTransform(phase, [0, 1], [0, mode === 'ppf' ? 0 : center * 9]);
  const y = useTransform(phase, [0, 1], [center * 3, center * (mode === 'ppf' ? 62 : 48)]);
  const z = useTransform(phase, [0, 1], [-index, -index * 24]);
  return <motion.button type="button" className={`ca-layer ${active ? 'is-active' : ''}`} style={{ x, y, z, zIndex: count - index }} aria-label={`${index + 1}. ${layer.name}`} aria-pressed={active} aria-controls={detailId} onClick={select} onFocus={select} onPointerEnter={e => { if (e.pointerType === 'mouse') select(); }}>
    <span className={`ca-plane ca-plane--${mode}`}><LayerArt layer={layer} /></span>
    <span className="ca-callout" aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span></span>
  </motion.button>;
}


function ProductScene({ mode }: { mode: ProductMode }) {
  const product = products[mode];
  const [selectedId, setSelectedId] = useState(product.layers[0].id);
  const [expanded, setExpanded] = useState(true);
  const [scrollEnabled, setScrollEnabled] = useState(false);
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const detailId = useId();
  const manual = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start .85', 'center .35'] });
  const scrollActive = scrollEnabled && !reducedMotion;
  const progress = scrollActive ? scrollYProgress : manual;
  const selected = product.layers.find(layer => layer.id === selectedId) ?? product.layers[0];

  useEffect(() => {
    if (reducedMotion) { manual.set(expanded ? 1 : 0); return; }
    const control = animate(manual, expanded ? 1 : 0, { duration: .55, ease: [.22, 1, .36, 1] });
    return () => control.stop();
  }, [expanded, manual, reducedMotion]);

  const params = new URLSearchParams({ hizmet: product.serviceId, anatomy: mode, katman: selected.id });

  return <>
    <p className="ca-description">{product.description}</p>
    <div className="ca-toolbar">
      <button type="button" className="ca-button" aria-pressed={!scrollActive && expanded} onClick={() => { setScrollEnabled(false); setExpanded(scrollActive ? true : !expanded); }}>
        {scrollActive || !expanded ? 'Katmanları Ayır' : 'Bütün Görünüm'}
      </button>
      <label className="ca-scroll"><input type="checkbox" checked={scrollActive} disabled={!!reducedMotion} onChange={e => setScrollEnabled(e.target.checked)} />Kaydırmayla incele</label>
    </div>
    <div className="ca-grid">
      <div className="ca-visual-column">
        <div ref={stageRef} className={`ca-stage ca-stage--${mode}`} role="group" aria-label={`${product.title} katman görünümü`}>
          <span className="ca-stage-note">{mode === 'ppf' ? 'YÜZEY → ARAÇ BOYASI' : 'ÖN YÜZEY → ARKA BAĞLANTILAR'}</span>
          {product.layers.map((layer, index) => <AnatomyLayer key={layer.id} layer={layer} index={index} count={product.layers.length} mode={mode} progress={progress} active={selected.id === layer.id} select={() => setSelectedId(layer.id)} detailId={detailId} />)}
          <span className="ca-stage-footer">Şematik görünüm · ölçekli teknik çizim değildir</span>
        </div>
        <div className="ca-layer-list" aria-label="Katman seçimi">
          {product.layers.map((layer, index) => <button type="button" key={layer.id} aria-controls={detailId} aria-pressed={selected.id === layer.id} onClick={() => setSelectedId(layer.id)} onFocus={() => setSelectedId(layer.id)} onPointerEnter={e => { if (e.pointerType === 'mouse') setSelectedId(layer.id); }}><span>{String(index + 1).padStart(2, '0')}</span>{layer.name}</button>)}
        </div>
      </div>
      <aside id={detailId} className="ca-details" aria-label="Seçilen katmanın detayları">
        <p className="ca-eyebrow">KATMAN DETAYI</p>
        <h3>{selected.name}</h3>
        <p>{selected.description}</p>
        <dl className="ca-metrics">{selected.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value ?? 'Ürün seçimiyle netleşir'}</dd></div>)}</dl>
        {mode === 'multimedia' && <Link className="ca-button ca-quote-button" to={`/teklif?${params.toString()}`}>Bu Ürün İçin Teklif Al <span aria-hidden="true"><DirectionIcon direction="right"/></span></Link>}
      </aside>
    </div>
    {mode === 'ppf' && <div className="ppf-launch"><div><h3>Koruma kapsamını araçta seçin.</h3><p>Hazır paketle başlayın veya alanları tek tek belirleyin.</p></div><Link className="button-primary" to={'/araclar/ppf-paket-secici?'+params.toString()}>PPF Paket Seçiciyi Aç <DirectionIcon direction="right"/></Link></div>}
  </>;
}

export default function ProductAnatomy({ initialMode = 'ppf' }: { initialMode?: ProductMode }) {
  const [mode, setMode] = useState<ProductMode>(initialMode);
  const id = useId();
  useEffect(() => {
    if (window.location.hash !== '#urun-anatomisi') return;
    const frame = requestAnimationFrame(() => document.getElementById('urun-anatomisi')?.scrollIntoView({block:'start',behavior:'instant'}));
    return () => cancelAnimationFrame(frame);
  }, []);
  return <section id="urun-anatomisi" className="ca-anatomy" aria-labelledby={`${id}-title`}>
    <div className="ca-shell">
      <p className="ca-eyebrow">DETAYLARI KEŞFEDİN</p>
      <h2 id={`${id}-title`}>Görünenden daha fazlası.</h2>
      <p className="ca-intro">Katmanlara dokunun, yapıyı inceleyin. Katman yapısı ve donanım, seçilen ürün ve modele göre değişebilir.</p>
      <div className="ca-tabs" role="tablist" aria-label="Ürün tipi" onKeyDown={event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const current = modes.indexOf(mode);
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? modes.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + modes.length) % modes.length;
        setMode(modes[next]);
        event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
      }}>
        {modes.map(value => <button type="button" key={value} id={`${id}-${value}-tab`} role="tab" aria-selected={mode === value} aria-controls={`${id}-${value}-panel`} tabIndex={mode === value ? 0 : -1} onClick={() => setMode(value)}>{products[value].title}</button>)}
      </div>
      {modes.map(value => <div key={value} id={`${id}-${value}-panel`} role="tabpanel" aria-labelledby={`${id}-${value}-tab`} hidden={mode !== value} tabIndex={0}>{mode === value && <ProductScene key={value} mode={value} />}</div>)}
    </div>
  </section>;
}

