import {test,expect} from '@playwright/test';

test('language switch returns from Luganda to English and preserves nested routes',async({page})=>{
 await page.goto('/lg/menu/page/2?source=language-check#catalogue');

 await expect(page.locator('html')).toHaveAttribute('lang','lg-UG');
 await expect(page.getByRole('button',{name:'LG',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Emmere',exact:true})).toBeVisible();

 await page.getByRole('button',{name:'EN',exact:true}).click();
 await expect(page).toHaveURL(/\/menu\/page\/2\?source=language-check#catalogue$/);
 await expect(page.locator('html')).toHaveAttribute('lang','en-UG');
 await expect(page.getByRole('button',{name:'EN',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Menu',exact:true})).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>localStorage.getItem('kfc-locale'))).toBe('en');

 // The former race could redirect back to /lg after the first route update.
 await page.waitForTimeout(200);
 await expect(page).toHaveURL(/\/menu\/page\/2\?source=language-check#catalogue$/);
 await page.reload();
 await expect(page).toHaveURL(/\/menu\/page\/2\?source=language-check#catalogue$/);
 await expect(page.locator('html')).toHaveAttribute('lang','en-UG');

 await page.getByRole('button',{name:'LG',exact:true}).click();
 await expect(page).toHaveURL(/\/lg\/menu\/page\/2\?source=language-check#catalogue$/);
 await expect(page.locator('html')).toHaveAttribute('lang','lg-UG');
 await expect.poll(()=>page.evaluate(()=>localStorage.getItem('kfc-locale'))).toBe('lg');
});
