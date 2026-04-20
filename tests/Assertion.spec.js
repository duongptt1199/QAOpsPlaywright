const {test, expect}= require('@playwright/test')

// can view all the assertion in https://playwright.dev/docs/test-assertions

test('Assertion', async ({page})=>{
    await page.goto("https://demo.nopcommerce.com/register?returnUrl=%2F");

    //expect(page).toHaveURL() or nếu muốn tìm case k có URL thì viết câu lệnh = expect(page).not.toHaveURL()
    await expect(page).toHaveURL("https://demo.nopcommerce.com/register?returnUrl=%2F");

    //expect(page).toHaveTitle()
    await expect(page).toHaveTitle('nopCommerce demo store. Register')

    //expect(page).toBeVisible()
    const Logo = await page.locator("//img[@alt='nopCommerce demo store']")
    await expect(Logo).toBeVisible();

    //expect(page).toBeEnable()
    const SearchIterms = await page.locator("//input[@id='small-searchterms']")
    await expect(SearchIterms).toBeEnabled();

    //expect(page).toBeChecked()
    const MaleRadioButton= await page.locator("//input[@id='gender-male']")
    await MaleRadioButton.click()
    await expect(MaleRadioButton).toBeChecked();

    //checkbox
    const NewlettersCheckbox = await page.locator("//input[@id='NewsLetterSubscriptions_0__IsActive']")
    await expect (NewlettersCheckbox).toBeChecked()

    //expect(page).toHaveAttribute()  -> ELement has attribute
    const RegisterButton = await page.locator("//button[@id='register-button']")
    await expect(RegisterButton).toHaveAttribute('type','submit')

    //expect(page).toHaveText()-> full text
    await expect(await page.locator("//button[@id='register-button']")).toHaveText('Register')


    //expect(page).toContainText()-> partial text
    await expect(await page.locator("//button[@id='register-button']")).toContainText('Reg')

    //expect(page).toHaveValue()-> input has a value
    const emailInput= await page.locator('#Email')
    await emailInput.fill('test01@demo.com');
    await expect(emailInput).toHaveValue('test01@demo.com')

    //expect(page).toHaveCount()-> List of elements has given length 
    const options = await page.locator('select{name="DateOfBirthMonth"] option')
    await expect(options).toHaveCount(13)


})

