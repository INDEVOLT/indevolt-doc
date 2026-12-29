// Watts, indexed by the operating states offered in the UI.
export const NORMAL = 5;
export const models = {
  SF1200: [18.1, 18.1, 5.1, 25.1, 5.1, 18.1],
  'SF/PF2000': [18.1, 18.1, 5.1, 25.1, 5.1, 18.1],
  'SF/PF3000': [18.1, 6.1, null, 25.1, 5.1, 18.1],
  SF3600: [34, 6, 5, 41, 5, 34],
};

// Expansion pack models, mapped to the generation values listed in the battery
// pack model table of the manual. Packs of the same generation share one draw.
export const packModels = {
  SFA1800: {standby: 2, active: 12},
  PFA2000: {standby: 2, active: 12},
  SFA3600: {standby: 2.3, active: 22},
  SFA4000: {standby: 2.3, active: 22},
  PFA4000: {standby: 2.3, active: 22},
  SFA4000Pro: {standby: 2.3, active: 22},
};

export const example = {
  model: 'SF/PF3000', mode: 1, light: 1.5, supply: 'max', actual: '',
  packs: [{model: 'SFA1800', count: '1'}],
};

export const MAX_PACKS = 5;

export function validCount(value) {
  return value === '' || (/^\d+$/.test(value) && Number.isSafeInteger(+value * 220));
}

export function calculate({model, mode, light, supply, actual, packs}) {
  const main = models[model][mode];
  if (main == null) throw new RangeError('Unsupported bypass state');
  const strip = model === 'SF1200' ? 0 : light;
  // In normal standby, packs take turns supporting the bus.
  // Main unit power already includes one DC/DC contribution.
  const normal = mode === NORMAL;
  const eligible = mode === 1 || mode === 2;
  const limit = eligible ? Math.min(8, main + strip) : 0;
  // Packs follow the main unit: they work while it works and stay on standby
  // draw while it is in deep standby.
  const packActive = mode === 0 || mode === 3;
  const packCount = packs.every(pack => validCount(pack.count))
    ? packs.reduce((sum, pack) => sum + Number(pack.count), 0)
    : null;
  const valid = packCount != null && packCount <= MAX_PACKS;
  const packPower = !valid ? null : normal ? 0 : packs.reduce((sum, pack) => {
    const spec = packModels[pack.model];
    return spec
      ? sum + Number(pack.count || 0) * (packActive ? spec.active : spec.standby)
      : sum;
  }, 0);
  const total = valid ? +(main + strip + packPower).toFixed(2) : null;
  const measured = actual.trim().replace(',', '.');
  const aux = !eligible || supply === 'none' ? 0 : supply === 'max' ? limit :
    /^\d+(\.\d{1,2})?$/.test(measured) && +measured <= limit ? +measured : null;
  const battery = total == null || aux == null ? null : +(total - aux).toFixed(2);
  return {packCount, main, strip, eligible, limit, packs: packPower, total, aux, battery};
}
