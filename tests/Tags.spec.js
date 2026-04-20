import { test, expect } from '@playwright/test';


test('Test Tag 1 @sanity', async({page})=> {
console.log('This is my test Tag 1...')
})

test('Test Tag 2 @sanity', async({page})=> {
console.log('This is my test Tag 2...')
})

test('Test Tag 3 @reg', async({page})=> {
console.log('This is my test Tag 3...')
})

test('Test Tag 4 @reg', async({page})=> {
console.log('This is my test Tag 4...')
})

test('Test Tag 5 @sanity@reg', async({page})=> {
console.log('This is my test Tag 5...')
}) /// câu lệnh npx playwright test Tags.spec.js --grep "@sanity"
//or npx playwright test Tags.spec.js --grep "@sanity" -invert "@reg" trong trường hợp chọn sanity n k muốn có cả case @sanity@reg