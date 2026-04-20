const { test, expect } = require('@playwright/test') //frame Frame = khung, khuôn chứa nội dung (ví dụ: frame trong UI, trong layout).

test('Handle Frames', async ({ page }) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");
    //total frames
    const allframes = await page.frames()
    console.log("Number of Frames:", allframes.length)

    //approach 1: using name attribute or url
    //const var = await page.frame('name');//if name is present
    //     const frame1 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
    // frame1.fill("(//input[@name='mytext1'])[1]",'Hello');

    //approach 2: using frame locator
    const inputbox = await page.frameLocator("frame[src='frame_1.html']").locator("(//input[@name='mytext1'])[1]")
    inputbox.fill("Hello")


    await page.waitForTimeout(5000);

}
)