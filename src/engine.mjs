const POS = { love:3, excellent:3, amazing:3, awesome:3, brilliant:3, great:2, good:2, smooth:2, fast:2, clean:2, helpful:2, happy:2, impressive:2, reliable:2, intuitive:2, trust:2, clear:1.5, nice:1.5, solid:1.5, enjoy:2 };
const NEG = { terrible:-3, awful:-3, horrible:-3, hate:-3, broken:-2.5, worst:-3, bad:-2, slow:-2, buggy:-2, confusing:-2, crash:-2.5, disappointed:-2.5, fail:-2, poor:-2, annoying:-1.8, ugly:-1.8, frustrating:-2, hard:-1.2, fear:-2, angry:-2.2 };
const NEGATORS = new Set(['not','never','no','barely','hardly',"don't","didn't","isn't","wasn't","can't"]);
const INTENS = { very:1.4, extremely:1.6, super:1.45, really:1.3, slightly:0.6, somewhat:0.7, too:1.25 };
const EMO = {
  joy: ['love','happy','amazing','awesome','enjoy','great','brilliant','delight'],
  trust: ['reliable','trust','clear','helpful','clean','smooth','solid','honest'],
  anger: ['hate','angry','frustrating','annoying','worst','terrible','awful'],
  sadness: ['sad','disappointed','fail','broken','lonely','miss','poor'],
  fear: ['fear','risk','worried','unsafe','crash','anxious','scared'],
};
export function analyzeText(text) {
  if (!text?.trim()) throw new Error('Input text is required');
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  let total = 0, hits = 0, wordCount = 0;
  const emoScore = { joy: 0, trust: 0, anger: 0, sadness: 0, fear: 0 };
  const details = sentences.map((s) => {
    const words = s.toLowerCase().match(/[a-z']+/g) || [];
    wordCount += words.length;
    let sc = 0;
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      for (const [e, list] of Object.entries(EMO)) if (list.includes(w)) emoScore[e] += 1;
      let val = POS[w] ?? NEG[w] ?? 0;
      if (val !== 0) {
        if (i > 0 && INTENS[words[i - 1]]) val *= INTENS[words[i - 1]];
        if ((i > 0 && NEGATORS.has(words[i - 1])) || (i > 1 && NEGATORS.has(words[i - 2]))) val *= -0.9;
        sc += val; hits++;
      }
    }
    total += sc;
    const pol = Math.max(-1, Math.min(1, sc / 4));
    return { sentence: s, score: Number(pol.toFixed(3)), label: pol > 0.15 ? 'Positive' : pol < -0.15 ? 'Negative' : 'Neutral' };
  });
  const polarity = Number(Math.max(-1, Math.min(1, total / Math.max(1, sentences.length * 3))).toFixed(3));
  const subjectivity = Number(Math.min(1, hits / Math.max(1, wordCount * 0.25)).toFixed(3));
  const label = polarity > 0.15 ? 'Positive' : polarity < -0.15 ? 'Negative' : 'Neutral';
  return { label, polarity, subjectivity, wordCount, emotions: emoScore, sentences: details };
}