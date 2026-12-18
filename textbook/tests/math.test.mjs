import test from 'node:test';
import assert from 'node:assert/strict';
import {softmax, cosineFromDegrees} from '../src/lib/math.mjs';
test('probabilities normalize and are stable',()=>{ const p=softmax([1000,999,998]); assert.ok(Math.abs(p.reduce((a,b)=>a+b,0)-1)<1e-12); assert.ok(p[0]>p[1]); });
test('temperature increases spread',()=>assert.ok(softmax([4,2],.1)[0]>softmax([4,2],3)[0]));
test('invalid temperature rejected',()=>assert.throws(()=>softmax([1],0),RangeError));
test('cosine landmarks',()=>{ assert.equal(cosineFromDegrees(0),1); assert.ok(Math.abs(cosineFromDegrees(90))<1e-12); assert.equal(cosineFromDegrees(180),-1); });
