import { test, expect } from '@playwright/test';
import { executionAsyncId } from 'async_hooks';
import * as fs from 'fs'


test('log in to swag lab', async({page}) => {
    await page.goto('https://www.saucedemo.com/')

    await page.getByRole('textbox', {name: "Username"}).pressSequentially('standard_user')
    await page.getByRole('textbox', {name: "Password"}).pressSequentially('secret_sauce')
    await page.getByRole('button').click()

    const homePage = await page.locator('.header_secondary_container .title').textContent()
    expect(homePage).toEqual('Products')
})

test('QA Automation', async({page})=> {
    await page.goto('https://ultimateqa.com/automation');

    await page.getByText('Big page with many elements').click()
    await page.getByText('Section of Random Stuff').first().scrollIntoViewIfNeeded()
    await page.locator('#et_pb_contact_name_0').fill('Mark')
    await page.locator('#et_pb_contact_email_0').fill('mark@email.com')
    await page.locator('#et_pb_contact_message_0').fill('Lorem Ipsum')

    const captchaText = await page
    .locator('.et_pb_contact_captcha_question').first()
    .innerText();

    const [a, operator, b] = captchaText.split(' ');

    let result: number;

    switch (operator) {
        case '+':
        result = Number(a) + Number(b);
        break;
        case '-':
        result = Number(a) - Number(b);
        break;
        default:
        throw new Error(`Unsupported operator: ${operator}`);
    }

    await page.fill('input[name="et_pb_contact_captcha_0"]', result.toString());

    await page.getByRole('button', {name: "Submit"}).nth(0).click()
    expect(page.getByText('Thanks for contacting us')).toBeTruthy


    await page.locator('.et_pb_toggle_title').click()
    expect(page.getByText('Inside of toggle')).toBeTruthy()

})


test('landing page - selenium java', async({page}) => {
    await page.goto('https://ultimateqa.com/fake-landing-page')
    await page.getByText('Education').hover()   
    const seleniumJava = page.locator('.sub-menu li', {hasText: "Selenium Java"})
    await seleniumJava.click()
    expect(page.getByText('Complete Selenium WebDriver with Java Bootcamp')).toBeTruthy
})

test('landing page - selenium C#', async({page}) => {
    await page.goto('https://ultimateqa.com/fake-landing-page')
    await page.getByText('Education').hover()   
    const seleniumCplus = page.locator('.sub-menu li', {hasText: "Selenium C#"})
    await seleniumCplus.click()
    expect(page.getByText('Complete Selenium WebDriver Bootcamp: Go from zero to hero')).toBeTruthy
})

test('with dropdown input', async({page}) => {
    await page.goto('https://ultimateqa.com/fake-landing-page')
    await page.getByText('Free Strategy Session').first().click()
    expect(page.getByText('Push Higher Quality Software To Market Faster!'))

    await page.getByText('Limited spaces. See if you qualify').scrollIntoViewIfNeeded()
    await page.locator('[name="0-1/firstname"]').pressSequentially('Mamer QT')
    await page.locator('[name="0-1/email"]').pressSequentially('MamerQT@email.com')
    await page.locator('[name="0-1/role"]').pressSequentially('Tester')
    await page.locator('[name="0-2/name"]').pressSequentially('QT Generic Company')
    await page.getByRole('combobox').click()
    await page.getByText('Test automation optimization').click()
    await page.locator('[name="0-1/message"]').pressSequentially('Lorem Ipsum')
    
    await page.getByRole('button', {name: "Submit"}).click()

    expect(page.getByText('Failed to validate Captcha. Please try again.')).toBeTruthy()
})