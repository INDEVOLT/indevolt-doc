import React, {useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {MAX_PACKS, NORMAL, models, packModels, example, calculate, validCount} from './power.mjs';
import labels from './labels.json';
import css from './styles.module.css';

// Keep the native picker and let its selected text wrap on narrow screens.
function WrappingSelect({display, children, ...props}) {
  return <span className={css.picker}>
    <select {...props}>{children}</select>
    <span aria-hidden="true">{display}</span>
  </span>;
}

export default function StandbyCalculator() {
  const anchor = 'standby-calculator';
  useBrokenLinks().collectAnchor(anchor);
  const {i18n: {currentLocale: locale}} = useDocusaurusContext();
  const t = labels[locale] || labels.en;
  const [config, set] = useState(example);
  const {model, mode, light, supply, actual, packs: packList} = config;
  const update = patch => set(prev => ({...prev, ...patch}));
  const normal = mode === NORMAL;
  const r = calculate(config);
  const overLimit = r.packCount > MAX_PACKS;
  const canAdd = r.packCount != null && r.packCount < MAX_PACKS;
  const fmt = new Intl.NumberFormat(locale, {maximumFractionDigits: 2});
  const watt = n => n == null ? '—' : fmt.format(n) + ' W';
  const modes = [
    [t.grid,t.active,t.on], [t.grid,t.deep,t.on], [t.grid,t.deep,t.off],
    [t.island,t.active,t.on], [t.island,t.deep,t.off], [t.grid,t.normal,t.on],
  ];
  const changeModel = model => update({
    model, mode: models[model][mode] == null ? 1 : mode,
    light: model === 'SF1200' ? 0 : light, actual: '', supply: 'max',
  });
  const changePack = (index, patch) => set(prev => ({...prev,
    packs: prev.packs.map((pack,i) => i === index ? {...pack, ...patch} : pack)}));
  const addPack = () => set(prev => ({...prev,
    packs: [...prev.packs, {model: 'SFA1800', count: '1'}]}));
  const removePack = index => set(prev => ({...prev,
    packs: prev.packs.filter((pack,i) => i !== index)}));
  return <section id={anchor} aria-label={t.title} className={css.panel}>
    <div className={css.top}>
      <strong>{t.title}</strong>
      <button type="button" onClick={() => set(example)}>{t.reset}</button>
    </div>
    <div className={css.grid}>
      <label>{t.model}
        <select value={model} onChange={e => changeModel(e.target.value)}>
          {Object.keys(models).map(k => <option key={k}>{k}</option>)}
        </select>
      </label>
      <label>{t.mode}
        <WrappingSelect display={modes[mode].join(' · ')} value={mode} onChange={e => update({mode:+e.target.value, actual:''})}>
          {[0,NORMAL,1,2,3,4].map(i => models[model][i] != null &&
            <option key={i} value={i}>{modes[i].join(' · ')}</option>)}
        </WrappingSelect>
      </label>
      <label>{t.strip}
        <select disabled={model==='SF1200'} value={light} onChange={e => update({light:+e.target.value})}>
          <option value="0">{model==='SF1200' ? t.absent : t.lock}</option>
          <option value="1.5">{t.half}</option><option value="3">{t.full}</option>
        </select>
      </label>
      <label>{t.aux}
        <WrappingSelect display={r.eligible ? t[supply] : t.inactive} disabled={!r.eligible} value={r.eligible ? supply : 'off'} onChange={e => update({supply:e.target.value,actual:''})}>
          {!r.eligible && <option value="off">{t.inactive}</option>}
          {['max','none','actual'].map(k => <option key={k} value={k}>{t[k]}</option>)}
        </WrappingSelect>
      </label>
    </div>
    {r.eligible && model==='SF/PF2000' && <small>{t.early}</small>}
    {r.eligible && supply==='actual' && <>
    <label className={css.actual}>
      {t.cap} 0–{fmt.format(r.limit)}
      <input type="text" inputMode="decimal" placeholder={'0–'+fmt.format(r.limit)} value={actual}
        aria-describedby={r.aux == null ? 'aux-feedback' : undefined}
        aria-invalid={r.aux == null} onChange={e => update({actual:e.target.value})}/>
    </label>
    {r.aux == null && <small id="aux-feedback" role="alert" className={css.feedback}>
      {t.auxRange.replace('{limit}', fmt.format(r.limit))}
    </small>}
    </>}
    {normal && <p>{t.rotation}</p>}
    {(!normal || r.packs == null) && <>
    <div className={css.packs}>
      <b>{t.packs}</b><span>{t.count}</span><span/>
      {packList.map((pack,i) => <React.Fragment key={i}>
        <select aria-label={t.packModel} value={pack.model}
          onChange={e => changePack(i, {model: e.target.value})}>
          {Object.keys(packModels).map(k => <option key={k}>{k}</option>)}
        </select>
        <input type="text" inputMode="numeric" placeholder="0"
          aria-invalid={!validCount(pack.count) || (overLimit && Number(pack.count) > 0)}
          aria-describedby={r.packs == null ? 'pack-feedback' : undefined}
          aria-label={`${pack.model} ${t.count}`}
          onBlur={e => {if (e.target.value === '') changePack(i, {count:'0'});}}
          value={pack.count} onChange={e => changePack(i, {count: e.target.value})}/>
        <button type="button" className={css.remove} aria-label={t.removePack}
          disabled={packList.length === 1} onClick={() => removePack(i)}>×</button>
      </React.Fragment>)}
    </div>
    <button type="button" className={css.add} disabled={!canAdd} onClick={addPack}>＋ {t.addPack}</button>
    </>}
    {r.packs == null && <small id="pack-feedback" role="alert" className={css.feedback}>
      {overLimit ? t.packOver.replace('{max}', MAX_PACKS) : t.error}
    </small>}
    {!normal && <small>{t.packHint}</small>}
    <div className={css.results} aria-live="polite" aria-atomic="true">
      <div className={css.breakdown}>{t.main} {watt(r.main)} ＋ {t.strip} {watt(r.strip)}{!normal && <> ＋ {t.packs} {watt(r.packs)}</>}</div>
      <div className={css.figures}>
        {[[t.total,r.total],[t.supply,r.aux],[t.battery,r.battery]].map(([label,value]) =>
          <div key={label}><span>{label}</span><strong>{watt(value)}</strong></div>)}
      </div>
      {r.eligible && supply==='max' && <small>{t.note}</small>}
    </div>
  </section>;
}
