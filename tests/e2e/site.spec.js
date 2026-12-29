import {test,expect} from '@playwright/test';
test('home page exposes the main KFC journeys',async({page})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/Finger Lickin' Good/i})).toBeVisible();
 await expect(page.getByRole('link',{name:/Find a KFC/i}).first()).toBeVisible();
 await expect(page.getByRole('link',{name:/Menu/i}).first()).toBeVisible();
});
test('menu is searchable and renders seeded items',async({page})=>{
 await page.goto('/menu');
 await expect(page.getByRole('heading',{name:/Something good is cooking/i})).toBeVisible();
 await page.getByLabel('Search the menu').fill('Colonel Burger');
 await expect(page.getByRole('heading',{name:'Colonel Burger'})).toBeVisible();
});