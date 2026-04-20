const {test, expect} = require ('@playwright/test')

//only

// test.only('Annotation 1', async ({page})=> {
// console.log('This is Annotation 1...')
// })

//skip

// test.skip('Annotation 2', async ({page})=> {
// console.log('This is Annotation 2...')
// })

// test('Annotation 3', async ({page, browserName})=> {
// console.log('This is Annotation 3...')
// if(browserName ==='chromium')
// {
//     test.skip()
// }
// })

//Fixme
// test('Annotation 4', async ({page})=> {
//     test.fixme()
// console.log('This is Annotation 4...')
// })

//Fail
// test('Annotation 5', async ({page})=> {
//     test.fail() //expect is test fail
// console.log('This is Annotation 5...')
// expect(1).toBe(2) //actual -> if both expect & actual is failed then pass
// })


// test('Annotation 6', async ({page, browserName})=> {
//     console.log('This is Annotation 6...')
//     if(browserName === 'firefox')
//     {
//         test.fail() //expect is test fail
//     }

// })

//slow()
test('Annotation 7', async ({page})=> {
//test.slow();//when set timeout is 1000 in playwright config, test.slow = timeout x3 -> it means if can asset to link below in 3s -> this case will pass
test.setTimeout(5000)
await page.goto('https://www.demoblaze.com/index.html')
console.log('This is Annotation 7...')
}) 