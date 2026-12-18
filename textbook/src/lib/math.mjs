export function softmax(logits, temperature=1) {
  if (!Number.isFinite(temperature) || temperature <= 0 || !logits.length || logits.some(x=>!Number.isFinite(x))) throw new RangeError('Expected finite logits and positive temperature');
  const max = Math.max(...logits);
  const weights = logits.map(x=>Math.exp((x-max)/temperature));
  const total = weights.reduce((a,b)=>a+b,0);
  return weights.map(w=>w/total);
}
export function cosineFromDegrees(degrees) { return Math.cos(degrees*Math.PI/180); }
