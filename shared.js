// shared.js — cargado por index.html y vendors.html
// Expone window.vendorData = { VENDOR_FILES, CONDITIONS_FILE, conditions, products, loadAllData }

(function () {
  const VENDOR_FILES = [
    { name: 'MiaKerui',     file: 'VENDOR_Mia_Kerui_extracted.csv' },
    { name: 'BioPeptide',   file: 'VENDOR_BioPeptide_extracted.csv' },
    { name: 'Innopeptide',  file: 'VENDOR_Innopeptide_extracted.csv' },
    { name: 'LunaPeptide',  file: 'VENDOR_LiliPeptide_extracted.csv' },
    { name: 'AryaPeptide',  file: 'VENDOR_LiliPeptide_Arya_extracted.csv' },
    { name: 'MarvelChina',  file: 'VENDOR_Marvel_China_extracted.csv' },
    { name: 'MarvelUS',     file: 'VENDOR_Marvel_US_extracted.csv' },
    { name: 'PeptideLab',   file: 'VENDOR_PeptideLab_extracted.csv' },
    { name: 'WanShun',      file: 'VENDOR_WanShun_extracted.csv' },
    { name: 'MKM',          file: 'VENDOR_MKM_extracted.csv' },
    // Tier 1/2 vendors added 2026-07-05 from Skool master.
    { name: 'InstantPeptides', file: 'VENDOR_InstantPeptides_extracted.csv' },
    { name: 'Lunivo',          file: 'VENDOR_Lunivo_extracted.csv' },
    { name: 'Nexus',           file: 'VENDOR_Nexus_extracted.csv' },
    { name: 'Skye',            file: 'VENDOR_Skye_extracted.csv' },
  ];
  const CONDITIONS_FILE = 'vendor_conditions.csv';

  const ALIASES = {
    "tirzepatide":"tirzepatide","tirzepatida":"tirzepatide",
    "semaglutide":"semaglutide","samaglutide":"semaglutide","semaglutida":"semaglutide",
    "retatrutide":"retatrutide",
    "cagrilintide":"cagrilintide",
    "bpc 157":"bpc157","bpc157":"bpc157","bpc-157":"bpc157",
    "tb500":"tb500","tb 500":"tb500","thymosin beta 4":"tb500",
    "epithalon":"epithalon","epitalon":"epithalon",
    "ghk cu":"ghkcu","ghk-cu":"ghkcu","ghkcu":"ghkcu",
    "cjc 1295 without dac":"cjc1295nodac","cjc 1295 with dac":"cjc1295dac",
    "ghrp 2 acetate":"ghrp2","ghrp 6 acetate":"ghrp6","ghrp-2":"ghrp2","ghrp-6":"ghrp6",
    "hexarelin acetate":"hexarelin","hexarelin":"hexarelin",
    "igf 1 lr3":"igf1lr3","igf-1 lr3":"igf1lr3","igf1 lr3":"igf1lr3",
    "hgh 191aa":"hgh","hgh":"hgh",
    "l carnitine":"lcarnitine","l-carnitine":"lcarnitine",
    "lipo c":"lipoc","lipo-c":"lipoc",
    "mots c":"motsc","mots-c":"motsc",
    "oxytocin acetate":"oxytocin",
    "snap 8":"snap8","snap-8":"snap8",
    "lemon bottle":"lemonbottle",
    "melanotan 1":"melanotan1","melanotan 2":"melanotan2",
    "peg mgf":"pegmgf",
    "5 amino 1mq":"amino1mq","5-amino-1mq":"amino1mq",
    "ara 290":"ara290","ara-290":"ara290","ara290":"ara290",
    "foxo4 dri":"foxo4dri","foxo4":"foxo4dri",
    "kisspeptin 10":"kisspeptin10",
    "ss 31":"ss31","ss-31":"ss31",
    "thymosin alpha 1":"ta1","thymosin alpha-1":"ta1",
    "cagrilintide semaglutide":"cagrilintidesemaglutide","cagrilintide+semaglutide":"cagrilintidesemaglutide",
    "acetic acid":"aceticacid",
    "bacteriostatic water":"bacwater","sterile water":"bacwater","benzyl alcohol":"bacwater",
    "aicar":"aicar","hcg":"hcg","hmg":"hmg",
    "hyaluronic acid":"hyaluronicacid",
    "follistatin":"follistatin","adipotide":"adipotide",
    "pt 141":"pt141","pt-141":"pt141",
    "selank":"selank","semax":"semax","dsip":"dsip","ipamorelin":"ipamorelin",
    "tesamorelin":"tesamorelin","sermorelin":"sermorelin","pinealon":"pinealon",
    "aod 9604":"aod9604","aod-9604":"aod9604",
    "kpv":"kpv","thymalin":"thymalin",
    "dihexa":"dihexa","cartalax":"cartalax","vilon":"vilon","vesugen":"vesugen",
    "cortagen":"cortagen","cristagen":"cristagen","cardiogen":"cardiogen","bronchogen":"bronchogen",
    "adamax":"adamax","mazdutide":"mazdutide","survodutide":"survodutide",
    "triptorelin":"triptorelin","epo":"epo","alprostadil":"alprostadil",
    "gdf 8":"gdf8","gdf-8":"gdf8","gdf8":"gdf8",
    "pnc 27":"pnc27","pnc-27":"pnc27",
    "ace 031":"ace031","ace-031":"ace031",
    "slu pp 322":"slupp322","slu-pp-322":"slupp322",
    "ll 37":"ll37","ll-37":"ll37","ll37":"ll37",
    "thymosin":"tb500",
    "tirzepatide cagrilintide":"tirzepatidecagrilintide",
    "cjc 1295 dac":"cjc1295dac","cjc 1295 nodac":"cjc1295nodac",
    "cjc 1295 ipamorelin":"cjc1295ipa","cjc1295 ipa":"cjc1295ipa",
    "retatrutide cagrilintide":"retatrutidecagrilintide",
    "hgh frag":"hghfrag","hgh fragment":"hghfrag",
    "tirzepatide sm":"tirzepatidesemaglutide",
    "humanin":"humanin","matrixyl":"matrixyl","snap8":"snap8",
    "5amino1mq":"amino1mq",
    "b12 vitamin":"b12","b-12 vitamin":"b12","vitamin b12":"b12","b12":"b12",
    "igf-des":"igfdes","igf des":"igfdes",
    "glow":"glow","klow":"klow",
    "bpc 157 ghk cu tb500":"klow","bpc157 ghk cu tb500":"klow",
    "bpc 157 ghk cu":"glow","bpc157 ghk cu":"glow",
    "glow bpc-157 ghk-cu tb500":"glow",
    "tirzepatide semaglutide":"tirzepatidesemaglutide",
  };

  function normalize(s) {
    s = (s || '').toLowerCase().trim();
    s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    s = s.replace(/\([^)]*\)/g, ' ').replace(/[,/]/g, ' ');
    s = s.replace(/[^a-z0-9+ \-]/g, ' ');
    s = s.replace(/\s+/g, ' ').trim();
    return s;
  }
  function canonical(name) {
    const s = normalize(name);
    if (ALIASES[s]) return ALIASES[s];
    const s2 = s.replace(/[ \-]/g, '');
    for (const [k, v] of Object.entries(ALIASES)) if (k.replace(/[ \-]/g, '') === s2) return v;
    return s.replace(/\s/g, '');
  }
  function parsePrice(str) {
    if (!str) return null;
    str = str.trim();
    if (str.toLowerCase() === 'unclear' || !str) return null;
    let m = str.match(/USD\s*\$?\s*(\d+(?:\.\d+)?)/i); if (m) return parseFloat(m[1]);
    m = str.match(/\$\s*(\d+(?:\.\d+)?)/); if (m) return parseFloat(m[1]);
    m = str.match(/^(\d+(?:\.\d+)?)$/); if (m) return parseFloat(m[1]);
    return null;
  }
  function parseSpec(v) {
    if (!v) return { mg: null, vials: null, total_mg: null, dose_unit: null, ml: null, iu: null };
    const s = v.toLowerCase();
    let mg = null, ml = null, iu = null, vials = null;
    let m = s.match(/(\d+(?:\.\d+)?)\s*mg/); if (m) mg = parseFloat(m[1]);
    m = s.match(/(\d+(?:\.\d+)?)\s*ml/); if (m) ml = parseFloat(m[1]);
    m = s.match(/(\d+)\s*iu/); if (m) iu = parseInt(m[1]);
    m = s.match(/(\d+)\s*vial/); if (m) vials = parseInt(m[1]);
    if (vials == null) { m = s.match(/\*\s*(\d+)\s*$/); if (m) vials = parseInt(m[1]); }
    const total_mg = (mg != null && vials != null) ? mg * vials : null;
    const dose_unit = mg != null ? 'mg' : (ml != null ? 'ml' : (iu != null ? 'iu' : null));
    return { mg, vials, total_mg, dose_unit, ml, iu };
  }
  function parseCSV(text) {
    const rows = []; let row = [], field = '', inQ = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i], n = text[i+1];
      if (inQ) {
        if (c === '"' && n === '"') { field += '"'; i++; }
        else if (c === '"') inQ = false;
        else field += c;
      } else {
        if (c === '"') inQ = true;
        else if (c === ',') { row.push(field); field = ''; }
        else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
        else if (c === '\r') {}
        else field += c;
      }
    }
    if (field || row.length) { row.push(field); rows.push(row); }
    return rows;
  }
  async function loadCSV(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parseCSV(await res.text());
  }
  async function loadAllData(onReady) {
    const condRows = await loadCSV(CONDITIONS_FILE);
    const condHeader = condRows[0].map(h => h.trim().toLowerCase());
    const conditions = {};
    for (let i = 1; i < condRows.length; i++) {
      const r = condRows[i];
      if (!r[0]) continue;
      const obj = {};
      condHeader.forEach((h, j) => obj[h] = r[j] || '');
      const v = obj.vendor;
      conditions[v] = {
        shipping_usd: obj.shipping_usd ? parseFloat(obj.shipping_usd) : null,
        free_shipping_min_usd: obj.free_shipping_min_usd ? parseFloat(obj.free_shipping_min_usd) : null,
        payment_methods: obj.payment_methods ? obj.payment_methods.split(';').map(s => s.trim()).filter(Boolean) : [],
        delivery_days: obj.delivery_days || null,
        conditions_note: obj.conditions_note || '',
        region: v === 'MarvelUS' ? 'US' : 'CN',
        whatsapp: obj.whatsapp ? String(obj.whatsapp).replace(/[^\d+]/g, '') : null,
      };
    }
    const out = [];
    for (const v of VENDOR_FILES) {
      const rows = await loadCSV(v.file);
      if (rows.length < 2) continue;
      const h = rows[0].map(x => x.trim().toLowerCase());
      const iV = h.indexOf('vendor'), iC = h.indexOf('code'), iP = h.indexOf('product'),
            iSpec = h.indexOf('variant'), iPrice = h.indexOf('unit_price');
      for (let i = 1; i < rows.length; i++) {
        const r = rows[i];
        const product = (r[iP] || '').trim();
        const code = iC >= 0 ? (r[iC] || '').trim() : '';
        const spec = (r[iSpec] || '').trim();
        const price = parsePrice(r[iPrice]);
        if (!product || !price) continue;
        const parsed = parseSpec(spec);
        out.push({
          provider: v.name, code, substance: product, substance_key: canonical(product),
          spec, mg_per_vial: parsed.mg, vials: parsed.vials, total_mg: parsed.total_mg,
          dose_unit: parsed.dose_unit, dose_ml: parsed.ml, dose_iu: parsed.iu,
          price_usd: price,
          price_per_mg: (parsed.total_mg && parsed.total_mg > 0) ? (price / parsed.total_mg) : null,
        });
      }
    }
    if (onReady) onReady({ conditions, products: out });
    return { conditions, products: out };
  }

  window.vendorData = {
    VENDOR_FILES, CONDITIONS_FILE,
    normalize, canonical, parsePrice, parseSpec, parseCSV, loadCSV,
    loadAllData,
  };
})();