const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const context = { console };
vm.createContext(context);
for (const file of ['lib/lodash.min.js', 'lib/math.min.js', 'js/customized_functions.js', 'js/plot.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}

function calculateConv(overrides = {}) {
    return context.calcConv({
        func_f: 'heaviside(x) - heaviside(x - 1)',
        func_g: 'heaviside(x) - heaviside(x - 1)',
        xMinF: 0,
        xMaxF: 1,
        xMinG: 0,
        xMaxG: 1,
        xShiftF: 0,
        xShiftG: 0,
        xStep: 0.1,
        ...overrides
    });
}

test('calcFunc evaluates a function across its inclusive range', () => {
    const result = context.calcFunc({ func: 'sin(x)', xMin: 0, xMax: 1, xStep: 0.5, xShift: 0 });

    assert.deepEqual(Array.from(result.x), [0, 0.5, 1]);
    assert.ok(Math.abs(result.y[0]) < 1e-12);
    assert.ok(Math.abs(result.y[2] - Math.sin(1)) < 1e-12);
});

test('calcFunc applies the horizontal shift', () => {
    const result = context.calcFunc({ func: 'heaviside(x)', xMin: 1, xMax: 3, xStep: 1, xShift: 2 });

    assert.deepEqual(Array.from(result.y), [0, 1, 1]);
});

test('calcConv computes a triangular convolution of two unit pulses', () => {
    const result = calculateConv();

    assert.equal(result.x[0], 0);
    assert.equal(result.x[result.x.length - 1], 2);
    assert.ok(Math.abs(result.y[10] - 1) < 1e-12);
    assert.ok(Math.abs(result.y[5] - 0.6) < 1e-12);
    assert.ok(Math.abs(result.y[15] - 0.4) < 1e-12);
});

test('calcConv includes both function shifts in the output range', () => {
    const result = calculateConv({ xShiftF: 2, xShiftG: 3 });

    assert.equal(result.x[0], 5);
    assert.equal(result.x[result.x.length - 1], 7);
    assert.ok(Math.abs(Math.max(...result.y) - 1) <= 0.100001);
});
