import { test, expect } from '@playwright/test';
import { type Product } from '../../src/katas/k02';
import { cheapest, totalInStock } from '../../src/katas/k06';

type TestCase = {
    description: string;
    result: Product[];
    expected: Product | number | undefined;
}


const totalInStockCases: TestCase[] = [
    {
        description: 'no products',
        result: [],
        expected: 0
    },
    {
        description: 'one product in stock',
        result: [
            { id: '1', name: 'Hammer', price: 10, inStock: true }
        ],
        expected: 10
    },
    {
        description: '1 product in stock and 1 product is not',
        result: [
            { id: '1', name: 'Hammer', price: 10, inStock: true },
            { id: '2', name: 'Pliers', price: 5, inStock: false }
        ],
        expected: 10
    },
    {
        description: '2 products in stock and 1 product is not',
        result: [
            { id: '1', name: 'Hammer', price: 10, inStock: true },
            { id: '2', name: 'Pliers', price: 5, inStock: false },
            { id: '3', name: 'Bolt Cutter', price: 7, inStock: true }
        ],
        expected: 17
    },
    {
        description: 'no products in stock',
        result: [
            { id: '1', name: 'Hammer', price: 10, inStock: false },
            { id: '2', name: 'Pliers', price: 5, inStock: false },
            { id: '3', name: 'Bolt Cutter', price: 7, inStock: false }
        ],
        expected: 0
    },

];

const cheapestCases: TestCase[] = [
    {
        description: 'no products',
        result: [],
        expected: undefined
    },
    {
        description: '1 product',
        result: [
            { id: '1', name: 'Hammer', price: 10, inStock: true }
        ],
        expected: { id: '1', name: 'Hammer', price: 10, inStock: true }
    },
    {
        description: '2 products',
        result: [
            { id: '1', name: 'Hammer', price: 10, inStock: true },
            { id: '2', name: 'Pliers', price: 5, inStock: false }
        ],
        expected: { id: '2', name: 'Pliers', price: 5, inStock: false }
    },
    {
        description: '3 products',
        result: [
            { id: '1', name: 'Hammer', price: 10, inStock: true },
            { id: '2', name: 'Pliers', price: 5, inStock: false },
            { id: '3', name: 'Bolt Cutter', price: 7, inStock: true }
        ],
        expected: { id: '2', name: 'Pliers', price: 5, inStock: false }
    },
    {
        description: '4 products, 2 of them have same prices',
        result: [
            { id: '1', name: 'Hammer', price: 10, inStock: true },
            { id: '4', name: 'Safety Googles', price: 5, inStock: true },
            { id: '3', name: 'Pliers', price: 5, inStock: false },
            { id: '2', name: 'Bolt Cutter', price: 7, inStock: true },
        ],
        expected: { id: '4', name: 'Safety Googles', price: 5, inStock: true }
    },

];


for (const testCase of cheapestCases) {
    test(`Check the cheapest of ${testCase.description}`, () => {
        expect(cheapest(testCase.result)).toEqual(testCase.expected);
    })
}

for (const testCase of totalInStockCases) {
    test(`Check the total of ${testCase.description}`, () => {
        expect(totalInStock(testCase.result)).toEqual(testCase.expected);
    })
}

test('cheapest does not change the order of the input array', () => {
    const productArray: Product[] = [
        { id: '1', name: 'Hammer', price: 10, inStock: true },
        { id: '4', name: 'Safety Googles', price: 5, inStock: true },
        { id: '3', name: 'Pliers', price: 5, inStock: false },
        { id: '2', name: 'Bolt Cutter', price: 7, inStock: true },
    ];
    const orderBefore = [...productArray];

    cheapest(productArray);

    expect(productArray).toEqual(orderBefore);
});

test('cheapest returns the same object from the array, not a copy', () => {
    const pliers: Product = { id: '3', name: 'Pliers', price: 5, inStock: false };
    const productArray: Product[] = [
        { id: '1', name: 'Hammer', price: 10, inStock: true },
        pliers,
        { id: '2', name: 'Bolt Cutter', price: 7, inStock: true },
    ];

    expect(cheapest(productArray)).toBe(pliers);
});
