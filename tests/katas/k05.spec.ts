import { test, expect } from '@playwright/test';
import { describeResult } from '../../src/katas/k05';
import { ApiResult } from '../../src/katas/k05';

 type TestCase = {
    description: string;
    result: ApiResult;
    expected: string;
}


const cases: TestCase[] = [
    {
        description: 'Error 404',
        result: {
            ok: false,
            status: 404,
            message: 'Not Found'
        },
        expected: 'Error 404: Not Found'
    },
    {
        description: 'Error 500',
        result: {
            ok: false,
            status: 500,
            message: 'Internal Server Error'
        },
        expected: 'Error 500: Internal Server Error'
    },
    {
        description: 'Error 403',
        result: {
            ok: false,
            status: 403,
            message: 'Forbidden'
        },
        expected: 'Error 403: Forbidden'
    },
    {
        description: '0 product',
        result: {
            ok: true,
            data: []

        },
        expected: 'No products found'
    },
    {
        description: '1 product',
        result: {
            ok: true,
            data: [
                { id: '1', name: 'Hammer', price: 10, inStock: true }
            ]

        },
        expected: 'Loaded 1 product'
    },
    {
        description: '2 products',
        result: {
            ok: true,
            data: [
                { id: '1', name: 'Hammer', price: 10, inStock: true },
                { id: '2', name: 'Pliers', price: 5, inStock: false }
            ]

        },
        expected: 'Loaded 2 products'
    },
    {
        description: '3 products',
        result: {
            ok: true,
            data: [
                { id: '1', name: 'Hammer', price: 10, inStock: true },
                { id: '2', name: 'Pliers', price: 5, inStock: false },
                { id: '3', name: 'Bolt Cutter', price: 7, inStock: true }
            ]

        },
        expected: 'Loaded 3 products'
    },

]


for (const testCase of cases) {
    test(`Check cases with ${testCase.description}`, () => {
        expect(describeResult(testCase.result)).toBe(testCase.expected)
    });
}

