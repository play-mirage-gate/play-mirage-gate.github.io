/* أيقونات وشعارات ومحتويات الحقائب */
const Art = (() => {
  /* ---------- أيقونات ---------- */
  const I = (p, x = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${p}</svg>`;
  const icon = {
    ask: I('<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M9 9.500h6M9 12.500h4"/>'), eye: I('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 21 21M10.500 7.500v3.500M10.500 13.500v.1"/>'),
    lamp: I('<path d="M8 3h8l2 7H6z"/><path d="M12 10v3M8 16l-2 4M12 16v5M16 16l2 4"/>'), scan: I('<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V5h6v3M2 13.500h20"/>'),
    book: I('<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>'), pause: I('<path d="M8 5v14M16 5v14"/>'),
    coin: I('<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500l1.400 3 3.100.300-2.300 2.100.700 3.100-2.900-1.700-2.900 1.700.700-3.100-2.300-2.100 3.100-.300z"/>'), clock: I('<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>'),
    ok: I('<path d="M5 13l4.500 4.500L19 7"/>'), no: I('<path d="M6 6l12 12M18 6L6 18"/>'), jail: I('<path d="M5 4v16M10 4v16M14 4v16M19 4v16M3 8h18M3 16h18"/>'), task: I('<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'),
  };
  const EMB = { // شعارات الدول
    suhail: '<path d="M12 2l2.600 6.600L21 9l-5 4.500L17.600 21 12 17l-5.600 4L8 13.500 3 9l6.400-.400z"/>', qamra: '<path d="M15 3a9 9 0 1 0 6 14A8 8 0 0 1 15 3z"/>',
    rayhan: '<path d="M12 22C4 16 4 8 12 2c8 6 8 14 0 20zM12 7v13" stroke="currentColor" fill-opacity=".85"/>', dukhan: '<path d="M4 21V11l4-3v5l5-5v5l4-9h3v17z"/>', oases: '<path d="M12 3c4 6 6 8 6 12a6 6 0 0 1-12 0c0-4 2-6 6-12z"/>',
  };
  const emblem = (n, c = '') => `<svg class="${c}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${EMB[n] || ''}</svg>`;
  /* محتويات الحقيبة بالأشعة */
  const ITEM = {
    shirt: ['ملابس', '<path d="M8 10l8-5 4 4h8l4-4 8 5-4 9-5-2v23H17V17l-5 2z"/>'], book: ['كتاب', '<rect x="10" y="8" width="28" height="33" rx="2"/><path d="M16 8v33" stroke="#0a2b3a" stroke-width="2"/>'],
    shoe: ['حذاء', '<path d="M6 16h12c4 8 12 10 20 11 4 1 5 6 4 9H6z"/>'], dallah: ['دلة قهوة', '<path d="M18 6h10l2 9c9 6 8 18 4 27H14c-5-10-4-21 4-27zM34 20c8 0 9 12 2 15l-2-3c4-3 3-8 0-8z"/>'],
    dates: ['علبة تمر', '<rect x="7" y="15" width="34" height="22" rx="3"/><g fill="#0a2b3a"><ellipse cx="15" cy="26" rx="3" ry="6"/><ellipse cx="24" cy="26" rx="3" ry="6"/><ellipse cx="33" cy="26" rx="3" ry="6"/></g>'],
    comb: ['مشط', '<path d="M6 16h36v7H6zM8 23h3v11H8zM14 23h3v11h-3zM20 23h3v11h-3zM26 23h3v11h-3zM32 23h3v11h-3zM38 23h3v11h-3z"/>'], cup: ['كوب', '<path d="M10 12h22v24c0 4-22 4-22 0zM32 17c12 0 12 15 0 15v-4c6 0 6-7 0-7z"/>'],
    dagger: ['خنجر', '<path d="M8 40L26 18l6 6L14 42zM24 14l12 12M30 20L40 8" stroke="#ff8a5c" stroke-width="5"/>'], radio: ['جهاز لاسلكي', '<path d="M12 16h24v26H12z"/><path d="M32 16V4" stroke="#ff8a5c" stroke-width="3"/><circle cx="21" cy="25" r="5" fill="#0a2b3a"/><path d="M17 35h14M31 22h2" stroke="#0a2b3a" stroke-width="3"/>'],
    gold: ['سبائك ذهب', '<path d="M4 38l4-10h12l4 10zM24 38l4-10h12l4 10zM14 26l4-10h12l4 10z"/>'], vials: ['قوارير دواء', '<path d="M8 12h8v4l2 4v20H6V20l2-4zM21 12h8v4l2 4v20H19V20l2-4zM34 12h8v4l2 4v20H32V20l2-4z"/>'],
    people: ['ناس مختبئين', '<circle cx="14" cy="16" r="6"/><circle cx="33" cy="14" r="7"/><circle cx="24" cy="26" r="5"/><path d="M4 42c0-26 20-26 20 0zM22 42c0-30 23-30 22 0z"/>'], list: ['ملف أزرق مختوم', '<path d="M10 5h20l8 8v30H10z"/><path d="M15 18h18M15 24h18M15 30h18M15 36h10" stroke="#0a2b3a" stroke-width="2.500"/>'],
    bomb: ['', '<path d="M10 12c8-6 12 4 9 9s2 10 8 9 13 6 8 11-18 3-20-3-2-10-6-13-5-10 1-13z" opacity=".35"/><rect x="12" y="20" width="6" height="20" rx="2"/><rect x="20" y="20" width="6" height="20" rx="2"/><rect x="28" y="20" width="6" height="20" rx="2"/><circle cx="23" cy="12" r="7"/><path d="M23 8v4l3 2M14 20c0-6 4-8 4-8M32 20c0-6-3-8-3-8" stroke="#ff8a5c" stroke-width="2" fill="none"/>'],
    toy: ['لعبة زنبرك', '<rect x="14" y="20" width="20" height="20" rx="3"/><rect x="16" y="7" width="16" height="12" rx="3"/><path d="M34 28h7M38 24v8" stroke="#8fe9ff" stroke-width="3"/>'], drum: ['طبلة', '<path d="M6 10h36L32 26v16H16V26z"/>'],
  };
  return { icon, emblem, ITEM };
})();
