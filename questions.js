/* أسئلة لعبة خلية النحل — مشتركة بين اللعبة وصفحة التعديل */
(function () {
  const KEY = 'beehiveGameQuestions';

  // الأسئلة الأصلية من ملف العرض (الخيارات مرتبة من اليمين إلى اليسار كما في الشرائح)
  const DEFAULT_QUESTIONS = [
    { text: 'ما خاصية الجمع المستخدمة؟', expr: '٣ + ٥ = ٥ + ٣', options: ['خاصية الإبدال', 'جمع الصفر', 'التجميع'], answer: 0 },
    { text: 'أوجدي ناتج الجمع:', expr: '٧ + ٠ = ؟', options: ['٠', '٧٠', '٧'], answer: 2 },
    { text: 'أكملي بالعدد المناسب:', expr: '٦ + ٣ = ؟ + ٦', options: ['٦', '٣', '٩'], answer: 1 },
    { text: 'أوجدي ناتج الجمع:', expr: '٦ + ٥ = ؟', options: ['١٣', '١٢', '١١'], answer: 2 },
    { text: 'أوجدي ناتج الجمع:', expr: '٨ + ٨ = ؟', options: ['١٦', '١٥', '١٤'], answer: 0 },
    { text: 'أوجدي ناتج الجمع:', expr: '٦ + ٦ = ؟', options: ['١١', '١٢', '١٣'], answer: 1 },
    { text: 'اجمعي الأعداد الثلاثة:', expr: '٦ + ٤ + ٥ = ؟', options: ['١٠', '١٢', '١٥'], answer: 2 },
  ];

  // أرقام عربية + رموز صحيحة
  const toArabic = s => String(s ?? '')
    .replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d])
    .replace(/(^|[\s٠-٩])-(?=[\s٠-٩]|$)/g, '$1−')
    .replace(/\*/g, '×')
    .replace(/\?/g, '؟');

  const clone = o => JSON.parse(JSON.stringify(o));

  function normalize(list) {
    if (!Array.isArray(list) || !list.length) return null;
    return list.map(q => {
      const options = (Array.isArray(q?.options) ? q.options : []).slice(0, 4).map(toArabic);
      while (options.length < 2) options.push('');
      const answer = Math.min(Math.max(0, (q?.answer | 0)), options.length - 1);
      return { text: toArabic(q?.text), expr: toArabic(q?.expr || ''), options, answer };
    });
  }

  // رابط قابل للمشاركة: الأسئلة مضمّنة في الرابط نفسه
  function encode(list) {
    const bytes = new TextEncoder().encode(JSON.stringify(list));
    let bin = '';
    bytes.forEach(b => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decode(str) {
    try {
      const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
      const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
      return normalize(JSON.parse(new TextDecoder().decode(bytes)));
    } catch (e) { return null; }
  }

  function loadSaved() {
    try { return normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return null; }
  }
  function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
  function reset() { localStorage.removeItem(KEY); }

  // اللعبة: الرابط أولاً، ثم المحفوظ على هذا الجهاز، ثم الأسئلة الأصلية
  function loadForGame() {
    const m = location.hash.match(/[#&]q=([^&]+)/);
    if (m) { const fromLink = decode(m[1]); if (fromLink) return fromLink; }
    return loadSaved() || normalize(clone(DEFAULT_QUESTIONS));
  }

  // «سؤال» مع العدد بحسب قواعد العدد والمعدود
  function countWord(n) {
    if (n === 1) return 'سؤال واحد';
    if (n === 2) return 'سؤالين';
    if (n >= 3 && n <= 10) return toArabic(n) + ' أسئلة';
    return toArabic(n) + ' سؤالًا';
  }

  window.HiveQuestions = {
    DEFAULT_QUESTIONS, normalize, toArabic, encode, decode, loadSaved, save, reset, loadForGame, countWord,
    defaults: () => normalize(clone(DEFAULT_QUESTIONS)),
  };
})();
