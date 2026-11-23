import { test, expect } from '@playwright/test';
import { parseQuantity } from '../../src/katas/k04';

const positiveCases = [1, 2, 99, 98, 72, 10];
const negativeCases = [
    {
        description: '0',
        value: 0
    },
    {
        description: '100',
        value: 100
    },
    {
        description: 'empty string',
        value: ''
    },
    {
        description: 'null',
        value: null
    },
    {
        description: 'undefined',
        value: undefined
    },
    {
        description: 'NaN',
        value: NaN
    },
    {
        description: 'Infinity',
        value: Infinity
    },
    {
        description: 'string "5"',
        value: '5'
    },
    {
        description: '{number: 2}',
        value: { number: 2 }
    },
    {
        description: '-1',
        value: -1
    },
    {
        description: '2.5',
        value: 2.5
    }

]

for (const number of positiveCases) {
    test(`Check case with integers number ${number} returns input number value`, () => {
        expect(parseQuantity(number)).toBe(number);
    })
}

for (const quantityCase of negativeCases) {
    test(`Check case with ${quantityCase.description} value throws error`, () => {
        expect(() => parseQuantity(quantityCase.value)).toThrow('Invalid quantity');
    })
}
